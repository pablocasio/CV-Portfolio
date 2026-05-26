'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, ChevronDown, FileStack, Gauge, Route, ShieldQuestion, Wrench } from 'lucide-react';
import { useState } from 'react';
import type { Project } from '@/types/cv';

interface EvidenceCapsuleProps {
  project: Project;
  index: number;
}

export function EvidenceCapsule({ project, index }: EvidenceCapsuleProps) {
  const [open, setOpen] = useState(index === 0);

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-90px' }}
      transition={{ delay: Math.min(index * 0.05, 0.25), duration: 0.45 }}
      className="group relative overflow-hidden rounded-[2rem] border border-sky-400/20 bg-white/70 shadow-[0_25px_85px_rgba(15,23,42,.12)] backdrop-blur-xl dark:bg-slate-950/60"
    >
      <div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-sky-300 via-cyan-400 to-indigo-400" />
      <button type="button" onClick={() => setOpen((current) => !current)} className="w-full p-5 text-left md:p-6">
        <div className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-[11px] font-black uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">
                <Gauge size={14} /> {project.period}
              </span>
              <span className="rounded-full bg-slate-900/5 px-3 py-1 text-[11px] font-black uppercase tracking-[0.16em] text-slate-500 dark:bg-white/10 dark:text-slate-400">
                Expediente {String(index + 1).padStart(2, '0')}
              </span>
            </div>
            <h3 className="mt-4 text-2xl font-black leading-tight tracking-tight text-slate-950 dark:text-white">{project.title}</h3>
            <p className="mt-3 max-w-4xl text-sm leading-7 text-slate-600 dark:text-slate-300">{project.summary}</p>
          </div>

          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-sky-400/25 bg-white/75 text-sky-700 shadow-sm dark:bg-slate-900/70 dark:text-sky-300"
          >
            <ChevronDown />
          </motion.span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.stack.map((item) => (
            <span key={item} className="rounded-full border border-sky-400/20 bg-slate-950/[0.03] px-3 py-1.5 text-xs font-bold text-slate-600 dark:bg-white/[0.06] dark:text-slate-300">
              {item}
            </span>
          ))}
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.34, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="border-t border-sky-400/20 p-5 md:p-6">
              <div className="grid gap-3 md:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="rounded-[1.25rem] border border-sky-400/20 bg-white/60 p-4 dark:bg-slate-900/50">
                    <p className="font-mono text-[10px] font-black uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{metric.label}</p>
                    <p className="mt-2 text-lg font-black text-slate-950 dark:text-white">{metric.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                <div className="rounded-[1.4rem] border border-rose-400/20 bg-rose-400/5 p-4">
                  <h4 className="flex items-center gap-2 font-black text-slate-950 dark:text-white"><ShieldQuestion size={18} className="text-rose-400" /> Problema detectado</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.problem}</p>
                </div>
                <div className="rounded-[1.4rem] border border-emerald-400/20 bg-emerald-400/5 p-4">
                  <h4 className="flex items-center gap-2 font-black text-slate-950 dark:text-white"><Wrench size={18} className="text-emerald-400" /> Solución implementada</h4>
                  <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">{project.solution}</p>
                </div>
              </div>

              <div className="mt-5 rounded-[1.4rem] border border-sky-400/20 bg-slate-950 p-5 text-sky-50 shadow-[0_0_35px_rgba(14,165,233,.12)]">
                <h4 className="flex items-center gap-2 font-black"><FileStack size={18} className="text-sky-300" /> Bitácora técnica</h4>
                <div className="mt-4 space-y-4">
                  {project.documentation.map((paragraph, paragraphIndex) => (
                    <p key={`${project.id}-doc-${paragraphIndex}`} className="text-sm leading-7 text-slate-300">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              <div className="mt-5 rounded-[1.4rem] border border-sky-400/20 bg-white/50 p-4 dark:bg-slate-900/40">
                <h4 className="flex items-center gap-2 font-black text-slate-950 dark:text-white"><Route size={18} className="text-sky-400" /> Entregables verificables</h4>
                <ul className="mt-3 grid gap-2 text-sm leading-6 text-slate-600 dark:text-slate-300 md:grid-cols-2">
                  {project.deliverables.map((deliverable) => (
                    <li key={deliverable} className="flex gap-2"><CheckCircle2 size={16} className="mt-1 shrink-0 text-sky-400" />{deliverable}</li>
                  ))}
                </ul>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.article>
  );
}
