'use client';

import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import type { ElementType } from 'react';
import { ChevronRight, Github, Globe2, GraduationCap, Instagram, MapPin, Menu, Network, RadioTower, ShieldCheck, X } from 'lucide-react';
import type { PersonalInfo, PortfolioSection, SocialIcon } from '@/types/cv';
import { ModeOrb } from './ModeOrb';

const socialIcons: Record<SocialIcon, ElementType> = {
  Github,
  Facebook: Globe2,
  Instagram,
  Globe: RadioTower
};

const sectionIconMap: Record<string, ElementType> = {
  Network,
  Server: ShieldCheck,
  HeartHandshake: RadioTower,
  Calculator: GraduationCap,
  Languages: Globe2
};

interface IdentityDockProps {
  personal: PersonalInfo;
  sections: PortfolioSection[];
  activeId: string;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  onNavigate: (id: string) => void;
}

export function IdentityDock({ personal, sections, activeId, open, onOpen, onClose, onNavigate }: IdentityDockProps) {
  const navItems = [{ id: 'inicio', title: 'Base de mando', icon: 'Network' }, ...sections.map((section) => ({ id: section.id, title: section.title, icon: section.icon }))];
  const faculty = personal.faculty ?? 'Facultad / Escuela profesional';
  const universityLogo = personal.universityLogo ?? '/university-logo.png';

  return (
    <>
      <button
        type="button"
        onClick={onOpen}
        className="fixed left-4 top-4 z-50 grid h-12 w-12 place-items-center rounded-2xl border border-sky-400/25 bg-white/80 text-slate-950 shadow-lg backdrop-blur-xl dark:bg-slate-950/90 dark:text-white xl:hidden"
        aria-label="Abrir menú"
      >
        <Menu />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
        )}
      </AnimatePresence>

      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : '-108%' }}
        transition={{ type: 'spring', stiffness: 270, damping: 28 }}
        className="fixed inset-y-0 left-0 z-50 w-[min(94vw,420px)] border-r border-sky-400/20 bg-slate-50/90 p-4 shadow-[24px_0_80px_rgba(15,23,42,.22)] backdrop-blur-2xl dark:bg-[#050914]/90 xl:!translate-x-0"
      >
        <button
          className="absolute right-4 top-4 rounded-full border border-sky-400/20 p-2 text-slate-600 dark:text-slate-300 xl:hidden"
          onClick={onClose}
          aria-label="Cerrar menú"
        >
          <X size={19} />
        </button>

        <div className="flex h-full flex-col gap-4 overflow-y-auto pr-1 no-scrollbar">
          <section className="relative overflow-hidden rounded-[2.2rem] border border-sky-400/20 bg-white/70 p-5 shadow-[0_24px_70px_rgba(15,23,42,.14)] backdrop-blur dark:bg-slate-950/60">
            <div className="absolute right-[-70px] top-[-70px] h-44 w-44 rounded-full border border-sky-300/20" />
            <div className="absolute right-[-38px] top-[-38px] h-28 w-28 rounded-full border border-sky-300/20" />

            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[10px] font-black uppercase tracking-[0.38em] text-sky-700 dark:text-sky-300">Digital ID</p>
                <h1 className="mt-2 text-2xl font-black leading-tight text-slate-950 dark:text-white">{personal.name}</h1>
              </div>
              <span className="rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.16em] text-emerald-700 dark:text-emerald-300">
                {personal.status}
              </span>
            </div>

            <motion.div whileHover={{ rotate: -1.2, scale: 1.015 }} className="relative mx-auto mt-6 w-full max-w-[300px]">
              <motion.div
                className="absolute inset-[-12px] rounded-[42%_58%_48%_52%/56%_42%_58%_44%] border border-sky-300/35"
                animate={{ rotate: 360 }}
                transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute inset-[-22px] rounded-full border border-dashed border-cyan-300/25"
                animate={{ rotate: -360 }}
                transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
              />

              <div className="relative overflow-hidden rounded-[2rem] border border-sky-400/50 bg-slate-950 p-3 shadow-[0_0_45px_rgba(56,189,248,.35)]">
                <div className="relative z-10 flex items-center justify-between gap-2 rounded-[1.25rem] border border-sky-300/20 bg-sky-300/10 p-2">
                  <div className="flex min-w-0 items-center gap-2">
                    <div className="relative h-11 w-11 shrink-0 overflow-hidden rounded-xl border border-white/15 bg-white p-1">
                      <Image src={universityLogo} alt={`Logo de ${personal.university}`} fill sizes="44px" className="object-contain" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-mono text-[9px] font-black uppercase tracking-[0.22em] text-sky-200">University ID</p>
                      <p className="truncate text-xs font-black text-white">{personal.university}</p>
                    </div>
                  </div>
                  <span className="rounded-full border border-emerald-300/25 bg-emerald-300/10 px-2 py-1 text-[9px] font-black uppercase tracking-[0.12em] text-emerald-200">
                    {personal.status}
                  </span>
                </div>

                <div className="relative mt-3 h-72 overflow-hidden rounded-[1.45rem] border border-white/10 bg-white/95 shadow-inner">
                  <Image
                    src={personal.avatar}
                    alt={`Foto de perfil de ${personal.name}`}
                    fill
                    sizes="300px"
                    priority
                    className="object-contain object-center"
                  />
                </div>

                <div className="mt-3 rounded-[1.4rem] border border-sky-300/20 bg-slate-900/90 p-3 text-center">
                  <p className="text-lg font-black leading-tight text-white">{personal.name}</p>
                  <p className="mt-1 text-xs font-bold leading-5 text-sky-100">{faculty}</p>
                  <p className="font-mono text-[10px] font-black uppercase tracking-[0.18em] text-sky-300">{personal.university}</p>
                </div>
              </div>
            </motion.div>

            <p className="mt-5 text-center text-sm font-semibold leading-6 text-slate-600 dark:text-slate-300">{personal.role}</p>

            <div className="mt-5 grid gap-2 text-sm text-slate-600 dark:text-slate-300">
              <span className="flex items-center gap-2"><GraduationCap size={16} className="text-sky-500" />{faculty} · {personal.cycle}</span>
              <span className="flex items-center gap-2"><MapPin size={16} className="text-sky-500" />{personal.location}</span>
            </div>

            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex gap-2">
                {personal.socials.map((social) => {
                  const Icon = socialIcons[social.icon] ?? RadioTower;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      title={social.note ?? social.name}
                      className="grid h-11 w-11 place-items-center rounded-2xl border border-sky-400/20 bg-white/70 text-slate-700 transition hover:-translate-y-1 hover:border-sky-400 hover:text-sky-700 dark:bg-slate-900/70 dark:text-slate-200 dark:hover:text-sky-300"
                    >
                      <Icon size={18} />
                    </a>
                  );
                })}
              </div>
              <ModeOrb />
            </div>
          </section>

          <nav className="rounded-[1.8rem] border border-sky-400/20 bg-white/60 p-3 shadow-[0_18px_60px_rgba(15,23,42,.10)] backdrop-blur dark:bg-slate-950/50">
            <p className="px-3 pb-2 font-mono text-[10px] font-black uppercase tracking-[0.32em] text-slate-500 dark:text-slate-400">Mapa de misión</p>
            <div className="grid gap-1.5">
              {navItems.map((item, index) => {
                const active = activeId === item.id;
                const Icon = sectionIconMap[item.icon] ?? Network;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onNavigate(item.id)}
                    className={`group relative overflow-hidden rounded-2xl px-3 py-3 text-left transition ${active ? 'bg-sky-400 text-slate-950 shadow-[0_0_28px_rgba(56,189,248,.32)]' : 'text-slate-600 hover:bg-sky-400/10 dark:text-slate-300'}`}
                  >
                    <span className="relative z-10 flex items-center gap-3">
                      <span className={`grid h-9 w-9 place-items-center rounded-xl ${active ? 'bg-slate-950 text-sky-200' : 'bg-slate-900/5 text-sky-600 dark:bg-white/10 dark:text-sky-300'}`}>
                        <Icon size={17} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-black">{item.title}</span>
                        <span className={`block font-mono text-[10px] uppercase tracking-[0.18em] ${active ? 'text-slate-800' : 'text-slate-400'}`}>Nodo {String(index + 1).padStart(2, '0')}</span>
                      </span>
                      <ChevronRight size={17} className={active ? 'opacity-100' : 'opacity-35'} />
                    </span>
                  </button>
                );
              })}
            </div>
          </nav>
        </div>
      </motion.aside>
    </>
  );
}
