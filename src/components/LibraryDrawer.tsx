import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  BookOpen,
  Check,
  LayoutGrid,
  Plus,
  Search,
  X,
} from 'lucide-react';
import { EXAMPLES, TEMPLATE_CATEGORIES, TEMPLATE_LIST } from '@/data/catalog';
import { cn } from '@/lib/cn';
import type { ExampleDef, TemplateDef } from '@/types/document';

interface LibraryDrawerProps {
  open: boolean;
  initialTab: 'catalog' | 'examples';
  activeExampleId?: string | null;
  onClose: () => void;
  onSelectTemplate: (template: TemplateDef) => void;
  onSelectExample: (example: ExampleDef) => void;
}

export function LibraryDrawer({
  open,
  initialTab,
  activeExampleId,
  onClose,
  onSelectTemplate,
  onSelectExample,
}: LibraryDrawerProps) {
  const [tab, setTab] = useState<'catalog' | 'examples'>(initialTab);
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('Todas');
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    setTab(initialTab);
  }, [initialTab, open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    if (tab === 'catalog') {
      setTimeout(() => searchRef.current?.focus(), 50);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [open, tab, onClose]);

  const filteredTemplates = useMemo(() => {
    const q = search.toLowerCase().trim();
    return TEMPLATE_LIST.filter((t) => {
      if (selectedCat !== 'Todas' && t.cat !== selectedCat) return false;
      if (!q) return true;
      return `${t.label} ${t.cat}`.toLowerCase().includes(q);
    });
  }, [search, selectedCat]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Biblioteca de plantillas y ejemplos"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
    >
      <div className="flex h-full w-full max-w-xl flex-col border-l border-slate-200 bg-white shadow-2xl dark:border-slate-800 dark:bg-slate-900">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3.5 dark:border-slate-800">
          <div className="flex items-center gap-1 rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setTab('catalog')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition',
                tab === 'catalog'
                  ? 'bg-white text-[#0a3566] shadow-sm dark:bg-slate-900 dark:text-blue-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              )}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              Catálogo ({TEMPLATE_LIST.length})
            </button>
            <button
              type="button"
              onClick={() => setTab('examples')}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition',
                tab === 'examples'
                  ? 'bg-white text-[#0a3566] shadow-sm dark:bg-slate-900 dark:text-amber-400'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              )}
            >
              <BookOpen className="h-3.5 w-3.5" />
              Ejemplos UNAM ({EXAMPLES.length})
            </button>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        {tab === 'catalog' ? (
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="space-y-3 border-b border-slate-200 p-4 dark:border-slate-800">
              <div className="relative">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchRef}
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Buscar equipamiento (Chromebook, servidor, proyector, licencia…)"
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-2 pr-8 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0a3566] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0a3566]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-400"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch('')}
                    aria-label="Limpiar búsqueda"
                    className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              {/* Category chips */}
              <div className="thin-scroll flex gap-1.5 overflow-x-auto pb-1">
                {['Todas', ...TEMPLATE_CATEGORIES].map((cat) => {
                  const active = selectedCat === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCat(cat)}
                      className={cn(
                        'shrink-0 rounded-full border px-2.5 py-1 text-xs font-medium transition',
                        active
                          ? 'border-[#0a3566] bg-[#0a3566] text-white dark:border-blue-500 dark:bg-blue-600'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      )}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="thin-scroll flex-1 overflow-y-auto p-4">
              {filteredTemplates.length === 0 ? (
                <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                  No se encontraron plantillas para “{search}”.
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {filteredTemplates.map((tpl) => (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => onSelectTemplate(tpl)}
                      className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-3 text-left transition hover:border-[#0a3566] hover:bg-blue-50/40 dark:border-slate-800 dark:bg-slate-800/50 dark:hover:border-blue-500 dark:hover:bg-blue-950/30"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
                          {tpl.label}
                        </span>
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white text-[#0a3566] shadow-xs ring-1 ring-slate-200 transition group-hover:bg-[#0a3566] group-hover:text-white dark:bg-slate-900 dark:text-blue-400 dark:ring-slate-700 dark:group-hover:bg-blue-600 dark:group-hover:text-white">
                          <Plus className="h-3.5 w-3.5" />
                        </span>
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11.5px] text-slate-500 dark:text-slate-400">
                        <span>{tpl.cat}</span>
                        <span>·</span>
                        <span className="tabular-nums">{tpl.rows.length} specs</span>
                        {tpl.warn && (
                          <span
                            title={tpl.warn}
                            className="inline-flex items-center gap-0.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[10.5px] font-semibold text-amber-800 dark:bg-amber-950/70 dark:text-amber-300"
                          >
                            <AlertTriangle className="h-3 w-3" />
                            Revisar
                          </span>
                        )}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="border-t border-slate-200 bg-slate-50 px-4 py-2.5 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-400">
              Haz clic en cualquier plantilla para agregarla al final de tus conceptos sincronizados. Las marcadas con{' '}
              <span className="font-semibold text-amber-600 dark:text-amber-400">Revisar</span> tienen notas del documento fuente.
            </div>
          </div>
        ) : (
          <div className="thin-scroll flex-1 overflow-y-auto p-4">
            <p className="mb-3 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Carga un ejemplo real completo (datos generales y conceptos) para usarlo como base y editarlo libremente.
            </p>
            <div className="space-y-2.5">
              {EXAMPLES.map((ex) => {
                const isActive = activeExampleId === ex.id;
                const isAnexo = ex.docType === 'anexo';
                return (
                  <button
                    key={ex.id}
                    type="button"
                    onClick={() => {
                      onSelectExample(ex);
                      onClose();
                    }}
                    className={cn(
                      'flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition',
                      isActive
                        ? 'border-[#0a3566] bg-blue-50/70 dark:border-blue-500 dark:bg-blue-950/30'
                        : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-slate-700 dark:hover:bg-slate-800/80'
                    )}
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-sm font-bold text-slate-900 dark:text-white">
                          {ex.chipLabel}
                        </span>
                        <span
                          className={cn(
                            'rounded-full px-2 py-0.5 text-[10.5px] font-semibold',
                            isAnexo
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/70 dark:text-amber-300'
                              : 'bg-blue-100 text-[#0a3566] dark:bg-blue-950/70 dark:text-blue-300'
                          )}
                        >
                          {isAnexo ? 'Anexo técnico' : 'Instructivo'}
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs text-slate-500 dark:text-slate-400">
                        {ex.general.entidad} · {ex.concepts.length}{' '}
                        {ex.concepts.length === 1 ? 'concepto' : 'conceptos'}
                      </p>
                    </div>
                    {isActive && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#0a3566] px-2 py-0.5 text-[11px] font-semibold text-white dark:bg-blue-600">
                        <Check className="h-3 w-3" />
                        Activo
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
