'use client';

import { motion } from 'framer-motion';

interface TelemetryRailProps {
  progress: number;
}

export function TelemetryRail({ progress }: TelemetryRailProps) {
  return (
    <aside className="pointer-events-none fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
      <div className="flex h-[58vh] w-14 flex-col items-center rounded-full border border-sky-400/20 bg-white/50 py-4 shadow-[0_18px_70px_rgba(15,23,42,.16)] backdrop-blur-xl dark:bg-slate-950/50">
        <span className="font-mono text-[10px] font-black text-slate-500 dark:text-slate-400">{progress}%</span>
        <div className="my-4 h-full w-1.5 overflow-hidden rounded-full bg-slate-900/10 dark:bg-white/10">
          <motion.div
            className="w-full origin-top rounded-full bg-gradient-to-b from-sky-300 via-cyan-400 to-indigo-400 shadow-[0_0_22px_rgba(56,189,248,.65)]"
            animate={{ height: `${progress}%` }}
            transition={{ type: 'spring', stiffness: 160, damping: 24 }}
          />
        </div>
        <span className="vertical-writing font-mono text-[10px] font-black uppercase tracking-[0.28em] text-sky-600 dark:text-sky-300">scroll</span>
      </div>
    </aside>
  );
}
