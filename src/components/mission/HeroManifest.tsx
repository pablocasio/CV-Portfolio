'use client';

import { motion } from 'framer-motion';
import { ArrowDownRight, Braces, Cpu, DatabaseZap, Layers3, Rocket, Terminal } from 'lucide-react';
import type { Highlight, PersonalInfo } from '@/types/cv';
import { CapabilityRadar } from './CapabilityRadar';

interface HeroManifestProps {
  personal: PersonalInfo;
  highlights: Highlight[];
  skills: string[];
}

export function HeroManifest({ personal, highlights, skills }: HeroManifestProps) {
  return (
    <section id="inicio" className="scroll-mt-24 py-8 md:min-h-[94vh] md:py-14">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-7xl"
      >
        <div className="relative overflow-hidden rounded-[2.6rem] border border-sky-400/20 bg-white/70 p-5 shadow-[0_30px_90px_rgba(15,23,42,.14)] backdrop-blur-2xl dark:bg-slate-950/70 md:p-9 xl:p-11">
          <div className="absolute right-[-10rem] top-[-12rem] h-[30rem] w-[30rem] rounded-full border border-sky-300/10" />
          <div className="absolute right-[-6rem] top-[-8rem] h-[22rem] w-[22rem] rounded-full border border-sky-300/10" />

          <div className="grid gap-8 xl:grid-cols-[1.12fr_.88fr] xl:items-start">
            <div className="relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -14 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.12 }}
                className="inline-flex items-center gap-2 rounded-full border border-sky-400/25 bg-sky-400/10 px-3 py-1 font-mono text-xs font-black uppercase tracking-[0.24em] text-sky-700 dark:text-sky-300"
              >
                <Rocket size={15} /> Next.js · Docker · Redes · Servidores
              </motion.div>

              <h2 className="mt-6 max-w-5xl text-4xl font-black leading-[.98] tracking-[-0.055em] text-slate-950 dark:text-white md:text-6xl xl:text-7xl">
                Portafolio de ingeniería con estética de centro de mando digital.
              </h2>

              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-600 dark:text-slate-300 md:text-lg">
                {personal.tagline} La interfaz no es una plantilla común: está planteada como una bitácora técnica, con nodos de navegación, telemetría de lectura, panel de identidad y archivos expandibles para presentar evidencia profesional.
              </p>

              <div className="mt-8 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                {highlights.map((highlight, index) => (
                  <motion.div
                    key={highlight.label}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.08 }}
                    whileHover={{ y: -6, rotate: index % 2 === 0 ? 0.5 : -0.5 }}
                    className="group relative overflow-hidden rounded-[1.5rem] border border-sky-400/20 bg-white/70 p-5 dark:bg-slate-900/60"
                  >
                    <span className="absolute right-3 top-3 opacity-20 transition group-hover:opacity-60"><ArrowDownRight size={20} /></span>
                    <p className="text-3xl font-black text-sky-700 dark:text-sky-300">{highlight.value}</p>
                    <p className="mt-1 text-sm font-bold text-slate-600 dark:text-slate-300">{highlight.label}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 grid gap-4 lg:grid-cols-3">
                {[
                  { Icon: Layers3, title: 'Arquitectura viva', text: 'Componentes por misión, contenido desacoplado y navegación generada desde datos.' },
                  { Icon: Cpu, title: 'Interacción real', text: 'Framer Motion para entradas, hover, panel lateral y cápsulas de evidencia.' },
                  { Icon: DatabaseZap, title: 'CV editable', text: 'El perfil se actualiza desde src/data/cvData.json sin tocar el HTML.' }
                ].map(({ Icon, title, text }) => (
                  <div key={title} className="rounded-[1.35rem] border border-sky-400/20 bg-slate-950 p-4 text-sky-50 shadow-[0_0_35px_rgba(14,165,233,.12)]">
                    <Icon size={20} className="text-sky-300" />
                    <h3 className="mt-3 font-black">{title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-300">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.22, duration: 0.55 }}
              className="relative z-10"
            >
              <div className="overflow-hidden rounded-[2rem] border border-sky-400/20 bg-slate-950 shadow-[0_0_55px_rgba(14,165,233,.20)]">
                <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                  <span className="h-3 w-3 rounded-full bg-red-400" />
                  <span className="h-3 w-3 rounded-full bg-amber-300" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                  <span className="ml-2 font-mono text-xs font-bold text-slate-400">mission-control.tsx</span>
                </div>
                <div className="space-y-4 p-5 font-mono text-sm leading-7 text-sky-100">
                  <p><span className="text-emerald-300">const</span> perfil = <span className="text-amber-200">'{personal.name}'</span>;</p>
                  <p><span className="text-emerald-300">stack</span>.deploy({'{'} next, docker, tailwind, motion {'}'});</p>
                  <p><span className="text-indigo-300">render</span>(evidenciaTecnica + impactoSocial + redes);</p>
                  <p className="rounded-xl border border-sky-300/20 bg-sky-300/10 p-3 text-xs text-sky-100"><Braces size={14} className="mb-2" /> Diseño responsive, modo oscuro/claro y 50 bloques documentales organizados como archivo técnico.</p>
                </div>
              </div>

              <div className="mt-5">
                <div className="mb-3 flex items-center gap-2 font-mono text-xs font-black uppercase tracking-[0.24em] text-slate-500 dark:text-slate-400">
                  <Terminal size={15} /> Radar de competencias
                </div>
                <CapabilityRadar skills={skills} />
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
