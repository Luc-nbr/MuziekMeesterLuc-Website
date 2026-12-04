'use client';
import Image from 'next/image';
import { motion } from 'motion/react';
import Reveal from './Reveal';
import { TEKST } from '@/content/data';

export default function About() {
  return (
    <section className="band over wavy" id="over">
      <div className="wrap over-grid">
        <Reveal className="over-photo">
          <motion.div className="over-back" aria-hidden="true" animate={{ rotate: [0, 6, -4, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
          <div className="over-pic">
            <Image src={TEKST.over.foto} alt={TEKST.over.fotoAlt} width={1000} height={1305} sizes="(min-width: 900px) 460px, 90vw" />
          </div>
        </Reveal>
        <div className="over-text">
          <Reveal>
            <h2>{TEKST.over.kop}</h2>
            {TEKST.over.alineas.map((a) => (
              <p key={a}>{a}</p>
            ))}
          </Reveal>
          <ul className="facts">
            {TEKST.over.kenmerken.map(({ titel: b, tekst: s }, i) => (
              <Reveal as="li" key={b} delay={i * 0.08}>
                <b>{b}</b>
                <span>{s}</span>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
