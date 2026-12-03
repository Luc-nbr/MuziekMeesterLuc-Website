'use client';
import Image from 'next/image';
import { animate, motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import Staff from './Staff';
import { LESPLANNEN, LIEDJES, SINGLES } from '@/content/data';
import { hitNote, onNoteHit } from '@/lib/bus';
import { onPlayingChange, playMelody, stopMelody } from '@/lib/audio';
import { SCALE, noteColor, scaleIndex } from '@/lib/notes';

const WORDS = ['Muziek', 'maken', 'doe', 'je', 'samen'];
const spring = { type: 'spring', stiffness: 260, damping: 18 } as const;

/* kleine noot-icoontjes die uit de gitaar omhoog zweven */
const NOTE_PATHS = [
  'M9 22V5l12-3v15',
  'M10 22V4',
];
function NoteGlyph({ color, kind }: { color: string; kind: number }) {
  return (
    <svg viewBox="0 0 26 28" width="100%" height="100%" aria-hidden="true">
      <path d={NOTE_PATHS[kind]} fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="6" cy="22" rx="5" ry="3.8" fill={color} />
      {kind === 0 && <ellipse cx="18" cy="17" rx="5" ry="3.8" fill={color} />}
      {kind === 1 && <path d="M10 4c4 1 7 3 7 8" fill="none" stroke={color} strokeWidth="3" strokeLinecap="round" />}
    </svg>
  );
}

function Counter({ to, label }: { to: number; label: string }) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const c = animate(0, to, {
      duration: 1.4,
      delay: 0.9,
      ease: 'easeOut',
      onUpdate: (v) => {
        if (ref.current) ref.current.textContent = String(Math.round(v));
      },
    });
    return () => c.stop();
  }, [to]);
  return (
    <li>
      <b ref={ref}>{to}</b>
      <span>{label}</span>
    </li>
  );
}

type Burst = { id: number; i: number; x: number; r: number; kind: number };

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });
  const sy = useSpring(my, { stiffness: 50, damping: 18 });
  const photoX = useTransform(sx, (v) => v * 10);
  const photoY = useTransform(sy, (v) => v * 8);
  const backX = useTransform(sx, (v) => v * -22);
  const backY = useTransform(sy, (v) => v * -16);
  const cardX = useTransform(sx, (v) => v * 22);
  const cardY = useTransform(sy, (v) => v * 18);

  const [playing, setPlaying] = useState(false);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const song = LIEDJES[0];

  useEffect(() => onPlayingChange((id) => setPlaying(id === 'hero')), []);

  // elke noot die klinkt laat een gekleurde noot uit de gitaar opstijgen
  useEffect(() => {
    let id = 0;
    return onNoteHit((i) => {
      const b = { id: id++, i, x: 20 + Math.random() * 50, r: Math.random() * 40 - 20, kind: Math.random() > 0.5 ? 1 : 0 };
      setBursts((list) => [...list.slice(-14), b]);
    });
  }, []);

  const toggle = () => {
    if (playing) return stopMelody();
    playMelody('hero', song, (n) => {
      const i = scaleIndex(n);
      if (i > -1) hitNote(i, false);
    });
  };

  return (
    <section
      className="hero"
      ref={ref}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return;
        const r = ref.current!.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width - 0.5) * 2);
        my.set(((e.clientY - r.top) / r.height - 0.5) * 2);
      }}
    >
      <div className="grain" aria-hidden="true" />
      <motion.div
        className="blob b1"
        aria-hidden="true"
        animate={{ x: [0, 30, -10, 0], y: [0, 20, 40, 0], rotate: [0, 12, -6, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob b2"
        aria-hidden="true"
        animate={{ x: [0, 24, 0], y: [0, -18, 0], rotate: [0, -10, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="blob b3"
        aria-hidden="true"
        animate={{ x: [0, -16, 10, 0], y: [0, 14, -8, 0] }}
        transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="hero-in">
        <div className="hero-text">
          <motion.p className="hello" initial={{ opacity: 0, y: 16, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={spring}>
            <motion.span
              className="hello-ic"
              aria-hidden="true"
              animate={{ rotate: [0, -14, 12, -8, 0] }}
              transition={{ duration: 1.6, delay: 1, repeat: Infinity, repeatDelay: 4 }}
            >
              <Image src="/img/logo/luc-cartoon.webp" alt="" width={80} height={80} />
            </motion.span>
            Hoi, ik ben Luc · muziekmeester
          </motion.p>

          <h1 aria-label={WORDS.join(' ')}>
            {WORDS.map((w, i) => (
              <span className="w" key={w} aria-hidden="true">
                <motion.span
                  initial={{ y: '110%', rotate: 6 }}
                  animate={{ y: '0%', rotate: 0 }}
                  transition={{ ...spring, delay: 0.15 + i * 0.08 }}
                >
                  {w}
                </motion.span>
                {w === 'samen' && (
                  <svg className="squiggle" viewBox="0 0 220 24" preserveAspectRatio="none">
                    <motion.path
                      d="M4 16C30 6 52 6 74 14s46 10 70 2 50-10 72-2"
                      fill="none"
                      stroke="var(--coral)"
                      strokeWidth="7"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.9, delay: 0.8, ease: 'easeInOut' }}
                    />
                  </svg>
                )}
              </span>
            ))}
          </h1>

          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.55, duration: 0.6 }}>
            Liedjes om mee te spelen, kant-en-klare lesplannen en speelse digitale tools voor muziekles op de basisschool.
            Gratis te gebruiken in je eigen klas.
          </motion.p>

          <motion.div className="cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>
            <motion.a className="btn btn-ink" href="#lesplannen" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              Bekijk de lesplannen
            </motion.a>
            <motion.a className="btn btn-line" href="#speelhoek" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}>
              Naar de speelhoek
            </motion.a>
          </motion.div>

          <motion.ul className="stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>
            <Counter to={SINGLES.length} label="eigen singles" />
            <Counter to={LIEDJES.length} label="meespeel-liedjes" />
            <Counter to={LESPLANNEN.length} label="lesplannen" />
          </motion.ul>
        </div>

        <div className="hero-art">
          <motion.div className="photo-back" style={{ x: backX, y: backY }} aria-hidden="true" />
          <motion.div
            className="photo-blob"
            style={{ x: photoX, y: photoY }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ type: 'spring', stiffness: 120, damping: 16, delay: 0.2 }}
          >
            <Image
              src="/img/luc-gitaar-1000.webp"
              alt="Luc speelt gitaar"
              width={1000}
              height={1239}
              priority
              sizes="(min-width: 900px) 440px, 80vw"
            />
          </motion.div>

          {/* zwevende noten: altijd een paar, plus één per gespeelde noot */}
          <div className="note-field" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((k) => (
              <span
                key={k}
                className="drift"
                style={{ left: `${14 + k * 13}%`, animationDelay: `${k * -1.7}s`, color: noteColor(SCALE[(k * 3) % 7]) } as React.CSSProperties}
              >
                <NoteGlyph color="currentColor" kind={k % 2} />
              </span>
            ))}
            {bursts.map((b) => (
              <motion.span
                key={b.id}
                className="burst"
                style={{ left: `${b.x}%` }}
                initial={{ y: 0, opacity: 0, scale: 0.4, rotate: 0 }}
                animate={{ y: -260, opacity: [0, 1, 1, 0], scale: 1.1, rotate: b.r }}
                transition={{ duration: 1.8, ease: 'easeOut' }}
                onAnimationComplete={() => setBursts((list) => list.filter((x) => x.id !== b.id))}
              >
                <NoteGlyph color={noteColor(SCALE[b.i])} kind={b.kind} />
              </motion.span>
            ))}
          </div>

          <motion.div className="pos-player" style={{ x: cardX, y: cardY }}>
          <motion.div
            className={`player${playing ? ' on' : ''}`}
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ ...spring, delay: 1.1 }}
          >
            <motion.button
              className="player-btn"
              onClick={toggle}
              aria-pressed={playing}
              aria-label={playing ? 'Stop' : `Speel ${song.titel}`}
              whileTap={{ scale: 0.9 }}
            >
              {playing ? (
                <svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2" /></svg>
              ) : (
                <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
              )}
            </motion.button>
            <span className="player-t">
              <small>{playing ? 'Nu speelt' : 'Speel mee'}</small>
              {song.titel}
            </span>
            <span className="eq" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((k) => (
                <i key={k} style={{ animationDelay: `${k * -0.17}s`, background: noteColor(SCALE[k + 1]) }} />
              ))}
            </span>
          </motion.div>
          </motion.div>

          <motion.div className="pos-card" style={{ x: backX, y: backY }}>
          <motion.a
            className="float-card"
            href="#lesplannen"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...spring, delay: 1.3 }}
            whileHover={{ scale: 1.04, rotate: -1 }}
          >
            <b>{LESPLANNEN.length}</b>
            <span>
              lesplannen
              <br />
              groep 1 t/m 8
            </span>
          </motion.a>
          </motion.div>
        </div>
      </div>

      <div className="staff-wrap">
        <Staff />
        <p className="staff-hint">
          Tik op de noten
          <span className="keys">
            , of speel met je toetsenbord: <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd> <kbd>F</kbd> <kbd>G</kbd> <kbd>H</kbd> <kbd>J</kbd> <kbd>K</kbd>
          </span>
        </p>
      </div>
    </section>
  );
}
