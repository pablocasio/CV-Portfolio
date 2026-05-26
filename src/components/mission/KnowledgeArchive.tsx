'use client';

import { motion } from 'framer-motion';
import type { ElementType } from 'react';
import { BookOpenText, Calculator, FileCode2, FolderKanban, HeartHandshake, Languages, Network, Server } from 'lucide-react';
import type { PortfolioSection } from '@/types/cv';
import { EvidenceCapsule } from './EvidenceCapsule';

const iconMap: Record<string, ElementType> = {
  Network,
  Server,
  HeartHandshake,
  Calculator,
  Languages
};

export function KnowledgeArchive({ section }: { section: PortfolioSection }) {
  const Icon = iconMap[section.icon] ?? FolderKanban;

  return (
    <section id={section.id} className="scroll-mt-24 py-12 md:py-16">
      <motion.header
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="mb-7"
      >
        <div className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300">
          <Icon size={16} /> {section.eyebrow}
        </div>
        <div className="mt-4 grid gap-5 xl:grid-cols-[1fr_280px] xl:items-end">
          <div>
            <h2 className="text-3xl font-black tracking-[-0.035em] text-slate-950 dark:text-white md:text-5xl">{section.title}</h2>
            <p className="mt-4 max-w-4xl text-base leading-8 text-slate-600 dark:text-slate-300">{section.summary}</p>
          </div>
          <div className="rounded-[1.5rem] border border-sky-400/20 bg-slate-950 p-4 text-sky-50 shadow-[0_0_35px_rgba(14,165,233,.15)]">
            <p className="font-mono text-[10px] font-black uppercase tracking-[0.24em] text-sky-300">Archivo técnico</p>
            <p className="mt-2 text-3xl font-black">{section.chapters.length}</p>
            <p className="text-sm text-slate-300">bloques documentales en esta área</p>
          </div>
        </div>
      </motion.header>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="mb-8 rounded-[2rem] border border-sky-400/20 bg-white/60 p-4 shadow-[0_24px_70px_rgba(15,23,42,.10)] backdrop-blur-xl dark:bg-slate-950/50 md:p-5"
      >
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h3 className="flex items-center gap-2 text-lg font-black text-slate-950 dark:text-white"><BookOpenText size={20} className="text-sky-400" /> Biblioteca modular de aprendizaje</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">Cada tarjeta funciona como una “hoja” resumida: objetivo, alcance y evidencia. Esto evita poner 50 páginas planas y lo convierte en un CV web navegable.</p>
          </div>
          <span className="rounded-full bg-sky-400 px-4 py-2 text-sm font-black text-slate-950">10/10 cargado</span>
        </div>

        <div className="mt-5 grid gap-3 md:grid-cols-2 xl:grid-cols-5">
          {section.chapters.map((chapter, index) => (
            <motion.details
              key={chapter.number}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(index * 0.025, 0.18) }}
              className="group rounded-[1.35rem] border border-sky-400/20 bg-white/60 p-4 open:bg-sky-400/10 dark:bg-slate-900/40 dark:open:bg-sky-400/10"
            >
              <summary className="cursor-pointer list-none marker:hidden">
                <span className="flex items-start justify-between gap-3">
                  <span>
                    <span className="font-mono text-[11px] font-black uppercase tracking-[0.2em] text-sky-700 dark:text-sky-300">Hoja {String(chapter.number).padStart(2, '0')}</span>
                    <span className="mt-2 block text-sm font-black leading-5 text-slate-900 dark:text-white">{chapter.title}</span>
                  </span>
                  <FileCode2 size={17} className="mt-1 shrink-0 text-sky-400" />
                </span>
              </summary>
              <div className="mt-3 space-y-2 border-t border-sky-400/20 pt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
                <p><strong className="text-slate-900 dark:text-white">Objetivo:</strong> {chapter.objective}</p>
                <p>{chapter.summary}</p>
              </div>
            </motion.details>
          ))}
        </div>
      </motion.div>

      <div className="grid gap-5">
        {section.projects.map((project, index) => (
          <EvidenceCapsule key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
