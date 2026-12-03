'use client';
import { MotionConfig } from 'motion/react';
import { useEffect } from 'react';
import { hitNote } from '@/lib/bus';
import { KEYS } from '@/lib/notes';

export default function Providers({ children }: { children: React.ReactNode }) {
  // toetsen A t/m K spelen de toonladder, behalve tijdens typen
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey) return;
      if ((e.target as HTMLElement).closest('input,textarea,select')) return;
      const i = KEYS.indexOf(e.key.toLowerCase());
      if (i > -1) hitNote(i);
    };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, []);
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
