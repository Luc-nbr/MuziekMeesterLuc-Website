'use client';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import Reveal from './Reveal';
import { ARTIEST, SINGLES } from '@/content/data';

const MAANDEN = ['jan', 'feb', 'mrt', 'apr', 'mei', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'];
const datum = (d: string) => {
  const [j, m, dag] = d.split('-').map(Number);
  return `${dag} ${MAANDEN[m - 1]} ${j}`;
};

function Platforms() {
  return (
    <div className="platforms">
      <a className="pf pf-apple" href={ARTIEST.apple} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9s-1.8-.9-3-.8c-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.3z" fill="currentColor"/></svg>
        Apple Music
      </a>
      <a className="pf pf-yt" href={ARTIEST.youtube} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 8.2s-.2-1.5-.8-2.1c-.8-.8-1.7-.8-2.1-.9C16.2 5 12 5 12 5s-4.2 0-7.1.2c-.4.1-1.3.1-2.1.9-.6.6-.8 2.1-.8 2.1S2 9.9 2 11.6v1.6c0 1.7.2 3.4.2 3.4s.2 1.5.8 2.1c.8.8 1.8.8 2.3.9 1.6.2 6.7.2 6.7.2s4.2 0 7.1-.2c.4-.1 1.3-.1 2.1-.9.6-.6.8-2.1.8-2.1s.2-1.7.2-3.4v-1.6c0-1.7-.2-3.4-.2-3.4zM10 15.1V9.2l5.4 3-5.4 2.9z" fill="currentColor"/></svg>
        YouTube Music
      </a>
      <a className="pf pf-sp" href={ARTIEST.spotify} target="_blank" rel="noopener">
        <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="currentColor"/><path d="M7 9.5c3.5-1 7.3-.7 10.2.9M7.6 12.6c2.9-.8 6-.5 8.4.8M8.2 15.5c2.3-.6 4.6-.4 6.5.6" fill="none" stroke="var(--pf-bg,#fff)" strokeWidth="1.6" strokeLinecap="round"/></svg>
        Spotify
      </a>
    </div>
  );
}

export default function Releases() {
  const [active, setActive] = useState(0);
  const s = SINGLES[active];
  return (
    <section className="band releases wavy" id="muziek">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2>Mijn muziek</h2>
          <p>
            Eigen liedjes voor in de klas, thuis en onderweg. Luister hier een stukje of beluister ze helemaal op je favoriete
            streamingdienst.
          </p>
        </Reveal>

        <div className="rel-grid">
          <Reveal className="rel-feature">
            <AnimatePresence mode="wait">
              <motion.div
                key={s.titel}
                className="rel-cover"
                initial={{ opacity: 0, rotate: -6, scale: 0.9 }}
                animate={{ opacity: 1, rotate: 0, scale: 1 }}
                exit={{ opacity: 0, rotate: 6, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              >
                <Image src={s.hoes} alt={`Hoes van ${s.titel}`} width={600} height={600} />
                <motion.span className="vinyl" aria-hidden="true" animate={{ rotate: 360 }} transition={{ duration: 6, repeat: Infinity, ease: 'linear' }} />
              </motion.div>
            </AnimatePresence>
            <div className="rel-info">
              <p className="rel-kicker">{active === 0 ? 'Nieuwste single' : 'Single'} · {datum(s.datum)}</p>
              <h3>{s.titel}</h3>
              <p className="rel-meta">
                {s.genre} · {s.duur}
              </p>
              <iframe
                key={s.appleTrack}
                className="rel-player"
                title={`Luister naar ${s.titel}`}
                allow="autoplay *; encrypted-media *; fullscreen *; clipboard-write"
                sandbox="allow-forms allow-popups allow-same-origin allow-scripts allow-storage-access-by-user-activation allow-top-navigation-by-user-activation"
                src={`https://embed.music.apple.com/nl/album/${s.appleAlbum}?i=${s.appleTrack}&theme=light`}
                loading="lazy"
              />
              <Platforms />
            </div>
          </Reveal>

          <ol className="rel-list">
            {SINGLES.map((x, i) => (
              <Reveal as="li" key={x.titel} delay={i * 0.06}>
                <button className={`rel-item${i === active ? ' on' : ''}`} onClick={() => setActive(i)} aria-pressed={i === active}>
                  <Image src={x.hoes} alt="" width={120} height={120} />
                  <span className="rel-t">
                    <b>{x.titel}</b>
                    <small>
                      {datum(x.datum)} · {x.duur}
                    </small>
                  </span>
                  <span className="rel-play" aria-hidden="true">
                    {i === active ? (
                      <span className="eq small">
                        <i />
                        <i />
                        <i />
                      </span>
                    ) : (
                      <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                    )}
                  </span>
                </button>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
