import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ChevronRight,
  Layers,
  Search,
  X,
} from 'lucide-react';
import { TEMPLATE_CATEGORIES, TEMPLATE_LIST } from '@/data/catalog';
import { cn } from '@/lib/cn';
import type { TemplateDef } from '@/types/document';

interface CatalogModalProps {
  open: boolean;
  onClose: () => void;
  onUseTemplate: (template: TemplateDef) => void;
}

export function CatalogModal({ open, onClose, onUseTemplate }: CatalogModalProps) {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState<string>('Todas');
  const [selectedId, setSelectedId] = useState<string>(TEMPLATE_LIST[0]?.id ?? '');
  const searchRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    setTimeout(() => searchRef.current?.focus(), 60);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim();
    return TEMPLATE_LIST.filter((t) => {
      if (selectedCat !== 'Todas' && t.cat !== selectedCat) return false;
      if (!q) return true;
      return `${t.label} ${t.cat}`.toLowerCase().includes(q);
    });
  }, [search, selectedCat]);

  const activeTemplate = useMemo(() => {
    return filtered.find((t) => t.id === selectedId) ?? filtered[0] ?? null;
  }, [filtered, selectedId]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="catalog-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-3 backdrop-blur-xs sm:p-6"
    >
      <div className="flex h-[88dvh] max-h-[760px] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-3 border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#132038] text-amber-300 dark:bg-blue-600 dark:text-amber-200">
              <Layers className="h-4.5 w-4.5" />
            </div>
            <div>
              <h2
                id="catalog-modal-title"
                className="text-base font-bold text-slate-900 sm:text-lg dark:text-white"
              >
                Catálogo de equipamiento
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {TEMPLATE_LIST.length} plantillas técnicas UNAM listas para consultar o usar en un documento
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar catálogo"
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search + Categories */}
        <div className="space-y-3 border-b border-slate-200 bg-slate-50/70 px-5 py-3.5 dark:border-slate-800 dark:bg-slate-900/80">
          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              ref={searchRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar equipamiento (Chromebook, iPad, servidor, locker, proyector, licencia…)"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pr-9 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0a3566] focus:outline-none focus:ring-2 focus:ring-[#0a3566]/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-400"
            />
            {search && (
              <button
                type="button"
                onClick={() => setSearch('')}
                aria-label="Limpiar búsqueda"
                className="absolute top-1/2 right-3 -translate-y-1/2 rounded p-0.5 text-slate-400 hover:text-slate-600"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="thin-scroll flex gap-1.5 overflow-x-auto pb-0.5">
            {['Todas', ...TEMPLATE_CATEGORIES].map((cat) => {
              const active = selectedCat === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCat(cat)}
                  className={cn(
                    'shrink-0 rounded-full border px-3 py-1 text-xs font-semibold transition',
                    active
                      ? 'border-[#132038] bg-[#132038] text-white dark:border-blue-500 dark:bg-blue-600'
                      : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Split body: Equipment list (left) + Specs preview (right) */}
        <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[minmax(260px,340px)_1fr]">
          {/* Equipment list */}
          <div className="thin-scroll min-h-0 overflow-y-auto border-b border-slate-200 p-3 md:border-r md:border-b-0 dark:border-slate-800">
            {filtered.length === 0 ? (
              <div className="py-12 text-center text-sm text-slate-500 dark:text-slate-400">
                Sin resultados para “{search}”.
              </div>
            ) : (
              <div className="space-y-1.5">
                {filtered.map((tpl) => {
                  const selected = activeTemplate?.id === tpl.id;
                  return (
                    <button
                      key={tpl.id}
                      type="button"
                      onClick={() => setSelectedId(tpl.id)}
                      className={cn(
                        'flex w-full items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left transition',
                        selected
                          ? 'border-[#0a3566] bg-blue-50/80 shadow-xs dark:border-blue-500 dark:bg-blue-950/40'
                          : 'border-transparent bg-transparent hover:border-slate-200 hover:bg-slate-50 dark:hover:border-slate-800 dark:hover:bg-slate-800/50'
                      )}
                    >
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                          {tpl.label}
                        </div>
                        <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                          <span className="truncate">{tpl.cat}</span>
                          <span>·</span>
                          <span className="tabular-nums">{tpl.rows.length} specs</span>
                          {tpl.warn && (
                            <span className="inline-flex items-center gap-0.5 font-semibold text-amber-600 dark:text-amber-400">
                              <AlertTriangle className="h-3 w-3" />
                              Aviso
                            </span>
                          )}
                        </div>
                      </div>
                      <ChevronRight
                        className={cn(
                          'h-4 w-4 shrink-0 transition',
                          selected ? 'text-[#0a3566] dark:text-blue-400' : 'text-slate-300 dark:text-slate-600'
                        )}
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Equipment specifications preview */}
          <div className="thin-scroll flex min-h-0 flex-col overflow-y-auto bg-slate-50/40 p-4 sm:p-5 dark:bg-slate-950/40">
            {activeTemplate ? (
              <>
                <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-full bg-slate-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {activeTemplate.cat}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-slate-900 dark:text-white">
                      {activeTemplate.label}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => onUseTemplate(activeTemplate)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#132038] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#0a3566] dark:bg-blue-600 dark:hover:bg-blue-500"
                  >
                    Usar en documento
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>

                {activeTemplate.warn && (
                  <div className="mb-4 flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs leading-relaxed text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/50 dark:text-amber-200">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                    <div>
                      <strong>Nota del documento fuente:</strong> {activeTemplate.warn}
                    </div>
                  </div>
                )}

                <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
                  <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-100/80 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800 dark:bg-slate-800/80 dark:text-slate-400">
                        <th className="w-[32%] px-3.5 py-2.5 font-bold">Característica</th>
                        <th className="px-3.5 py-2.5 font-bold">Especificación</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeTemplate.rows.map((row, idx) => (
                        <tr key={idx} className="align-top">
                          <td className="px-3.5 py-2.5 font-semibold text-slate-800 dark:text-slate-200">
                            {row.c}
                          </td>
                          <td className="px-3.5 py-2.5 leading-relaxed text-slate-600 dark:text-slate-300">
                            {row.d}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <div className="flex flex-1 items-center justify-center text-sm text-slate-400">
                Selecciona un equipo del catálogo para ver sus especificaciones técnicas.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
