import { Eye, FileText, Layers } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { MobileTab } from '@/types/document';

interface MobileBottomBarProps {
  activeTab: MobileTab;
  conceptCount: number;
  missingCount: number;
  onChange: (tab: MobileTab) => void;
}

export function MobileBottomBar({
  activeTab,
  conceptCount,
  missingCount,
  onChange,
}: MobileBottomBarProps) {
  const items: Array<{
    id: MobileTab;
    label: string;
    icon: typeof FileText;
    badge?: number;
    badgeTone?: 'blue' | 'amber';
  }> = [
    { id: 'general', label: 'Datos', icon: FileText },
    { id: 'concepts', label: 'Conceptos', icon: Layers, badge: conceptCount, badgeTone: 'blue' },
    {
      id: 'preview',
      label: 'Vista previa',
      icon: Eye,
      badge: missingCount > 0 ? missingCount : undefined,
      badgeTone: 'amber',
    },
  ];

  return (
    <nav
      aria-label="Navegación móvil"
      className="no-print fixed inset-x-0 bottom-0 z-30 flex border-t border-slate-200 bg-white/95 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-slate-900/95"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active = activeTab === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            className={cn(
              'relative flex flex-1 flex-col items-center justify-center gap-0.5 py-2.5 text-xs font-semibold transition-colors',
              active
                ? 'text-[#0a3566] dark:text-blue-400'
                : 'text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200'
            )}
          >
            {active && (
              <span className="absolute top-0 left-1/2 h-0.5 w-10 -translate-x-1/2 rounded-full bg-[#0a3566] dark:bg-blue-400" />
            )}
            <span className="relative">
              <Icon className="h-5 w-5" />
              {item.badge !== undefined && (
                <span
                  className={cn(
                    'absolute -top-1.5 -right-3 flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-[10px] font-bold tabular-nums',
                    item.badgeTone === 'amber'
                      ? 'bg-amber-500 text-white'
                      : 'bg-[#0a3566] text-white dark:bg-blue-500'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </span>
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
}
