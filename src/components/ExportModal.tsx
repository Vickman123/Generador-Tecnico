import { useEffect, useRef } from 'react';
import { Copy, Download, ExternalLink, Share2, X } from 'lucide-react';

export interface ExportSheetData {
  title: string;
  help: string;
  filename: string;
  url: string;
  blob: Blob | null;
  mime: string;
  plainText?: string | null;
  isText?: boolean;
}

interface ExportModalProps {
  data: ExportSheetData | null;
  onClose: () => void;
  onNotify: (msg: string) => void;
}

export function ExportModal({ data, onClose, onNotify }: ExportModalProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!data) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    if (data.plainText) {
      setTimeout(() => {
        try {
          textareaRef.current?.focus();
          textareaRef.current?.select();
        } catch {
          // ignore
        }
      }, 60);
    }
    return () => window.removeEventListener('keydown', onKey);
  }, [data, onClose]);

  if (!data) return null;

  const handleShare = async () => {
    if (!data.blob) {
      onNotify('No hay archivo generado todavía.');
      return;
    }
    try {
      const file = new File([data.blob], data.filename, { type: data.mime });
      if (navigator.canShare?.({ files: [file] }) && navigator.share) {
        await navigator.share({ files: [file], title: data.filename });
        onNotify('Archivo compartido.');
        return;
      }
      if (navigator.share && data.url) {
        await navigator.share({ title: data.filename, url: data.url });
        return;
      }
      onNotify('Compartir no está disponible en este navegador. Usa “Descargar archivo”.');
    } catch (err) {
      if (err instanceof Error && err.name !== 'AbortError') {
        onNotify('No se pudo compartir. Usa “Descargar archivo”.');
      }
    }
  };

  const handleOpenNewTab = () => {
    if (!data.url) {
      onNotify('No hay archivo generado todavía.');
      return;
    }
    const w = window.open(data.url, '_blank');
    if (!w) {
      onNotify('El navegador bloqueó la pestaña nueva. Usa “Descargar archivo” o “Compartir”.');
    } else {
      onNotify('Archivo abierto en una pestaña nueva.');
    }
  };

  const handleCopyManual = async () => {
    const el = textareaRef.current;
    if (!el) return;
    el.focus();
    el.select();
    try {
      await navigator.clipboard.writeText(el.value);
      onNotify('Texto copiado al portapapeles.');
    } catch {
      try {
        document.execCommand('copy');
        onNotify('Texto copiado al portapapeles.');
      } catch {
        onNotify('Deja presionado el texto seleccionado y elige Copiar.');
      }
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="no-print fixed inset-0 z-50 flex items-end justify-center bg-slate-950/60 p-3 backdrop-blur-[2px] sm:items-center sm:p-4"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-5 shadow-2xl dark:border-slate-700 dark:bg-slate-900">
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            <h2 id="export-modal-title" className="text-base font-bold text-slate-900 dark:text-white">
              {data.title}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              {data.help}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar"
            className="rounded-lg p-1.5 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mb-4 break-all rounded-lg border border-slate-200 bg-slate-50 px-3 py-2 font-mono text-xs font-semibold text-slate-700 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200">
          {data.filename}
        </div>

        {data.plainText && (
          <textarea
            ref={textareaRef}
            readOnly
            value={data.plainText}
            aria-label="Texto del documento para copiar manualmente"
            className="mb-3 h-40 w-full rounded-lg border border-slate-300 bg-slate-50 p-2.5 text-xs text-slate-800 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-200"
          />
        )}

        <div className="flex flex-col gap-2">
          {data.url && (
            <a
              href={data.url}
              download={data.filename}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#0a3566] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#0d4a8a] dark:bg-blue-600 dark:hover:bg-blue-500"
            >
              <Download className="h-4 w-4" />
              {data.isText ? 'Descargar como archivo .txt' : 'Descargar archivo'}
            </a>
          )}
          {data.url && (
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
            >
              <Share2 className="h-4 w-4" />
              Compartir / Guardar en dispositivo
            </button>
          )}
          {data.url && (
            <button
              type="button"
              onClick={handleOpenNewTab}
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <ExternalLink className="h-4 w-4" />
              Abrir en pestaña nueva
            </button>
          )}
          {data.plainText && (
            <button
              type="button"
              onClick={handleCopyManual}
              className="inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800"
            >
              <Copy className="h-4 w-4" />
              Seleccionar todo y copiar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
