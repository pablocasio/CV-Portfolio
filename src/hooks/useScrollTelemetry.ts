'use client';

import { RefObject, useEffect, useState } from 'react';

export function useScrollTelemetry(targetRef: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const target = targetRef.current;
    if (!target) return;

    const updateProgress = () => {
      const maxScroll = target.scrollHeight - target.clientHeight;
      const nextProgress = maxScroll <= 0 ? 0 : target.scrollTop / maxScroll;
      setProgress(Math.min(1, Math.max(0, nextProgress)));
    };

    updateProgress();
    target.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);

    return () => {
      target.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [targetRef]);

  return Math.round(progress * 100);
}
