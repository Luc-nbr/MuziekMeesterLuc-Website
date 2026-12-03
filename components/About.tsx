'use client';
import Image from 'next/image';
import { motion } from 'motion/react';
import Reveal from './Reveal';

export default function About() {
  return (
    <section className="band over wavy" id="over">
      <div className="wrap over-grid">
        <Reveal className="over-photo">
          <motion.div className="over-back" aria-hidden="true" animate={{ rotate: [0, 6, -4, 0] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }} />
          <div className="over-pic">
            <Image src="/img/luc-lacht-1000.webp" alt="Luc lacht met zijn gitaar" width={1000} height={1305} sizes="(min-width: 900px) 460px, 90vw" />
          </div>
        </Reveal>
        <div className="over-text">
          <Reveal>
            <h2>Over Luc</h2>
            <p>
              Ik ben Luc, muziekmeester en gitarist. Ik geloof dat elk kind muzikaal is. Het moet alleen de kans krijgen om het te ontdekken:
              door te zingen, te klappen, te spelen en vooral door het samen te doen.
            </p>
            <p>
              Op MuziekMeesterLuc verzamel ik de lessen, liedjes en tools die werken in de klas. Alles is zo gemaakt dat je het als leerkracht
              direct kunt gebruiken, ook als je zelf geen muzikant bent.
            </p>
          </Reveal>
          <ul className="facts">
            {[
              ['Muziek', 'Liedjes met meespeel-noten'],
              ['Lessen', 'Voor groep 1 t/m 8'],
              ['Speelhoek', 'Klavier en ritmemaker'],
            ].map(([b, s], i) => (
              <Reveal as="li" key={b} delay={i * 0.08}>
                <b>{b}</b>
                <span>{s}</span>
              </Reveal>
            ))}
          </ul>
          <div className="over-strip">
            <motion.div whileHover={{ rotate: -3, scale: 1.04 }}>
              <Image src="/img/luc-portret-600.webp" alt="Portret van Luc" width={600} height={816} />
            </motion.div>
            <motion.div whileHover={{ rotate: 3, scale: 1.04 }}>
              <Image src="/img/luc-wijst-600.webp" alt="Luc wijst lachend naar de camera" width={600} height={779} />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
