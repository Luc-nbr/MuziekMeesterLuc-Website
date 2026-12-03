'use client';
import { motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import Reveal from './Reveal';
import { ac, DRUMS, type Drum } from '@/lib/audio';
import { hitNote, onNoteHit } from '@/lib/bus';
import { NOTES, SCALE, SOLFA, noteColor } from '@/lib/notes';

/* ---------- boomwhacker-klavier ---------- */
function Tubes() {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(
    () =>
      onNoteHit((i) => {
        const el = refs.current[i];
        if (!el) return;
        el.classList.remove('hit');
        void el.offsetWidth;
        el.classList.add('hit');
        window.setTimeout(() => el.classList.remove('hit'), 450);
      }),
    [],
  );
  return (
    <div className="tubes">
      {SCALE.map((n, i) => (
        <motion.button
          key={n}
          ref={(el) => {
            refs.current[i] = el;
          }}
          className="tube"
          style={{ '--c': noteColor(n), '--h': `${Math.round((100 * NOTES.C.f) / NOTES[n].f)}%` } as React.CSSProperties}
          aria-label={`${n.replace("'", ' hoog')} ${SOLFA[i]}`}
          onPointerDown={() => hitNote(i)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              hitNote(i);
            }
          }}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ type: 'spring', stiffness: 180, damping: 14, delay: i * 0.05 }}
        >
          {NOTES[n].label}
          <small>{SOLFA[i]}</small>
        </motion.button>
      ))}
    </div>
  );
}

/* ---------- ritmemaker ---------- */
const ROWS: { id: Drum; naam: string; c: string }[] = [
  { id: 'bas', naam: 'Bas', c: 'var(--nC)' },
  { id: 'snare', naam: 'Snare', c: 'var(--nD)' },
  { id: 'hihat', naam: 'Hihat', c: 'var(--nE)' },
  { id: 'klap', naam: 'Klap', c: 'var(--nB)' },
];
type Pattern = Record<Drum, number[]>;
const PRESETS: Record<string, Pattern> = {
  Basis: { bas: [0, 4], snare: [], hihat: [0, 2, 4, 6], klap: [2, 6] },
  Pop: { bas: [0, 3, 4], snare: [2, 6], hihat: [0, 1, 2, 3, 4, 5, 6, 7], klap: [] },
  Disco: { bas: [0, 2, 4, 6], snare: [], hihat: [1, 3, 5, 7], klap: [2, 6] },
  Hiphop: { bas: [0, 5], snare: [2, 6], hihat: [0, 2, 3, 4, 6], klap: [7] },
};
const COUNT = ['1', 'en', '2', 'en', '3', 'en', '4', 'en'];
const toGrid = (p: Pattern) => Object.fromEntries(ROWS.map((r) => [r.id, COUNT.map((_, s) => p[r.id].includes(s))])) as Record<Drum, boolean[]>;

function BeatMaker() {
  const [grid, setGrid] = useState(() => toGrid(PRESETS.Pop));
  const [preset, setPreset] = useState<string | null>('Pop');
  const [bpm, setBpm] = useState(96);
  const [on, setOn] = useState(false);
  const [step, setStep] = useState(-1);
  const gridRef = useRef(grid);
  const bpmRef = useRef(bpm);
  gridRef.current = grid;
  bpmRef.current = bpm;

  useEffect(() => {
    if (!on) {
      setStep(-1);
      return;
    }
    const c = ac();
    let s = 0;
    let next = c.currentTime + 0.06;
    const timers: number[] = [];
    const schedule = () => {
      const dur = 60 / bpmRef.current / 2;
      while (next < c.currentTime + 0.12) {
        const at = next;
        const cur = s;
        ROWS.forEach((r) => gridRef.current[r.id][cur] && DRUMS[r.id](at));
        timers.push(window.setTimeout(() => setStep(cur), Math.max(0, (at - c.currentTime) * 1000)));
        next += dur;
        s = (s + 1) % 8;
      }
    };
    schedule();
    const iv = window.setInterval(schedule, 25);
    return () => {
      clearInterval(iv);
      timers.forEach(clearTimeout);
    };
  }, [on]);

  const toggleCell = (r: Drum, s: number) => {
    const nextVal = !grid[r][s];
    setGrid({ ...grid, [r]: grid[r].map((v, k) => (k === s ? nextVal : v)) });
    setPreset(null);
    if (nextVal && !on) DRUMS[r](ac().currentTime);
  };

  return (
    <>
      <div className="beat">
        <span />
        {COUNT.map((c, s) => (
          <span key={s} className={`cnt${step === s ? ' now' : ''}`}>
            {c}
          </span>
        ))}
        {ROWS.map((r) => (
          <Row key={r.id} r={r} cells={grid[r.id]} step={step} onToggle={toggleCell} />
        ))}
      </div>
      <div className="beat-ctrl">
        <motion.button className="btn btn-sun" aria-pressed={on} onClick={() => setOn(!on)} whileTap={{ scale: 0.94 }}>
          {on ? '■ Stop' : '▶ Start'}
        </motion.button>
        <label className="tempo" htmlFor="bpm">
          Tempo
          <input type="range" id="bpm" min={60} max={160} value={bpm} onChange={(e) => setBpm(+e.target.value)} />
          <output>{bpm}</output>
        </label>
        <div className="presets">
          {Object.keys(PRESETS).map((k) => (
            <button
              key={k}
              className={`chip${preset === k ? ' on' : ''}`}
              onClick={() => {
                setGrid(toGrid(PRESETS[k]));
                setPreset(k);
              }}
            >
              {k}
            </button>
          ))}
        </div>
        <button
          className="btn btn-ghost"
          onClick={() => {
            setGrid(toGrid({ bas: [], snare: [], hihat: [], klap: [] }));
            setPreset(null);
          }}
        >
          Wissen
        </button>
      </div>
    </>
  );
}

function Row({ r, cells, step, onToggle }: { r: (typeof ROWS)[number]; cells: boolean[]; step: number; onToggle: (r: Drum, s: number) => void }) {
  return (
    <>
      <span className="lbl">{r.naam}</span>
      {cells.map((v, s) => (
        <motion.button
          key={s}
          className={`cell${s % 2 ? '' : ' q'}${step === s ? ' now' : ''}`}
          style={{ '--c': r.c } as React.CSSProperties}
          aria-pressed={v}
          aria-label={`${r.naam}, tel ${COUNT[s]} (${s + 1})`}
          onClick={() => onToggle(r.id, s)}
          animate={v && step === s ? { scale: [1, 1.22, 1] } : { scale: 1 }}
          transition={{ duration: 0.18 }}
          whileTap={{ scale: 0.85 }}
        />
      ))}
    </>
  );
}

export default function Playground() {
  return (
    <section className="band speel wavy flip" id="speelhoek">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2>Speelhoek</h2>
          <p>Digitaal lesmateriaal dat je zo op het digibord zet. Geen account, geen installatie: klikken en spelen.</p>
        </Reveal>
        <div className="tools">
          <Reveal as="article" className="tool">
            <div className="tool-head">
              <h3>Boomwhacker-klavier</h3>
              <p>Acht buizen van lage do tot hoge do. Hoe langer de buis, hoe lager de toon.</p>
            </div>
            <Tubes />
          </Reveal>
          <Reveal as="article" className="tool" delay={0.1}>
            <div className="tool-head">
              <h3>Ritmemaker</h3>
              <p>Klik vakjes aan en bouw een beat van één maat. Acht vakjes zijn vier tellen.</p>
            </div>
            <BeatMaker />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
