import { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  ChevronDown,
  Copy,
  Download,
  FileCode2,
  FileJson,
  FilePlus2,
  FileText,
  Home,
  LayoutGrid,
  Moon,
  Printer,
  Sun,
  Upload,
} from 'lucide-react';
import { cn } from '@/lib/cn';
import type { DocType, ThemeMode } from '@/types/document';

interface TopBarProps {
  docType: DocType;
  theme: ThemeMode;
  savedLabel: string;
  activeExampleLabel?: string | null;
  onGoHome: () => void;
  onToggleTheme: () => void;
  onOpenLibrary: (tab: 'catalog' | 'examples') => void;
  onNewDocument: () => void;
  onExportWord: () => void;
  onExportHtml: () => void;
  onCopyText: () => void;
  onPrint: () => void;
  onExportJson: () => void;
  onImportJson: (file: File) => void;
}

export function TopBar({
  docType,
  theme,
  savedLabel,
  activeExampleLabel,
  onGoHome,
  onToggleTheme,
  onOpenLibrary,
  onNewDocument,
  onExportWord,
  onExportHtml,
  onCopyText,
  onPrint,
  onExportJson,
  onImportJson,
}: TopBarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [newArmed, setNewArmed] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const armTimer = useRef<number | null>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    return () => {
      if (armTimer.current) window.clearTimeout(armTimer.current);
    };
  }, []);

  const handleNewClick = () => {
    if (!newArmed) {
      setNewArmed(true);
      armTimer.current = window.setTimeout(() => setNewArmed(false), 3500);
      return;
    }
    if (armTimer.current) window.clearTimeout(armTimer.current);
    setNewArmed(false);
    onNewDocument();
  };

  return (
    <header className="no-print sticky top-0 z-30 flex h-14 shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white/95 px-3 backdrop-blur-md sm:px-4 dark:border-slate-800 dark:bg-slate-900/95">
      {/* Brand */}
      <div className="flex min-w-0 items-center gap-2.5">
        <button
          type="button"
          onClick={onGoHome}
          title="Volver a la pantalla de inicio"
          aria-label="Volver a la pantalla de inicio"
          className="group flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#0a3566] text-amber-300 shadow-sm transition hover:bg-[#0d4a8a] dark:bg-blue-600 dark:text-amber-200 dark:hover:bg-blue-500"
        >
          <Home className="hidden h-4 w-4 group-hover:block" />
          <FileText className="h-4.5 w-4.5 group-hover:hidden" />
        </button>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onGoHome}
              title="Volver a la pantalla de inicio"
              className="truncate text-left text-sm font-bold tracking-tight text-slate-900 transition hover:text-[#0a3566] sm:text-base dark:text-white dark:hover:text-blue-400"
              style={{ fontFamily: 'var(--font-serif)' }}
            >
              Generador de Anexos Técnicos
            </button>
            <span className="hidden items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700 md:inline-flex dark:bg-emerald-950/60 dark:text-emerald-300">
              <Check className="h-3 w-3" />
              {savedLabel}
            </span>
          </div>
          <p className="hidden truncate text-[11.5px] text-slate-500 sm:block dark:text-slate-400">
            UNAM · {docType === 'anexo' ? 'Anexo técnico' : 'Instructivo de cotización'}
            {activeExampleLabel ? ` · Base: ${activeExampleLabel}` : ''}
          </p>
        </div>
      </div>

      {/* Actions */}
      <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
        <button
          type="button"
          onClick={() => onOpenLibrary('examples')}
          title="Abrir ejemplos precargados UNAM"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <BookOpen className="h-4 w-4 text-[#0a3566] dark:text-amber-400" />
          <span className="hidden sm:inline">Ejemplos</span>
        </button>

        <button
          type="button"
          onClick={() => onOpenLibrary('catalog')}
          title="Abrir catálogo de plantillas (Ctrl+K)"
          className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
        >
          <LayoutGrid className="h-4 w-4 text-[#0a3566] dark:text-blue-400" />
          <span className="hidden sm:inline">Catálogo</span>
          <kbd className="hidden rounded border border-slate-300 bg-white px-1 py-0.5 font-sans text-[10px] font-medium text-slate-500 xl:inline dark:border-slate-600 dark:bg-slate-900 dark:text-slate-400">
            Ctrl K
          </kbd>
        </button>

        <button
          type="button"
          onClick={handleNewClick}
          title="Limpiar formulario e iniciar documento nuevo"
          className={cn(
            'inline-flex h-9 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition',
            newArmed
              ? 'border-red-600 bg-red-600 text-white hover:bg-red-700'
              : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800'
          )}
        >
          <FilePlus2 className="h-4 w-4" />
          <span className="hidden md:inline">{newArmed ? '¿Confirmar limpiar?' : 'Nuevo'}</span>
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
          aria-label="Cambiar tema"
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        {/* Export dropdown */}
        <div className="relative" ref={menuRef}>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-haspopup="menu"
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#0a3566] px-3 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0d4a8a] dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Download className="h-4 w-4" />
            <span>Exportar</span>
            <ChevronDown className={cn('h-3.5 w-3.5 transition-transform', menuOpen && 'rotate-180')} />
          </button>

          {menuOpen && (
            <div
              role="menu"
              className="absolute right-0 mt-2 w-60 origin-top-right rounded-xl border border-slate-200 bg-white p-1.5 shadow-xl dark:border-slate-700 dark:bg-slate-900"
            >
              <div className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Formato activo: {docType === 'anexo' ? 'Anexo' : 'Instructivo'}
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onExportWord();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <FileText className="h-4 w-4 text-[#0a3566] dark:text-blue-400" />
                <div>
                  <div>Descargar Word (.doc)</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Editable en Microsoft Word</div>
                </div>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onPrint();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Printer className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <div>
                  <div>Imprimir / Guardar PDF</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">Vista limpia lista para firma</div>
                </div>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onExportHtml();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <FileCode2 className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <span>Descargar HTML</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onCopyText();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <span>Copiar texto plano</span>
              </button>

              <div className="my-1.5 border-t border-slate-100 dark:border-slate-800" />
              <div className="px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Proyecto / Respaldo
              </div>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  onExportJson();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <FileJson className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                <span>Guardar borrador (.json)</span>
              </button>
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenuOpen(false);
                  fileInputRef.current?.click();
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:text-slate-100 dark:hover:bg-slate-800"
              >
                <Upload className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                <span>Cargar borrador (.json)</span>
              </button>
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onImportJson(file);
              e.target.value = '';
            }}
          />
        </div>
      </div>
    </header>
  );
}
