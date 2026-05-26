'use client';

import { useMemo, useRef, useState } from 'react';
import type { PortfolioData } from '@/types/cv';
import { useScrollTelemetry } from '@/hooks/useScrollTelemetry';
import { useSectionTelemetry } from '@/hooks/useSectionTelemetry';
import { HeroManifest } from './HeroManifest';
import { IdentityDock } from './IdentityDock';
import { KnowledgeArchive } from './KnowledgeArchive';
import { SignalBackdrop } from './SignalBackdrop';
import { TelemetryRail } from './TelemetryRail';

export function MissionControl({ data }: { data: PortfolioData }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const scrollRef = useRef<HTMLElement | null>(null);
  const sectionIds = useMemo(() => ['inicio', ...data.sections.map((section) => section.id)], [data.sections]);
  const activeId = useSectionTelemetry(sectionIds);
  const progress = useScrollTelemetry(scrollRef);

  const navigateTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMenuOpen(false);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <SignalBackdrop />
      <IdentityDock
        personal={data.personal}
        sections={data.sections}
        activeId={activeId}
        open={menuOpen}
        onOpen={() => setMenuOpen(true)}
        onClose={() => setMenuOpen(false)}
        onNavigate={navigateTo}
      />
      <TelemetryRail progress={progress} />

      <main ref={scrollRef} className="relative z-10 h-screen overflow-y-auto px-4 pb-20 pt-16 md:px-8 xl:ml-[420px] xl:px-12 xl:pt-8 2xl:px-16">
        <HeroManifest personal={data.personal} highlights={data.highlights} skills={data.skills} />
        <div className="mx-auto max-w-7xl">
          {data.sections.map((section) => (
            <KnowledgeArchive key={section.id} section={section} />
          ))}
        </div>
      </main>
    </div>
  );
}
