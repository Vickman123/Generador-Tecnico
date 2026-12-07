import { useEffect, useRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

interface AutoTextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  minRows?: number;
}

export function AutoTextarea({
  className,
  value,
  minRows = 2,
  onInput,
  ...props
}: AutoTextareaProps) {
  const ref = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.max(el.scrollHeight, minRows * 22 + 12)}px`;
  }, [value, minRows]);

  return (
    <textarea
      ref={ref}
      rows={minRows}
      value={value}
      onInput={(e) => {
        const el = e.currentTarget;
        el.style.height = 'auto';
        el.style.height = `${Math.max(el.scrollHeight, minRows * 22 + 12)}px`;
        onInput?.(e);
      }}
      className={cn(
        'w-full resize-none overflow-hidden rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-[#0a3566] focus:outline-none focus:ring-2 focus:ring-[#0a3566]/20 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-blue-400 dark:focus:ring-blue-400/20',
        className
      )}
      {...props}
    />
  );
}
