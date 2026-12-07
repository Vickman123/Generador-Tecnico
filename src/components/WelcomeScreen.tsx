import { Layers, Moon, Plus, Sun } from 'lucide-react';
import logosUnamPcPuma from '@/assets/logos-unam-pcpuma.png';
import type { ThemeMode } from '@/types/document';

interface WelcomeScreenProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onCreateDocument: () => void;
  onOpenCatalog: () => void;
}

export function WelcomeScreen({
  theme,
  onToggleTheme,
  onCreateDocument,
  onOpenCatalog,
}: WelcomeScreenProps) {
  return (
    <div className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden bg-[#f8f9fb] px-5 py-10 text-[#111e33] transition-colors dark:bg-[#081224] dark:text-slate-100">
      {/* Subtle flowing wave ribbons background */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full select-none"
      >
        <defs>
          <linearGradient id="goldWaveTop" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#d49e1f" />
            <stop offset="55%" stopColor="#e4b83d" />
            <stop offset="100%" stopColor="#f0ca59" />
          </linearGradient>
          <linearGradient id="goldWaveBottom" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#cf9719" />
            <stop offset="60%" stopColor="#e3b63a" />
            <stop offset="100%" stopColor="#ecc34d" />
          </linearGradient>
          <linearGradient id="softRibbon" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#e2e8f0" stopOpacity="0.48" />
            <stop offset="50%" stopColor="#f1f5f9" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#cbd5e1" stopOpacity="0.42" />
          </linearGradient>
          <linearGradient id="softRibbonDark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.32" />
            <stop offset="50%" stopColor="#0f2340" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#1e3a5f" stopOpacity="0.28" />
          </linearGradient>
        </defs>

        {/* Soft diagonal background waves */}
        <path
          d="M-60,340 C260,120 620,60 980,-40 L1220,-40 C820,160 440,340 -60,590 Z"
          className="fill-[url(#softRibbon)] dark:fill-[url(#softRibbonDark)]"
        />
        <path
          d="M-40,760 C340,560 880,450 1500,140 L1500,360 C960,640 480,780 -40,960 Z"
          className="fill-[url(#softRibbon)] dark:fill-[url(#softRibbonDark)]"
        />
        <path
          d="M420,940 C780,760 1120,620 1500,460 L1500,680 C1180,810 900,890 640,960 Z"
          className="fill-[url(#softRibbon)] dark:fill-[url(#softRibbonDark)]"
        />

        {/* Top-left UNAM Gold curved corner */}
        <path
          d="M0,0 L265,0 C175,58 92,132 0,248 Z"
          fill="url(#goldWaveTop)"
        />

        {/* Bottom-right UNAM Gold curved corner */}
        <path
          d="M1440,900 L1140,900 C1250,828 1345,742 1440,612 Z"
          fill="url(#goldWaveBottom)"
        />
      </svg>

      {/* Subtle top-right theme toggle */}
      <button
        type="button"
        onClick={onToggleTheme}
        title={theme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
        aria-label="Cambiar tema"
        className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-600 shadow-xs backdrop-blur-sm transition hover:bg-white hover:text-slate-900 dark:border-slate-700/80 dark:bg-slate-900/80 dark:text-slate-300 dark:hover:bg-slate-800"
      >
        {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
      </button>

      {/* Main centered content */}
      <main className="relative z-10 flex w-full max-w-2xl flex-col items-center text-center">
        {/* Institutional logos lockup */}
        <div className="mb-9 sm:mb-11">
          <div className="inline-flex items-center justify-center rounded-2xl px-4 py-2 dark:bg-white/95 dark:shadow-lg">
            <img
              src={logosUnamPcPuma}
              alt="UNAM · PC PUMA Programa de Conectividad Móvil"
              className="h-14 w-auto object-contain sm:h-16 md:h-[74px]"
            />
          </div>
        </div>

        {/* Document icon with UNAM gold folded corner */}
        <div className="mb-5">
          <svg
            aria-hidden="true"
            viewBox="0 0 64 76"
            className="h-16 w-14 sm:h-[74px] sm:w-[62px]"
            fill="none"
          >
            {/* Document body */}
            <path
              d="M12 6 H40 L54 20 V64 A6 6 0 0 1 48 70 H12 A6 6 0 0 1 6 64 V12 A6 6 0 0 1 12 6 Z"
              className="stroke-[#132038] dark:stroke-slate-100"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Gold folded top-right corner */}
            <path
              d="M40 6 V17 A3 3 0 0 0 43 20 H54 L40 6 Z"
              fill="#e3b63a"
              stroke="#e3b63a"
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
            <path
              d="M40 6 L54 20"
              stroke="#d9a528"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            {/* Three horizontal text lines */}
            <line
              x1="17"
              y1="30"
              x2="31"
              y2="30"
              className="stroke-[#132038] dark:stroke-slate-100"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="17"
              y1="42"
              x2="43"
              y2="42"
              className="stroke-[#132038] dark:stroke-slate-100"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line
              x1="17"
              y1="54"
              x2="37"
              y2="54"
              className="stroke-[#132038] dark:stroke-slate-100"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Title */}
        <h1 className="text-4xl font-bold tracking-tight text-[#111e33] leading-[1.12] sm:text-5xl md:text-[54px] dark:text-white">
          Generador de
          <br />
          Anexos Técnicos
        </h1>

        {/* Gold accent bar */}
        <div className="my-5 h-[3.5px] w-14 rounded-full bg-[#e3b63a]" />

        {/* Subtitle */}
        <p className="max-w-md text-base leading-relaxed text-slate-600 sm:text-[18px] dark:text-slate-300">
          Crea instructivos de cotización y anexos técnicos de forma rápida y estandarizada.
        </p>

        {/* Action buttons */}
        <div className="mt-9 grid w-full max-w-[540px] grid-cols-1 gap-3.5 sm:mt-11 sm:grid-cols-2 sm:gap-4">
          <button
            type="button"
            onClick={onCreateDocument}
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-xl bg-[#132038] px-6 text-base font-semibold text-white shadow-md shadow-slate-900/15 transition hover:-translate-y-0.5 hover:bg-[#0a3566] hover:shadow-lg active:translate-y-0 dark:bg-blue-600 dark:hover:bg-blue-500"
          >
            <Plus className="h-5 w-5 stroke-[2.4]" />
            Crear documento
          </button>

          <button
            type="button"
            onClick={onOpenCatalog}
            className="inline-flex h-14 items-center justify-center gap-2.5 rounded-xl border-[1.5px] border-[#132038]/80 bg-white/90 px-6 text-base font-semibold text-[#132038] shadow-xs backdrop-blur-xs transition hover:-translate-y-0.5 hover:border-[#0a3566] hover:bg-white hover:shadow-md active:translate-y-0 dark:border-slate-500 dark:bg-slate-900/80 dark:text-white dark:hover:border-blue-400 dark:hover:bg-slate-800"
          >
            <Layers className="h-5 w-5 stroke-[2.2]" />
            Ver catálogo
          </button>
        </div>
      </main>
    </div>
  );
}
