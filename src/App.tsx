import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FileText, Layers } from 'lucide-react';
import { CatalogModal } from '@/components/CatalogModal';
import { ConceptEditor } from '@/components/ConceptEditor';
import { ExportModal, type ExportSheetData } from '@/components/ExportModal';
import { GeneralForm } from '@/components/GeneralForm';
import { LibraryDrawer } from '@/components/LibraryDrawer';
import { MobileBottomBar } from '@/components/MobileBottomBar';
import { PreviewPane } from '@/components/PreviewPane';
import { TopBar } from '@/components/TopBar';
import { WelcomeScreen } from '@/components/WelcomeScreen';
import { ToastBanner, type ToastState } from '@/components/ui/ToastBanner';
import { DEFAULT_GENERAL, EXAMPLES_MAP, GROUPS, TEMPLATES } from '@/data/catalog';
import { cn } from '@/lib/cn';
import {
  buildDocHTML,
  buildExportHTML,
  buildFileBase,
  buildPlainText,
  getMissingFields,
} from '@/lib/documentBuilder';
import { createUid } from '@/lib/formatters';
import {
  buildBlankState,
  buildStateFromExample,
  cloneTemplateRows,
  createConceptFromTemplate,
  isLikelyMobileOrWebView,
  loadInitialState,
  loadInitialTheme,
  saveStateToStorage,
  saveTheme,
} from '@/lib/storage';
import type {
  ConceptItem,
  DocType,
  DocumentState,
  EditorTab,
  ExampleDef,
  GeneralData,
  MissingFieldItem,
  MobileTab,
  TemplateDef,
  ThemeMode,
} from '@/types/document';

export function App() {
  const initial = useMemo(() => loadInitialState(), []);
  const [screen, setScreen] = useState<'welcome' | 'editor'>('welcome');
  const [welcomeCatalogOpen, setWelcomeCatalogOpen] = useState(false);
  const [state, setState] = useState<DocumentState>(initial.state);
  const [theme, setTheme] = useState<ThemeMode>(() => loadInitialTheme());
  const [editorTab, setEditorTab] = useState<EditorTab>('general');
  const [mobileTab, setMobileTab] = useState<MobileTab>('general');
  const [libraryOpen, setLibraryOpen] = useState(false);
  const [libraryTab, setLibraryTab] = useState<'catalog' | 'examples'>('catalog');
  const [previewFullscreen, setPreviewFullscreen] = useState(false);
  const [focusConceptId, setFocusConceptId] = useState<string | null>(null);
  const [savedLabel, setSavedLabel] = useState(
    initial.restored ? 'Borrador restaurado' : 'Guardado automático'
  );
  const [toast, setToast] = useState<ToastState | null>(null);
  const [exportSheet, setExportSheet] = useState<ExportSheetData | null>(null);

  const toastTimerRef = useRef<number | null>(null);
  const lastExportUrlRef = useRef<string>('');

  const showToast = useCallback(
    (message: string, actionLabel?: string, onAction?: () => void) => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
      setToast({ id: Date.now(), message, actionLabel, onAction });
      toastTimerRef.current = window.setTimeout(
        () => setToast(null),
        actionLabel ? 6000 : 3000
      );
    },
    []
  );

  // Sync dark mode class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    saveTheme(theme);
  }, [theme]);

  // Sync active doctype on <body> for print styles
  useEffect(() => {
    document.body.setAttribute('data-doctype', state.docType);
  }, [state.docType]);

  // Autosave to localStorage
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const ok = saveStateToStorage(state);
      if (ok) {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, '0');
        const mm = String(now.getMinutes()).padStart(2, '0');
        setSavedLabel(`Guardado ${hh}:${mm}`);
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [state]);

  // Ctrl+K / Cmd+K shortcut to open Catalog Drawer (or Catalog Modal on welcome screen)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (screen === 'welcome') {
          setWelcomeCatalogOpen((open) => !open);
        } else {
          setLibraryTab('catalog');
          setLibraryOpen((open) => !open);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen]);

  // Cleanup export blob URL on unmount
  useEffect(() => {
    return () => {
      if (lastExportUrlRef.current) {
        try {
          URL.revokeObjectURL(lastExportUrlRef.current);
        } catch {
          // ignore
        }
      }
    };
  }, []);

  const missingFields = useMemo(() => getMissingFields(state), [state]);

  const activeExampleLabel = useMemo(() => {
    if (!state.activeExampleId) return null;
    return EXAMPLES_MAP[state.activeExampleId]?.chipLabel ?? null;
  }, [state.activeExampleId]);

  const handleOpenLibrary = useCallback((tab: 'catalog' | 'examples') => {
    setLibraryTab(tab);
    setLibraryOpen(true);
  }, []);

  const handleChangeDocType = useCallback((docType: DocType) => {
    setState((prev) => ({ ...prev, docType }));
  }, []);

  const handleChangeGeneral = useCallback(
    <K extends keyof GeneralData>(field: K, value: GeneralData[K]) => {
      setState((prev) => ({
        ...prev,
        general: { ...prev.general, [field]: value },
      }));
    },
    []
  );

  const handleGenerateTitulo = useCallback(() => {
    const entidad = state.general.entidad.trim();
    if (!entidad) {
      showToast('Primero escribe el nombre de la dependencia.');
      return;
    }
    const art = state.general.articulo === 'el' ? 'EL' : 'LA';
    handleChangeGeneral(
      'titulo',
      `REQUERIMIENTO DE EQUIPO DE CÓMPUTO PARA ${art} ${entidad.toUpperCase()}`
    );
    showToast('Encabezado generado desde la dependencia.');
  }, [state.general.entidad, state.general.articulo, handleChangeGeneral, showToast]);

  const handleSelectExample = useCallback(
    (example: ExampleDef) => {
      setState(buildStateFromExample(example));
      setEditorTab('general');
      setMobileTab('preview');
      showToast(`Ejemplo cargado: ${example.chipLabel}`);
    },
    [showToast]
  );

  const handleSelectTemplate = useCallback(
    (template: TemplateDef) => {
      const next = createConceptFromTemplate(template.id);
      setState((prev) => ({
        ...prev,
        concepts: [...prev.concepts, next],
      }));
      setEditorTab('concepts');
      setMobileTab('concepts');
      setLibraryOpen(false);
      setFocusConceptId(next.id);
      showToast(`Plantilla agregada: ${template.label}`);
    },
    [showToast]
  );

  const handleAddBlankConcept = useCallback(() => {
    const next = createConceptFromTemplate();
    setState((prev) => ({
      ...prev,
      concepts: [...prev.concepts, next],
    }));
    setEditorTab('concepts');
    setMobileTab('concepts');
    setFocusConceptId(next.id);
  }, []);

  const handleUpdateConcept = useCallback((id: string, patch: Partial<ConceptItem>) => {
    setState((prev) => ({
      ...prev,
      concepts: prev.concepts.map((c) => (c.id === id ? { ...c, ...patch } : c)),
    }));
  }, []);

  const handleApplyTemplate = useCallback(
    (id: string, templateId: string) => {
      setState((prev) => ({
        ...prev,
        concepts: prev.concepts.map((c) => {
          if (c.id !== id) return c;
          return {
            ...c,
            template: templateId,
            warnDismissed: false,
            rows: templateId && TEMPLATES[templateId] ? cloneTemplateRows(templateId) : c.rows,
          };
        }),
      }));
      showToast(
        templateId && TEMPLATES[templateId]
          ? `Plantilla aplicada: ${TEMPLATES[templateId].label}`
          : 'Plantilla desvinculada.'
      );
    },
    [showToast]
  );

  const handleDuplicateConcept = useCallback(
    (id: string) => {
      let duplicatedId = '';
      setState((prev) => {
        const idx = prev.concepts.findIndex((c) => c.id === id);
        if (idx === -1) return prev;
        const src = prev.concepts[idx];
        const copy: ConceptItem = {
          ...src,
          id: createUid('cpt'),
          name: src.name ? `${src.name} (copia)` : '',
          collapsed: false,
          rows: src.rows.map((r) => ({ ...r, id: createUid('row') })),
        };
        duplicatedId = copy.id;
        const nextList = prev.concepts.slice();
        nextList.splice(idx + 1, 0, copy);
        return { ...prev, concepts: nextList };
      });
      if (duplicatedId) setFocusConceptId(duplicatedId);
      showToast('Concepto duplicado.');
    },
    [showToast]
  );

  const handleDeleteConcept = useCallback(
    (id: string) => {
      const idx = state.concepts.findIndex((c) => c.id === id);
      if (idx === -1) return;
      const removed = state.concepts[idx];
      setState((prev) => ({
        ...prev,
        concepts: prev.concepts.filter((c) => c.id !== id),
      }));
      showToast(
        `Concepto eliminado: ${removed.name || `#${idx + 1}`}`,
        'Deshacer',
        () => {
          setState((prev) => {
            const nextList = prev.concepts.slice();
            nextList.splice(Math.min(idx, nextList.length), 0, removed);
            return { ...prev, concepts: nextList };
          });
        }
      );
    },
    [state.concepts, showToast]
  );

  const handleMoveConcept = useCallback(
    (fromIndex: number, toIndex: number) => {
      setState((prev) => {
        if (
          fromIndex === toIndex ||
          fromIndex < 0 ||
          toIndex < 0 ||
          fromIndex >= prev.concepts.length ||
          toIndex >= prev.concepts.length
        ) {
          return prev;
        }
        const nextList = prev.concepts.slice();
        const [moved] = nextList.splice(fromIndex, 1);
        nextList.splice(toIndex, 0, moved);
        return { ...prev, concepts: nextList };
      });
      showToast('Orden actualizado en ambos formatos.');
    },
    [showToast]
  );

  const handleToggleCollapseAll = useCallback((collapsed: boolean) => {
    setState((prev) => ({
      ...prev,
      concepts: prev.concepts.map((c) => ({ ...c, collapsed })),
    }));
  }, []);

  const handleAddRow = useCallback((conceptId: string) => {
    setState((prev) => ({
      ...prev,
      concepts: prev.concepts.map((c) =>
        c.id === conceptId
          ? { ...c, rows: [...c.rows, { id: createUid('row'), c: '', d: '' }] }
          : c
      ),
    }));
  }, []);

  const handleUpdateRow = useCallback(
    (conceptId: string, rowId: string, field: 'c' | 'd', value: string) => {
      setState((prev) => ({
        ...prev,
        concepts: prev.concepts.map((c) =>
          c.id === conceptId
            ? {
                ...c,
                rows: c.rows.map((r) => (r.id === rowId ? { ...r, [field]: value } : r)),
              }
            : c
        ),
      }));
    },
    []
  );

  const handleDeleteRow = useCallback(
    (conceptId: string, rowId: string) => {
      const concept = state.concepts.find((c) => c.id === conceptId);
      if (!concept) return;
      const rowIdx = concept.rows.findIndex((r) => r.id === rowId);
      if (rowIdx === -1) return;
      const removedRow = concept.rows[rowIdx];

      setState((prev) => ({
        ...prev,
        concepts: prev.concepts.map((c) => {
          if (c.id !== conceptId) return c;
          const remaining = c.rows.filter((r) => r.id !== rowId);
          return {
            ...c,
            rows: remaining.length ? remaining : [{ id: createUid('row'), c: '', d: '' }],
          };
        }),
      }));

      if (removedRow.c.trim() || removedRow.d.trim()) {
        showToast('Característica eliminada.', 'Deshacer', () => {
          setState((prev) => ({
            ...prev,
            concepts: prev.concepts.map((c) => {
              if (c.id !== conceptId) return c;
              const nextRows = c.rows.slice();
              nextRows.splice(Math.min(rowIdx, nextRows.length), 0, removedRow);
              return { ...c, rows: nextRows };
            }),
          }));
        });
      }
    },
    [state.concepts, showToast]
  );

  const handleNewDocument = useCallback(() => {
    const previous = state;
    setState(buildBlankState(state.docType));
    setEditorTab('general');
    setMobileTab('general');
    showToast('Documento reiniciado en blanco.', 'Deshacer', () => setState(previous));
  }, [state, showToast]);

  const handleJumpToMissing = useCallback((item: MissingFieldItem) => {
    setPreviewFullscreen(false);
    setEditorTab(item.section);
    setMobileTab(item.section);
    if (item.conceptId) {
      setState((prev) => ({
        ...prev,
        concepts: prev.concepts.map((c) =>
          c.id === item.conceptId ? { ...c, collapsed: false } : c
        ),
      }));
      setFocusConceptId(item.conceptId);
      return;
    }
    if (item.targetId) {
      setTimeout(() => {
        const el = document.getElementById(item.targetId!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          el.focus();
        }
      }, 100);
    }
  }, []);

  // Robust download helper (direct on desktop + fallback modal on mobile/webview or on demand)
  const triggerDownload = useCallback(
    (filename: string, content: string, mime: string) => {
      if (lastExportUrlRef.current) {
        try {
          URL.revokeObjectURL(lastExportUrlRef.current);
        } catch {
          // ignore
        }
      }
      const blob = new Blob([content], { type: mime });
      const url = URL.createObjectURL(blob);
      lastExportUrlRef.current = url;

      try {
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        a.rel = 'noopener';
        a.style.display = 'none';
        document.body.appendChild(a);
        a.click();
        window.setTimeout(() => {
          try {
            document.body.removeChild(a);
          } catch {
            // ignore
          }
        }, 800);
      } catch {
        // ignore and rely on fallback modal
      }

      const sheetData: ExportSheetData = {
        title: 'Tu archivo está listo',
        help: 'Si la descarga automática no inició, toca “Descargar archivo” o usa “Compartir / Guardar” para enviarlo a Drive, Archivos o correo.',
        filename,
        url,
        blob,
        mime,
      };

      if (isLikelyMobileOrWebView()) {
        setExportSheet(sheetData);
      } else {
        showToast(`Descargado: ${filename}`, 'Opciones', () => setExportSheet(sheetData));
      }
    },
    [showToast]
  );

  const handleExportWord = useCallback(() => {
    triggerDownload(
      `${buildFileBase(state)}.doc`,
      buildExportHTML(state),
      'application/msword;charset=utf-8'
    );
  }, [state, triggerDownload]);

  const handleExportHtml = useCallback(() => {
    triggerDownload(
      `${buildFileBase(state)}.html`,
      buildExportHTML(state),
      'text/html;charset=utf-8'
    );
  }, [state, triggerDownload]);

  const handleExportJson = useCallback(() => {
    triggerDownload(
      `${buildFileBase(state)}_borrador.json`,
      JSON.stringify(state, null, 2),
      'application/json;charset=utf-8'
    );
  }, [state, triggerDownload]);

  const handleImportJson = useCallback(
    (file: File) => {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || '')) as Partial<DocumentState>;
          if (!parsed || !parsed.general || !Array.isArray(parsed.concepts)) {
            showToast('El archivo JSON no corresponde a un borrador válido.');
            return;
          }
          setState({
            docType: parsed.docType === 'anexo' ? 'anexo' : 'instructivo',
            activeExampleId: parsed.activeExampleId ?? null,
            general: { ...DEFAULT_GENERAL, ...parsed.general },
            concepts: parsed.concepts.map((c) => ({
              id: c.id || createUid('cpt'),
              name: c.name || '',
              qty: c.qty ?? '',
              subtitle: c.subtitle || '',
              referencia: c.referencia || '',
              group: c.group || GROUPS[0],
              template: c.template || '',
              rows:
                Array.isArray(c.rows) && c.rows.length
                  ? c.rows.map((r) => ({
                      id: r.id || createUid('row'),
                      c: r.c || '',
                      d: r.d || '',
                    }))
                  : [{ id: createUid('row'), c: '', d: '' }],
              collapsed: false,
              warnDismissed: Boolean(c.warnDismissed),
            })),
          });
          showToast(`Borrador cargado: ${file.name}`);
        } catch {
          showToast('No se pudo leer el archivo JSON.');
        }
      };
      reader.readAsText(file);
    },
    [showToast]
  );

  const handleCopyText = useCallback(async () => {
    const text = buildPlainText(state);
    try {
      await navigator.clipboard.writeText(text);
      showToast('Texto copiado al portapapeles.');
      return;
    } catch {
      // fallback below
    }

    try {
      const tmp = document.createElement('textarea');
      tmp.value = text;
      tmp.setAttribute('readonly', '');
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0.01';
      document.body.appendChild(tmp);
      tmp.focus();
      tmp.select();
      const copied = document.execCommand('copy');
      document.body.removeChild(tmp);
      if (copied) {
        showToast('Texto copiado al portapapeles.');
        return;
      }
    } catch {
      // show manual sheet
    }

    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    lastExportUrlRef.current = url;
    setExportSheet({
      title: 'Texto del documento',
      help: 'El portapapeles está bloqueado en este navegador. Selecciona el texto y cópialo, o descárgalo como .txt.',
      filename: `${buildFileBase(state)}.txt`,
      url,
      blob,
      mime: 'text/plain;charset=utf-8',
      plainText: text,
      isText: true,
    });
  }, [state, showToast]);

  const handleUseTemplateFromWelcome = useCallback(
    (template: TemplateDef) => {
      const next = createConceptFromTemplate(template.id);
      next.name = template.label;
      setState((prev) => ({
        ...prev,
        concepts: [...prev.concepts, next],
      }));
      setWelcomeCatalogOpen(false);
      setScreen('editor');
      setEditorTab('concepts');
      setMobileTab('concepts');
      setFocusConceptId(next.id);
      showToast(`Equipo agregado: ${template.label}`);
    },
    [showToast]
  );

  const printDocHtml = useMemo(() => buildDocHTML(state), [state]);

  const handlePrint = useCallback(() => {
    const prevTitle = document.title;
    document.title = buildFileBase(state);
    const restore = () => {
      document.title = prevTitle;
      window.removeEventListener('afterprint', restore);
    };
    window.addEventListener('afterprint', restore);
    window.print();
    window.setTimeout(restore, 1500);
  }, [state]);

  if (screen === 'welcome') {
    return (
      <>
        <div className="app-shell">
          <WelcomeScreen
            theme={theme}
            onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
            onCreateDocument={() => setScreen('editor')}
            onOpenCatalog={() => setWelcomeCatalogOpen(true)}
          />
          <CatalogModal
            open={welcomeCatalogOpen}
            onClose={() => setWelcomeCatalogOpen(false)}
            onUseTemplate={handleUseTemplateFromWelcome}
          />
        </div>
        <div id="print-root" aria-hidden="true">
          <div className="paper" dangerouslySetInnerHTML={{ __html: printDocHtml }} />
        </div>
      </>
    );
  }

  return (
    <>
      <div className="app-shell flex h-dvh flex-col overflow-hidden bg-slate-100 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <TopBar
        docType={state.docType}
        theme={theme}
        savedLabel={savedLabel}
        activeExampleLabel={activeExampleLabel}
        onGoHome={() => setScreen('welcome')}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenLibrary={handleOpenLibrary}
        onNewDocument={handleNewDocument}
        onExportWord={handleExportWord}
        onExportHtml={handleExportHtml}
        onCopyText={handleCopyText}
        onPrint={handlePrint}
        onExportJson={handleExportJson}
        onImportJson={handleImportJson}
      />

      {/* Split Workspace Shell */}
      <div className="flex min-h-0 flex-1 overflow-hidden">
        {/* Left Editor Panel */}
        <aside
          className={cn(
            'no-print flex min-h-0 w-full flex-col border-r border-slate-200 bg-slate-50/90 lg:w-[540px] lg:shrink-0 xl:w-[590px] dark:border-slate-800 dark:bg-slate-950/60',
            previewFullscreen && 'lg:hidden',
            mobileTab === 'preview' ? 'hidden lg:flex' : 'flex'
          )}
        >
          {/* Desktop Editor Sub-tabs */}
          <div className="hidden shrink-0 border-b border-slate-200 bg-white px-4 pt-2.5 lg:block dark:border-slate-800 dark:bg-slate-900">
            <div className="flex gap-1" role="tablist" aria-label="Secciones del formulario">
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === 'general'}
                onClick={() => setEditorTab('general')}
                className={cn(
                  'inline-flex items-center gap-2 border-b-2 px-3.5 py-2 text-xs font-bold transition',
                  editorTab === 'general'
                    ? 'border-[#0a3566] text-[#0a3566] dark:border-blue-400 dark:text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                )}
              >
                <FileText className="h-3.5 w-3.5" />
                1. Datos generales
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === 'concepts'}
                onClick={() => setEditorTab('concepts')}
                className={cn(
                  'inline-flex items-center gap-2 border-b-2 px-3.5 py-2 text-xs font-bold transition',
                  editorTab === 'concepts'
                    ? 'border-[#0a3566] text-[#0a3566] dark:border-blue-400 dark:text-blue-400'
                    : 'border-transparent text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
                )}
              >
                <Layers className="h-3.5 w-3.5" />
                2. Conceptos
                <span className="rounded-full bg-slate-100 px-1.5 py-0.5 text-[10.5px] font-bold tabular-nums text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {state.concepts.length}
                </span>
              </button>
            </div>
          </div>

          {/* Scrollable Form Content */}
          <div className="thin-scroll flex-1 overflow-y-auto p-3.5 pb-24 sm:p-4 lg:pb-8">
            <div className={cn(editorTab === 'general' ? 'lg:block' : 'lg:hidden', mobileTab === 'general' ? 'block' : 'hidden')}>
              <GeneralForm
                docType={state.docType}
                general={state.general}
                onChangeDocType={handleChangeDocType}
                onChangeField={handleChangeGeneral}
                onGenerateTitulo={handleGenerateTitulo}
              />
            </div>

            <div className={cn(editorTab === 'concepts' ? 'lg:block' : 'lg:hidden', mobileTab === 'concepts' ? 'block' : 'hidden')}>
              <ConceptEditor
                docType={state.docType}
                concepts={state.concepts}
                focusConceptId={focusConceptId}
                onFocusHandled={() => setFocusConceptId(null)}
                onOpenCatalog={() => handleOpenLibrary('catalog')}
                onAddBlank={handleAddBlankConcept}
                onUpdateConcept={handleUpdateConcept}
                onApplyTemplate={handleApplyTemplate}
                onDuplicateConcept={handleDuplicateConcept}
                onDeleteConcept={handleDeleteConcept}
                onMoveConcept={handleMoveConcept}
                onToggleCollapseAll={handleToggleCollapseAll}
                onAddRow={handleAddRow}
                onUpdateRow={handleUpdateRow}
                onDeleteRow={handleDeleteRow}
              />
            </div>
          </div>
        </aside>

        {/* Right Live Preview Panel */}
        <main
          className={cn(
            'print-only-container min-h-0 flex-1 overflow-hidden',
            mobileTab === 'preview' ? 'block' : 'hidden lg:block'
          )}
        >
          <PreviewPane
            state={state}
            missingFields={missingFields}
            fullscreen={previewFullscreen}
            onToggleFullscreen={() => setPreviewFullscreen((v) => !v)}
            onPrint={handlePrint}
            onJumpToMissing={handleJumpToMissing}
            onDismissWarn={(conceptId) => handleUpdateConcept(conceptId, { warnDismissed: true })}
          />
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <MobileBottomBar
        activeTab={mobileTab}
        conceptCount={state.concepts.length}
        missingCount={missingFields.length}
        onChange={(tab) => {
          setMobileTab(tab);
          if (tab === 'general' || tab === 'concepts') setEditorTab(tab);
        }}
      />

      {/* Library Drawer (Catalog & Examples) */}
      <LibraryDrawer
        open={libraryOpen}
        initialTab={libraryTab}
        activeExampleId={state.activeExampleId}
        onClose={() => setLibraryOpen(false)}
        onSelectTemplate={handleSelectTemplate}
        onSelectExample={handleSelectExample}
      />

      {/* Export Fallback Sheet */}
      <ExportModal
        data={exportSheet}
        onClose={() => setExportSheet(null)}
        onNotify={(msg) => showToast(msg)}
      />

      {/* Toast Notification with Undo / Action */}
      <ToastBanner toast={toast} onDismiss={() => setToast(null)} />
    </div>

    {/* Dedicated clean print container (zero flex/overflow clipping, full multi-page pagination) */}
    <div id="print-root" aria-hidden="true">
      <div className="paper" dangerouslySetInnerHTML={{ __html: printDocHtml }} />
    </div>
    </>
  );
}

export default App;
