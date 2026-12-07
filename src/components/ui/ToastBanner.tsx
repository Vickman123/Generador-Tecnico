import { RotateCcw, X } from 'lucide-react';

export interface ToastState {
  id: number;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

interface ToastBannerProps {
  toast: ToastState | null;
  onDismiss: () => void;
}

export function ToastBanner({ toast, onDismiss }: ToastBannerProps) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="no-print fixed bottom-20 left-1/2 z-50 flex max-w-[92vw] -translate-x-1/2 items-center gap-3 rounded-xl border border-slate-700/80 bg-slate-900 px-4 py-2.5 text-sm font-medium text-white shadow-2xl lg:bottom-6 dark:border-slate-600 dark:bg-slate-800"
    >
      <span className="leading-snug">{toast.message}</span>
      {toast.actionLabel && toast.onAction && (
        <button
          type="button"
          onClick={() => {
            toast.onAction?.();
            onDismiss();
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-amber-400/20 px-2.5 py-1 text-xs font-semibold text-amber-300 transition hover:bg-amber-400/30"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          {toast.actionLabel}
        </button>
      )}
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Cerrar notificación"
        className="ml-0.5 rounded-md p-1 text-slate-400 transition hover:bg-white/10 hover:text-white"
      >
        <X className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
