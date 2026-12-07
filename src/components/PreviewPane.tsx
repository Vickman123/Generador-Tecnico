import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Maximize2,
  Minimize2,
  Printer,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { TEMPLATES } from '@/data/catalog';
import { cn } from '@/lib/cn';
import { buildAnexoHTML, buildInstructivoHTML } from '@/lib/documentBuilder';
import type { DocumentState, MissingFieldItem, PreviewMode } from '@/types/document';

interface PreviewPaneProps {
  state: DocumentState;
  missingFields: MissingFieldItem[];
  fullscreen: boolean;
  onToggleFullscreen: () => void;
  onPrint: () => void;
  onJumpToMissing: (item: MissingFieldItem) => void;
  onDismissWarn: (conceptId: string) => void;
}

export function PreviewPane({
  state,
  missingFields,
  fullscreen,
  onToggleFullscreen,
  onPrint,
  onJumpToMissing,
  onDismissWarn,
}: PreviewPaneProps) {
  const [viewMode, setViewMode] = useState<PreviewMode>('active');
  const [zoom, setZoom] = useState<number>(100);
  const [showMissingPop, setShowMissingPop] = useState(false);
  const popRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!showMissingPop) return;
    const onClick = (e: MouseEvent) => {
      if (popRef.current && !popRef.current.contains(e.target as Node)) {
        setShowMissingPop(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [showMissingPop]);

  const instructivoHtml = useMemo(() => buildInstructivoHTML(state), [state]);
  const anexoHtml = useMemo(() => buildAnexoHTML(state), [state]);

  const activeWarnings = useMemo(
    () =>
      state.concepts
        .map((c, idx) => {
          const tpl = c.template ? TEMPLATES[c.template] : undefined;
          if (!tpl?.warn || c.warnDismissed) return null;
          return { conceptId: c.id, index: idx + 1, message: tpl.warn };
        })
        .filter((x): x is { conceptId: string; index: number; message: string } => Boolean(x)),
    [state.concepts]
  );

  const effectiveMode: 'instructivo' | 'anexo' | 'both' =
    viewMode === 'active' ? state.docType : viewMode;

  const showInstructivo = effectiveMode === 'instructivo' || effectiveMode === 'both';
  const showAnexo = effectiveMode === 'anexo' || effectiveMode === 'both';

  return (
    <div className="print-only-container flex h-full min-h-0 flex-col bg-slate-200/70 dark:bg-slate-950">
      {/* Floating Viewer Toolbar */}
      <div className="no-print flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/90 bg-white/90 px-3 py-2 backdrop-blur-md sm:px-4 dark:border-slate-800 dark:bg-slate-900/90">
        {/* Format selector */}
        <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
          {(
            [
              ['instructivo', 'Instructivo'],
              ['anexo', 'Anexo técnico'],
              ['both', 'Ambos'],
            ] as const
          ).map(([id, label]) => {
            const selected = effectiveMode === id;
            const isExportActive = state.docType === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setViewMode(id === state.docType ? 'active' : id)}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-semibold transition',
                  selected
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-900 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                )}
              >
                {isExportActive && (
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                    title="Formato activo para descarga"
                  />
                )}
                {label}
              </button>
            );
          })}
        </div>

        {/* Status + Controls */}
        <div className="flex items-center gap-1.5">
          {/* Missing fields indicator */}
          <div className="relative" ref={popRef}>
            <button
              type="button"
              onClick={() => setShowMissingPop((v) => !v)}
              className={cn(
                'inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-semibold transition',
                missingFields.length > 0
                  ? 'border-amber-300 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-300'
                  : 'border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900 dark:bg-emerald-950/40 dark:text-emerald-300'
              )}
            >
              {missingFields.length > 0 ? (
                <>
                  <AlertCircle className="h-3.5 w-3.5" />
                  <span className="tabular-nums">
                    {missingFields.length} {missingFields.length === 1 ? 'pendiente' : 'pendientes'}
                  </span>
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  <span>Completo</span>
                </>
              )}
            </button>

            {showMissingPop && (
              <div className="absolute right-0 z-40 mt-2 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl dark:border-slate-700 dark:bg-slate-900">
                <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-slate-400">
                  {missingFields.length > 0
                    ? 'Campos sin completar (clic para ir)'
                    : 'Todos los campos principales llenos'}
                </div>
                {missingFields.length > 0 ? (
                  <div className="max-h-64 space-y-1 overflow-y-auto pt-1">
                    {missingFields.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setShowMissingPop(false);
                          onJumpToMissing(item);
                        }}
                        className="flex w-full items-center justify-between gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs font-medium text-slate-700 transition hover:bg-amber-50 hover:text-amber-900 dark:text-slate-200 dark:hover:bg-slate-800"
                      >
                        <span className="truncate">{item.label}</span>
                        <span className="shrink-0 text-[10.5px] font-semibold text-[#0a3566] dark:text-blue-400">
                          Ir →
                        </span>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="px-2 py-2 text-xs text-emerald-700 dark:text-emerald-300">
                    Tu documento no tiene campos vacíos obligatorios en el formato activo.
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Zoom controls */}
          <div className="hidden items-center rounded-lg border border-slate-200 bg-white sm:inline-flex dark:border-slate-700 dark:bg-slate-900">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(80, z - 10))}
              disabled={zoom <= 80}
              aria-label="Reducir zoom"
              className="p-1.5 text-slate-500 transition hover:text-slate-900 disabled:opacity-35 dark:text-slate-400 dark:hover:text-white"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom(100)}
              title="Restablecer zoom"
              className="px-1.5 text-[11px] font-semibold tabular-nums text-slate-600 dark:text-slate-300"
            >
              {zoom}%
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(120, z + 10))}
              disabled={zoom >= 120}
              aria-label="Aumentar zoom"
              className="p-1.5 text-slate-500 transition hover:text-slate-900 disabled:opacity-35 dark:text-slate-400 dark:hover:text-white"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={onPrint}
            title="Imprimir o guardar como PDF"
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-2.5 text-xs font-semibold text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Printer className="h-3.5 w-3.5" />
            <span className="hidden xl:inline">PDF</span>
          </button>

          <button
            type="button"
            onClick={onToggleFullscreen}
            title={fullscreen ? 'Salir de pantalla completa' : 'Ampliar vista previa'}
            aria-label={fullscreen ? 'Salir de pantalla completa' : 'Ampliar vista previa'}
            className="hidden h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-50 lg:inline-flex dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
        </div>
      </div>

      {/* Scrollable Document Stage */}
      <div className="thin-scroll print-only-container flex-1 overflow-y-auto p-3 pb-24 sm:p-6 lg:pb-8">
        {/* Unreviewed template warnings */}
        {activeWarnings.length > 0 && (
          <div className="no-print mx-auto mb-4 max-w-[840px] space-y-2">
            {activeWarnings.map((w) => (
              <div
                key={w.conceptId}
                className="flex items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2.5 text-xs text-amber-950 shadow-xs dark:border-amber-700/70 dark:bg-amber-950/60 dark:text-amber-200"
              >
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="min-w-0 flex-1 leading-relaxed">
                  <strong>Concepto {w.index}:</strong> {w.message}
                </div>
                <button
                  type="button"
                  onClick={() => onDismissWarn(w.conceptId)}
                  className="shrink-0 rounded-lg border border-amber-400 bg-white px-2.5 py-1 text-[11px] font-semibold text-amber-900 transition hover:bg-amber-100 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200"
                >
                  Revisado
                </button>
              </div>
            ))}
          </div>
        )}

        <div
          className="space-y-6"
          style={
            zoom !== 100
              ? {
                  transform: `scale(${zoom / 100})`,
                  transformOrigin: 'top center',
                }
              : undefined
          }
        >
          {showInstructivo && (
            <div className="preview-doc" data-doc="instructivo">
              <div className="no-print mx-auto mb-2 flex max-w-[840px] items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Instructivo de cotización
                </span>
                {state.docType === 'instructivo' && (
                  <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold normal-case tracking-normal text-[#0a3566] dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400">
                    Formato activo para descarga
                  </span>
                )}
              </div>
              <div className="paper" dangerouslySetInnerHTML={{ __html: instructivoHtml }} />
            </div>
          )}

          {showAnexo && (
            <div className="preview-doc" data-doc="anexo">
              <div className="no-print mx-auto mb-2 flex max-w-[840px] items-center justify-between text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-emerald-500" />
                  Anexo técnico
                </span>
                {state.docType === 'anexo' && (
                  <span className="rounded-full border border-slate-300 bg-white px-2.5 py-0.5 text-[10.5px] font-semibold normal-case tracking-normal text-[#0a3566] dark:border-slate-700 dark:bg-slate-900 dark:text-blue-400">
                    Formato activo para descarga
                  </span>
                )}
              </div>
              <div className="paper" dangerouslySetInnerHTML={{ __html: anexoHtml }} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
