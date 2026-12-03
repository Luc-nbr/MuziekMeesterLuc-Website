'use client';
import { motion } from 'motion/react';

const DOORS = [
  {
    href: '#muziek',
    c: 'var(--nC)',
    t: 'Muziek',
    d: 'Mijn eigen singles en melodieën om mee te spelen',
    icon: (
      <>
        <path d="M19 34V12l18-5v22" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx="14" cy="34.5" rx="6" ry="4.6" fill="currentColor" />
        <ellipse cx="32" cy="29.5" rx="6" ry="4.6" fill="currentColor" />
      </>
    ),
  },
  {
    href: '#lesplannen',
    c: 'var(--nF)',
    t: 'Lesplannen',
    d: 'Complete lessen per groep, klaar om te printen',
    icon: (
      <>
        <rect x="10" y="7" width="28" height="34" rx="6" fill="none" stroke="currentColor" strokeWidth="3.5" />
        <path d="M17 17h14M17 24h14M17 31h8" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" />
      </>
    ),
  },
  {
    href: '#speelhoek',
    c: 'var(--nA)',
    t: 'Speelhoek',
    d: 'Digitaal klavier en ritmemaker voor het digibord',
    icon: (
      <>
        <rect x="8" y="10" width="7" height="30" rx="3.5" fill="currentColor" />
        <rect x="18.5" y="16" width="7" height="24" rx="3.5" fill="currentColor" />
        <rect x="29" y="21" width="7" height="19" rx="3.5" fill="currentColor" />
        <circle cx="40" cy="12" r="3" fill="currentColor" />
      </>
    ),
  },
];

export default function Doors() {
  return (
    <section className="band ontdek" aria-label="Ontdek de site">
      <div className="wrap doors">
        {DOORS.map((d, i) => (
          <motion.a
            key={d.t}
            className="door"
            href={d.href}
            style={{ '--c': d.c } as React.CSSProperties}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', stiffness: 140, damping: 18, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
          >
            <motion.span className="door-ic" whileHover={{ rotate: [0, -10, 8, 0] }} transition={{ duration: 0.5 }}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                {d.icon}
              </svg>
            </motion.span>
            <span className="door-t">
              <b>{d.t}</b>
              {d.d}
            </span>
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </motion.a>
        ))}
      </div>
    </section>
  );
}
