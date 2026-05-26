'use client';

import { motion } from 'framer-motion';
import { Moon, SunMedium } from 'lucide-react';
import { useTheme } from '@/components/ThemeProvider';

export function ModeOrb() {
  const { theme, toggleTheme } = useTheme();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="group relative flex h-12 w-24 items-center rounded-full border border-sky-400/30 bg-white/70 p-1 shadow-[0_0_35px_rgba(56,189,248,.18)] backdrop-blur transition hover:border-sky-300 dark:bg-slate-950/70"
      aria-label="Cambiar modo claro u oscuro"
    >
      <motion.span
        layout
        animate={{ x: isDark ? 44 : 0 }}
        transition={{ type: 'spring', stiffness: 360, damping: 26 }}
        className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-sky-200 shadow-[0_0_20px_rgba(56,189,248,.45)] dark:bg-sky-300 dark:text-slate-950"
      >
        {isDark ? <Moon size={18} /> : <SunMedium size={18} />}
      </motion.span>
      <span className="absolute left-12 text-[10px] font-black uppercase tracking-[0.18em] text-slate-500 transition group-hover:text-slate-800 dark:left-3 dark:text-slate-400 dark:group-hover:text-sky-200">
        {isDark ? 'Night' : 'Day'}
      </span>
    </button>
  );
}
