import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  ChevronsDownUp,
  ChevronsUpDown,
  Copy,
  GripVertical,
  LayoutGrid,
  Plus,
  Trash2,
} from 'lucide-react';
import { GROUPS, TEMPLATE_CATEGORIES, TEMPLATE_LIST, TEMPLATES } from '@/data/catalog';
import { cn } from '@/lib/cn';
import { cantidadTexto } from '@/lib/formatters';
import { AutoTextarea } from '@/components/ui/AutoTextarea';
import type { ConceptItem, DocType } from '@/types/document';

interface ConceptEditorProps {
  docType: DocType;
  concepts: ConceptItem[];
  focusConceptId?: string | null;
  onFocusHandled?: () => void;
  onOpenCatalog: () => void;
  onAddBlank: () => void;
  onUpdateConcept: (id: string, patch: Partial<ConceptItem>) => void;
  onApplyTemplate: (id: string, templateId: string) => void;
  onDuplicateConcept: (id: string) => void;
  onDeleteConcept: (id: string) => void;
  onMoveConcept: (fromIndex: number, toIndex: number) => void;
  onToggleCollapseAll: (collapsed: boolean) => void;
  onAddRow: (conceptId: string) => void;
  onUpdateRow: (conceptId: string, rowId: string, field: 'c' | 'd', value: string) => void;
  onDeleteRow: (conceptId: string, rowId: string) => void;
}

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0a3566] focus:outline-none focus:ring-2 focus:ring-[#0a3566]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20';

const labelCls = 'block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1';

export function ConceptEditor({
  docType,
  concepts,
  focusConceptId,
  onFocusHandled,
  onOpenCatalog,
  onAddBlank,
  onUpdateConcept,
  onApplyTemplate,
  onDuplicateConcept,
  onDeleteConcept,
  onMoveConcept,
  onToggleCollapseAll,
  onAddRow,
  onUpdateRow,
  onDeleteRow,
}: ConceptEditorProps) {
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  const [openAnexoExtras, setOpenAnexoExtras] = useState<Record<string, boolean>>({});
  const cardRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!focusConceptId) return;
    const card = cardRefs.current[focusConceptId];
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const targetInput =
        card.querySelector<HTMLInputElement>('input[data-autofocus="name"]') ||
        card.querySelector<HTMLInputElement>('input');
      setTimeout(() => targetInput?.focus(), 220);
    }
    onFocusHandled?.();
  }, [focusConceptId, onFocusHandled]);

  const allCollapsed = concepts.length > 0 && concepts.every((c) => c.collapsed);

  return (
    <div className="space-y-3.5">
      {/* Compact sync & action bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200/80 bg-emerald-50/70 px-3.5 py-2.5 dark:border-emerald-900/60 dark:bg-emerald-950/30">
        <div className="flex items-center gap-2 text-xs font-medium text-emerald-900 dark:text-emerald-200">
          <ArrowLeftRight className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>
            <strong>Sincronizados</strong> en Instructivo y Anexo ·{' '}
            <span className="tabular-nums font-bold">
              {concepts.length} {concepts.length === 1 ? 'concepto' : 'conceptos'}
            </span>
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          {concepts.length > 1 && (
            <button
              type="button"
              onClick={() => onToggleCollapseAll(!allCollapsed)}
              className="inline-flex items-center gap-1 rounded-lg border border-emerald-300/80 bg-white/80 px-2.5 py-1 text-[11.5px] font-semibold text-emerald-900 transition hover:bg-white dark:border-emerald-800 dark:bg-slate-900/70 dark:text-emerald-200"
            >
              {allCollapsed ? (
                <>
                  <ChevronsUpDown className="h-3.5 w-3.5" />
                  Expandir todos
                </>
              ) : (
                <>
                  <ChevronsDownUp className="h-3.5 w-3.5" />
                  Contraer todos
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Quick add bar */}
      <div className="grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={onOpenCatalog}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0a3566] px-3 py-2.5 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0d4a8a] dark:bg-blue-600 dark:hover:bg-blue-500"
        >
          <LayoutGrid className="h-4 w-4" />
          + Desde catálogo
        </button>
        <button
          type="button"
          onClick={onAddBlank}
          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          <Plus className="h-4 w-4" />
          + Concepto en blanco
        </button>
      </div>

      {/* Empty state */}
      {concepts.length === 0 && (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center dark:border-slate-700 dark:bg-slate-900">
          <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">
            Todavía no hay conceptos en este requerimiento
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Agrega un equipo desde el catálogo de plantillas o crea uno desde cero.
          </p>
        </div>
      )}

      {/* Concept accordion list */}
      <div className="space-y-3">
        {concepts.map((concept, idx) => {
          const tpl = concept.template ? TEMPLATES[concept.template] : undefined;
          const hasWarn = Boolean(tpl?.warn);
          const unreviewedWarn = hasWarn && !concept.warnDismissed;
          const isCollapsed = Boolean(concept.collapsed);
          const showAnexoOpts = docType === 'anexo' || Boolean(openAnexoExtras[concept.id]);
          const qtyFormatted = cantidadTexto(concept.qty);
          const filledRows = concept.rows.filter((r) => r.c.trim() || r.d.trim()).length;

          return (
            <section
              key={concept.id}
              ref={(el) => {
                cardRefs.current[concept.id] = el;
              }}
              draggable
              onDragStart={(e) => {
                setDragIndex(idx);
                e.dataTransfer.effectAllowed = 'move';
                e.dataTransfer.setData('text/plain', String(idx));
              }}
              onDragOver={(e) => {
                e.preventDefault();
                if (dragIndex !== null && dragIndex !== idx) {
                  setDragOverIndex(idx);
                }
              }}
              onDragLeave={() => {
                if (dragOverIndex === idx) setDragOverIndex(null);
              }}
              onDrop={(e) => {
                e.preventDefault();
                if (dragIndex !== null && dragIndex !== idx) {
                  onMoveConcept(dragIndex, idx);
                }
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setDragOverIndex(null);
              }}
              className={cn(
                'overflow-hidden rounded-xl border bg-white shadow-xs transition-all dark:bg-slate-900',
                dragOverIndex === idx
                  ? 'border-[#0a3566] ring-2 ring-[#0a3566]/30 dark:border-blue-400 dark:ring-blue-400/30'
                  : 'border-slate-200 dark:border-slate-800',
                dragIndex === idx && 'opacity-55'
              )}
            >
              {/* Accordion Header */}
              <div className="flex items-center gap-2 px-3 py-2.5 sm:px-3.5">
                <div
                  title="Arrastra para reordenar"
                  className="cursor-grab text-slate-400 hover:text-slate-600 active:cursor-grabbing dark:text-slate-500 dark:hover:text-slate-300"
                >
                  <GripVertical className="h-4 w-4" />
                </div>

                <button
                  type="button"
                  onClick={() => onUpdateConcept(concept.id, { collapsed: !isCollapsed })}
                  className="flex min-w-0 flex-1 items-center gap-2 text-left"
                >
                  <span className="inline-flex h-6 shrink-0 items-center rounded-md bg-[#0a3566] px-2 text-[11px] font-bold tabular-nums text-white dark:bg-blue-600">
                    #{idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {concept.name.trim() || 'Concepto sin nombre'}
                      </h3>
                      {unreviewedWarn && (
                        <AlertTriangle
                          className="h-3.5 w-3.5 shrink-0 text-amber-500"
                          aria-label="Tiene aviso pendiente de revisar"
                        />
                      )}
                    </div>
                    {isCollapsed && (
                      <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                        <span className="tabular-nums font-medium">
                          {concept.qty ? `${concept.qty} pzas` : 'Sin cantidad'}
                        </span>
                        <span>·</span>
                        <span className="tabular-nums">{filledRows} specs</span>
                        {tpl && (
                          <>
                            <span>·</span>
                            <span className="truncate">{tpl.label}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </button>

                {/* Compact actions */}
                <div className="flex shrink-0 items-center gap-0.5">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => onMoveConcept(idx, idx - 1)}
                    title="Subir"
                    aria-label="Subir concepto"
                    className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === concepts.length - 1}
                    onClick={() => onMoveConcept(idx, idx + 1)}
                    title="Bajar"
                    aria-label="Bajar concepto"
                    className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDuplicateConcept(concept.id)}
                    title="Duplicar concepto"
                    aria-label="Duplicar concepto"
                    className="rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 hover:text-[#0a3566] dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-blue-400"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteConcept(concept.id)}
                    title="Eliminar concepto"
                    aria-label="Eliminar concepto"
                    className="rounded-md p-1.5 text-slate-500 transition hover:bg-red-50 hover:text-red-600 dark:text-slate-400 dark:hover:bg-red-950/50 dark:hover:text-red-400"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onUpdateConcept(concept.id, { collapsed: !isCollapsed })}
                    aria-label={isCollapsed ? 'Expandir concepto' : 'Contraer concepto'}
                    className="ml-0.5 rounded-md p-1.5 text-slate-500 transition hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                  >
                    <ChevronDown
                      className={cn('h-4 w-4 transition-transform', !isCollapsed && 'rotate-180')}
                    />
                  </button>
                </div>
              </div>

              {/* Accordion Body */}
              {!isCollapsed && (
                <div className="space-y-4 border-t border-slate-200 p-4 dark:border-slate-800">
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label className={labelCls}>Nombre del concepto (bien / servicio)</label>
                      <input
                        type="text"
                        data-autofocus="name"
                        value={concept.name}
                        onChange={(e) => onUpdateConcept(concept.id, { name: e.target.value })}
                        placeholder="Ej. Chromebook, Servidor S-01, Licencias MDM…"
                        className={inputCls}
                      />
                    </div>

                    <div>
                      <label className={labelCls}>Cantidad</label>
                      <input
                        type="number"
                        min={0}
                        value={concept.qty}
                        onChange={(e) => onUpdateConcept(concept.id, { qty: e.target.value })}
                        placeholder="Ej. 50"
                        className={cn(inputCls, 'tabular-nums')}
                      />
                      <p className="mt-1 text-[11.5px] text-slate-500 dark:text-slate-400">
                        En documento:{' '}
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {qtyFormatted || '—'}
                        </span>
                      </p>
                    </div>

                    <div>
                      <label className={labelCls}>Plantilla de especificaciones</label>
                      <select
                        value={concept.template}
                        onChange={(e) => onApplyTemplate(concept.id, e.target.value)}
                        className={inputCls}
                      >
                        <option value="">Personalizada (sin plantilla)</option>
                        {TEMPLATE_CATEGORIES.map((cat) => (
                          <optgroup key={cat} label={cat}>
                            {TEMPLATE_LIST.filter((t) => t.cat === cat).map((t) => (
                              <option key={t.id} value={t.id}>
                                {t.label}
                                {t.warn ? ' ⚠' : ''}
                              </option>
                            ))}
                          </optgroup>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className={labelCls}>
                        Título de la tabla <span className="font-normal text-slate-400">(opcional, ej. modelo)</span>
                      </label>
                      <input
                        type="text"
                        value={concept.subtitle}
                        onChange={(e) => onUpdateConcept(concept.id, { subtitle: e.target.value })}
                        placeholder="Ej. iPad 11″ - (2025)"
                        className={inputCls}
                      />
                    </div>
                  </div>

                  {/* Contextual Anexo options */}
                  {docType === 'instructivo' && (
                    <button
                      type="button"
                      onClick={() =>
                        setOpenAnexoExtras((prev) => ({ ...prev, [concept.id]: !prev[concept.id] }))
                      }
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 transition hover:text-[#0a3566] dark:text-slate-400 dark:hover:text-blue-400"
                    >
                      <ChevronDown
                        className={cn('h-3.5 w-3.5 transition-transform', showAnexoOpts && 'rotate-180')}
                      />
                      Opciones exclusivas del Anexo técnico (Grupo y Referencia)
                    </button>
                  )}

                  {showAnexoOpts && (
                    <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200/80 bg-slate-50/70 p-3 sm:grid-cols-2 dark:border-slate-800 dark:bg-slate-800/40">
                      <div>
                        <label className={labelCls}>Grupo en el anexo</label>
                        <select
                          value={concept.group || GROUPS[0]}
                          onChange={(e) => onUpdateConcept(concept.id, { group: e.target.value })}
                          className={inputCls}
                        >
                          {GROUPS.map((gr) => (
                            <option key={gr} value={gr}>
                              {gr}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className={labelCls}>Referencia (opcional)</label>
                        <input
                          type="text"
                          value={concept.referencia}
                          onChange={(e) => onUpdateConcept(concept.id, { referencia: e.target.value })}
                          placeholder="Referencia: PC Puma-EC-02 (2025)"
                          className={inputCls}
                        />
                      </div>
                    </div>
                  )}

                  {/* Template Warning banner with interactive review */}
                  {hasWarn && tpl?.warn && (
                    <div
                      className={cn(
                        'rounded-xl border p-3 text-xs leading-relaxed',
                        concept.warnDismissed
                          ? 'border-emerald-200 bg-emerald-50/70 text-emerald-900 dark:border-emerald-900/60 dark:bg-emerald-950/30 dark:text-emerald-200'
                          : 'border-amber-300 bg-amber-50 text-amber-950 dark:border-amber-700/70 dark:bg-amber-950/40 dark:text-amber-200'
                      )}
                    >
                      <div className="flex items-start gap-2.5">
                        {concept.warnDismissed ? (
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                        )}
                        <div className="min-w-0 flex-1">
                          <p className="font-semibold">
                            {concept.warnDismissed
                              ? 'Aviso de plantilla marcado como revisado'
                              : 'Revisar inconsistencia del documento fuente'}
                          </p>
                          {!concept.warnDismissed && <p className="mt-0.5">{tpl.warn}</p>}
                        </div>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateConcept(concept.id, { warnDismissed: !concept.warnDismissed })
                          }
                          className={cn(
                            'shrink-0 rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition',
                            concept.warnDismissed
                              ? 'border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-slate-900 dark:text-emerald-300'
                              : 'border-amber-400 bg-white text-amber-900 hover:bg-amber-100 dark:border-amber-700 dark:bg-slate-900 dark:text-amber-200'
                          )}
                        >
                          {concept.warnDismissed ? 'Ver aviso' : 'Marcar revisado'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Specs Table */}
                  <div>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                        Especificaciones técnicas ({concept.rows.length})
                      </span>
                    </div>

                    <div className="space-y-2">
                      {concept.rows.map((row) => (
                        <div
                          key={row.id}
                          className="grid grid-cols-1 gap-1.5 rounded-lg border border-slate-200/80 bg-slate-50/50 p-2 sm:grid-cols-[minmax(120px,32%)_1fr_auto] sm:items-start dark:border-slate-800 dark:bg-slate-800/30"
                        >
                          <input
                            type="text"
                            value={row.c}
                            onChange={(e) => onUpdateRow(concept.id, row.id, 'c', e.target.value)}
                            placeholder="Característica"
                            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-900 focus:border-[#0a3566] focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:focus:border-blue-400"
                          />
                          <AutoTextarea
                            minRows={1}
                            value={row.d}
                            onChange={(e) => onUpdateRow(concept.id, row.id, 'd', e.target.value)}
                            placeholder="Descripción / especificación"
                            className="rounded-md px-2.5 py-1.5 text-xs"
                          />
                          <button
                            type="button"
                            onClick={() => onDeleteRow(concept.id, row.id)}
                            title="Quitar fila"
                            aria-label="Quitar fila"
                            className="inline-flex h-8 w-8 shrink-0 items-center justify-center self-end rounded-md border border-slate-200 bg-white text-slate-400 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600 sm:self-start dark:border-slate-700 dark:bg-slate-900 dark:hover:border-red-900 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onAddRow(concept.id)}
                      className="mt-2.5 inline-flex items-center gap-1.5 rounded-lg border border-dashed border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-[#0a3566] hover:text-[#0a3566] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-400"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Agregar característica
                    </button>
                  </div>
                </div>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
