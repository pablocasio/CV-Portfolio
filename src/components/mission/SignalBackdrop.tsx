'use client';

import { motion } from 'framer-motion';

const nodes = [
  { left: '12%', top: '18%', delay: 0 },
  { left: '78%', top: '14%', delay: 0.6 },
  { left: '64%', top: '63%', delay: 1.1 },
  { left: '20%', top: '78%', delay: 1.7 },
  { left: '88%', top: '82%', delay: 2.1 }
];

export function SignalBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-50 dark:bg-[#030712]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_10%,rgba(14,165,233,.22),transparent_26%),radial-gradient(circle_at_82%_22%,rgba(99,102,241,.16),transparent_30%),radial-gradient(circle_at_55%_82%,rgba(34,197,94,.10),transparent_28%)]" />
      <div className="mission-grid absolute inset-0 opacity-[0.42] dark:opacity-[0.32]" />
      <motion.div
        className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-sky-400/20 blur-3xl"
        animate={{ x: [0, 80, 0], y: [0, 40, 0], scale: [1, 1.12, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute bottom-[-11rem] right-[-8rem] h-[32rem] w-[32rem] rounded-full bg-indigo-500/20 blur-3xl"
        animate={{ x: [0, -60, 0], y: [0, -40, 0], scale: [1, 1.08, 1] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
      />
      {nodes.map((node, index) => (
        <motion.span
          key={`${node.left}-${node.top}`}
          className="absolute h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_22px_rgba(56,189,248,.9)]"
          style={{ left: node.left, top: node.top }}
          animate={{ opacity: [0.25, 1, 0.25], scale: [1, 1.8, 1] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: node.delay }}
        >
          <span className="absolute inset-[-12px] rounded-full border border-sky-300/25" />
          <span className="absolute inset-[-24px] rounded-full border border-sky-300/10" />
        </motion.span>
      ))}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-slate-50 via-slate-50/80 to-transparent dark:from-[#030712] dark:via-[#030712]/80" />
    </div>
  );
}
