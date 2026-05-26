'use client';

import { motion } from 'framer-motion';

export function CapabilityRadar({ skills }: { skills: string[] }) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-sky-400/20 bg-slate-950 p-5 text-sky-50 shadow-[0_0_50px_rgba(14,165,233,.18)]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,.16),transparent_45%)]" />
      <div className="absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/10" />
      <div className="absolute left-1/2 top-1/2 h-[21rem] w-[21rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/10" />
      <div className="absolute left-1/2 top-1/2 h-[12rem] w-[12rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-sky-300/10" />
      <motion.div
        className="absolute left-1/2 top-1/2 h-px w-[42rem] origin-left bg-gradient-to-r from-sky-300/70 to-transparent"
        animate={{ rotate: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />

      <div className="relative z-10 flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <motion.span
            key={skill}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(index * 0.018, 0.35) }}
            whileHover={{ y: -3, scale: 1.03 }}
            className="rounded-full border border-sky-300/20 bg-white/10 px-3 py-2 text-xs font-bold text-sky-100 backdrop-blur hover:border-sky-300/60"
          >
            {skill}
          </motion.span>
        ))}
      </div>
    </div>
  );
}
