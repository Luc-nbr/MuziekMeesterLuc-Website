'use client';
import { motion } from 'motion/react';

/** Laat inhoud zacht omhoog komen zodra hij in beeld scrolt. */
export default function Reveal({
  children,
  delay = 0,
  className,
  as = 'div',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'li' | 'article';
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -60px 0px' }}
      transition={{ type: 'spring', stiffness: 120, damping: 20, delay }}
    >
      {children}
    </M>
  );
}
