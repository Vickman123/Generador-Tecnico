import { useState } from 'react';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';
import { PLAZO_PRESETS, TRATAMIENTOS } from '@/data/catalog';
import { cn } from '@/lib/cn';
import { AutoTextarea } from '@/components/ui/AutoTextarea';
import type { DocType, GeneralData } from '@/types/document';

interface GeneralFormProps {
  docType: DocType;
  general: GeneralData;
  onChangeDocType: (docType: DocType) => void;
  onChangeField: <K extends keyof GeneralData>(field: K, value: GeneralData[K]) => void;
  onGenerateTitulo: () => void;
}

const inputCls =
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0a3566] focus:outline-none focus:ring-2 focus:ring-[#0a3566]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20';

const labelCls = 'block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1';

export function GeneralForm({
  docType,
  general,
  onChangeDocType,
  onChangeField,
  onGenerateTitulo,
}: GeneralFormProps) {
  const [showDocHelp, setShowDocHelp] = useState(false);
  const [showOptionalAnexo, setShowOptionalAnexo] = useState(
    Boolean(general.estimacion.trim() || general.apendiceA.trim() || general.apendiceB.trim())
  );

  return (
    <div className="space-y-4">
      {/* Document type switcher */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <div className="mb-2.5 flex items-center justify-between">
          <h2 className="text-xs font-bold uppercase tracking-wider text-[#0a3566] dark:text-amber-400">
            Formato de salida
          </h2>
          <button
            type="button"
            onClick={() => setShowDocHelp((v) => !v)}
            className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 transition hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
          >
            <HelpCircle className="h-3.5 w-3.5" />
            ¿Cómo se sincronizan?
          </button>
        </div>

        <div
          role="group"
          aria-label="Tipo de documento"
          className="grid grid-cols-2 gap-1.5 rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
        >
          <button
            type="button"
            onClick={() => onChangeDocType('instructivo')}
            className={cn(
              'rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm',
              docType === 'instructivo'
                ? 'bg-[#0a3566] text-white shadow-sm dark:bg-blue-600'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            )}
          >
            Instructivo de cotización
          </button>
          <button
            type="button"
            onClick={() => onChangeDocType('anexo')}
            className={cn(
              'rounded-lg px-3 py-2 text-xs font-semibold transition sm:text-sm',
              docType === 'anexo'
                ? 'bg-[#0a3566] text-white shadow-sm dark:bg-blue-600'
                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
            )}
          >
            Anexo técnico
          </button>
        </div>

        {showDocHelp && (
          <p className="mt-2.5 rounded-lg bg-blue-50/80 px-3 py-2 text-xs leading-relaxed text-slate-700 dark:bg-blue-950/40 dark:text-slate-300">
            El formato activo define qué documento se descarga o imprime.{' '}
            <strong>Tus conceptos se comparten automáticamente</strong> entre ambos formatos; los
            datos administrativos y de redacción se conservan por separado.
          </p>
        )}
      </section>

      {/* Dependencia (shared) */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0a3566] dark:text-amber-400">
          Dependencia universitaria
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label htmlFor="f-articulo" className={labelCls}>
              Artículo
            </label>
            <select
              id="f-articulo"
              value={general.articulo}
              onChange={(e) => onChangeField('articulo', e.target.value as 'la' | 'el')}
              className={inputCls}
            >
              <option value="la">la (Facultad, Escuela…)</option>
              <option value="el">el (Instituto, Centro…)</option>
            </select>
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="f-entidad" className={labelCls}>
              Dependencia / entidad
            </label>
            <input
              id="f-entidad"
              type="text"
              value={general.entidad}
              onChange={(e) => onChangeField('entidad', e.target.value)}
              placeholder="Facultad de Medicina Veterinaria y Zootecnia"
              className={inputCls}
            />
          </div>
        </div>
      </section>

      {/* Instructivo-specific fields */}
      {docType === 'instructivo' && (
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="mb-3 flex items-center justify-between gap-2">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#0a3566] dark:text-amber-400">
              Datos del instructivo
            </h2>
            <span className="text-[11px] text-slate-400">Cláusulas fijas UNAM incluidas</span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="f-proyecto" className={labelCls}>
                Nombre del proyecto
              </label>
              <input
                id="f-proyecto"
                type="text"
                value={general.proyecto}
                onChange={(e) => onChangeField('proyecto', e.target.value)}
                placeholder="Proyecto de equipamiento para la Facultad de…"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="f-tratamiento" className={labelCls}>
                Tratamiento
              </label>
              <input
                id="f-tratamiento"
                type="text"
                list="tratamientos-list"
                value={general.tratamiento}
                onChange={(e) => onChangeField('tratamiento', e.target.value)}
                placeholder="L.C., Mtra., Lic., Dr.…"
                className={inputCls}
              />
              <datalist id="tratamientos-list">
                {TRATAMIENTOS.map((tr) => (
                  <option key={tr} value={tr} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="f-nombre" className={labelCls}>
                Nombre de quien recibe
              </label>
              <input
                id="f-nombre"
                type="text"
                value={general.nombre}
                onChange={(e) => onChangeField('nombre', e.target.value)}
                placeholder="Nombre completo"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="f-cargo" className={labelCls}>
                Cargo
              </label>
              <input
                id="f-cargo"
                type="text"
                value={general.cargo}
                onChange={(e) => onChangeField('cargo', e.target.value)}
                placeholder="Secretario Administrativo"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="f-genero" className={labelCls}>
                Dirigida…
              </label>
              <select
                id="f-genero"
                value={general.genero}
                onChange={(e) => onChangeField('genero', e.target.value as 'm' | 'f')}
                className={inputCls}
              >
                <option value="m">al (masculino)</option>
                <option value="f">a la (femenino)</option>
              </select>
            </div>

            <div>
              <label htmlFor="f-plazo" className={labelCls}>
                Plazo máximo de entrega (semanas)
              </label>
              <input
                id="f-plazo"
                type="number"
                min={1}
                max={52}
                value={general.plazo}
                onChange={(e) => onChangeField('plazo', e.target.value)}
                className={cn(inputCls, 'tabular-nums')}
              />
              <div className="mt-1.5 flex flex-wrap gap-1.5">
                {PLAZO_PRESETS.map((preset) => {
                  const active = String(general.plazo) === String(preset.value);
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => onChangeField('plazo', preset.value)}
                      className={cn(
                        'rounded-full border px-2 py-0.5 text-[11px] font-semibold transition',
                        active
                          ? 'border-[#0a3566] bg-[#0a3566] text-white dark:border-blue-500 dark:bg-blue-600'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
                      )}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="f-vigencia" className={labelCls}>
                Vigencia mínima de propuesta (días)
              </label>
              <input
                id="f-vigencia"
                type="number"
                min={1}
                max={365}
                value={general.vigencia}
                onChange={(e) => onChangeField('vigencia', e.target.value)}
                className={cn(inputCls, 'tabular-nums')}
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="f-direccion" className={labelCls}>
                Dirección del almacén de entrega
              </label>
              <AutoTextarea
                id="f-direccion"
                minRows={2}
                value={general.direccion}
                onChange={(e) => onChangeField('direccion', e.target.value)}
                placeholder="Calle, colonia, alcaldía, C.P., Ciudad de México"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="f-correos" className={labelCls}>
                Correos para recibir cotizaciones (separados por coma)
              </label>
              <input
                id="f-correos"
                type="text"
                value={general.correos}
                onChange={(e) => onChangeField('correos', e.target.value)}
                placeholder="correo1@unam.mx, correo2@pcpuma.unam.mx"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="f-fecha" className={labelCls}>
                Fecha límite de recepción
              </label>
              <input
                id="f-fecha"
                type="date"
                value={general.fecha}
                onChange={(e) => onChangeField('fecha', e.target.value)}
                className={inputCls}
              />
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between gap-2">
                <label htmlFor="f-titulo" className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                  Encabezado del requerimiento
                </label>
                <button
                  type="button"
                  onClick={onGenerateTitulo}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0a3566] transition hover:underline dark:text-blue-400"
                >
                  <Sparkles className="h-3 w-3" />
                  Autogenerar
                </button>
              </div>
              <input
                id="f-titulo"
                type="text"
                value={general.titulo}
                onChange={(e) => onChangeField('titulo', e.target.value)}
                placeholder="REQUERIMIENTO DE EQUIPO DE CÓMPUTO PARA…"
                className={inputCls}
              />
            </div>
          </div>
        </section>
      )}

      {/* Anexo-specific fields */}
      {docType === 'anexo' && (
        <section className="rounded-xl border border-slate-200 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-3 text-xs font-bold uppercase tracking-wider text-[#0a3566] dark:text-amber-400">
            Datos del anexo técnico
          </h2>
          <div className="space-y-3">
            <div>
              <label htmlFor="f2-anexoTitulo" className={labelCls}>
                Título del anexo
              </label>
              <input
                id="f2-anexoTitulo"
                type="text"
                value={general.anexoTitulo}
                onChange={(e) => onChangeField('anexoTitulo', e.target.value)}
                placeholder="Anexo 1. Equipamiento"
                className={inputCls}
              />
            </div>

            <div>
              <label htmlFor="f2-antecedentes" className={labelCls}>
                Antecedentes
              </label>
              <AutoTextarea
                id="f2-antecedentes"
                minRows={4}
                value={general.antecedentes}
                onChange={(e) => onChangeField('antecedentes', e.target.value)}
                placeholder="Contexto y justificación del proyecto…"
              />
            </div>

            <div>
              <label htmlFor="f2-descripcion" className={labelCls}>
                Descripción general
              </label>
              <AutoTextarea
                id="f2-descripcion"
                minRows={4}
                value={general.descripcion}
                onChange={(e) => onChangeField('descripcion', e.target.value)}
                placeholder="Alcance general del equipamiento solicitado…"
              />
            </div>

            {/* Optional sections collapsible */}
            <div className="rounded-xl border border-slate-200 bg-slate-50/70 dark:border-slate-800 dark:bg-slate-800/30">
              <button
                type="button"
                onClick={() => setShowOptionalAnexo((v) => !v)}
                className="flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                <span>Secciones opcionales (Estimación presupuestal, Apéndices A y B)</span>
                <ChevronDown
                  className={cn(
                    'h-4 w-4 text-slate-400 transition-transform',
                    showOptionalAnexo && 'rotate-180'
                  )}
                />
              </button>
              {showOptionalAnexo && (
                <div className="space-y-3 border-t border-slate-200 p-3.5 dark:border-slate-800">
                  <div>
                    <label htmlFor="f2-estimacion" className={labelCls}>
                      Estimación presupuestal (opcional)
                    </label>
                    <AutoTextarea
                      id="f2-estimacion"
                      minRows={2}
                      value={general.estimacion}
                      onChange={(e) => onChangeField('estimacion', e.target.value)}
                      placeholder="Ej. El monto estimado se determinará con base en el estudio de mercado."
                    />
                  </div>
                  <div>
                    <label htmlFor="f2-apendiceA" className={labelCls}>
                      Apéndice A · Opcionales (usado en DGOyC v5B)
                    </label>
                    <AutoTextarea
                      id="f2-apendiceA"
                      minRows={2}
                      value={general.apendiceA}
                      onChange={(e) => onChangeField('apendiceA', e.target.value)}
                      placeholder="Componentes y servicios opcionales que el proveedor puede cotizar por separado."
                    />
                  </div>
                  <div>
                    <label htmlFor="f2-apendiceB" className={labelCls}>
                      Apéndice B · Propuesta económica (usado en DGOyC v5B)
                    </label>
                    <AutoTextarea
                      id="f2-apendiceB"
                      minRows={2}
                      value={general.apendiceB}
                      onChange={(e) => onChangeField('apendiceB', e.target.value)}
                      placeholder="Formato o notas para la presentación de la propuesta económica."
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
