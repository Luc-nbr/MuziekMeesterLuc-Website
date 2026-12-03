'use client';
import { AnimatePresence, motion } from 'motion/react';
import { useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Reveal from './Reveal';
import { LESPLANNEN, type Lesplan } from '@/content/data';

const GROEPEN = ['alle', '1-2', '3-4', '5-6', '7-8'] as const;
const g = (s: string) => s.replace('-', '–');

function NoteIcon() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true">
      <path d="M17 29V9l14-4v19" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="12.5" cy="29" rx="5" ry="3.8" fill="currentColor" />
      <ellipse cx="26.5" cy="24.5" rx="5" ry="3.8" fill="currentColor" />
    </svg>
  );
}

function PlanContent({ p, onClose, onPrint }: { p: Lesplan; onClose?: () => void; onPrint?: () => void }) {
  const c = { '--c': `var(--n${p.kleur})` } as React.CSSProperties;
  return (
    <>
      <div className="dlg-top" style={c}>
        <p>
          Groep {g(p.groep)} · {p.thema} · {p.duur} minuten
        </p>
        <h2 id="plan-title">{p.titel}</h2>
      </div>
      <div className="dlg-main" style={c}>
        <h4>Lesdoel</h4>
        <p>{p.doel}</p>
        <h4>Materiaal</h4>
        <ul>
          {p.materiaal.map((m) => (
            <li key={m}>{m}</li>
          ))}
        </ul>
        <h4>Zo pak je het aan</h4>
        <ol className="steps">
          {p.stappen.map((s) => (
            <li key={s}>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        {p.tip && (
          <p className="tip">
            <b>Tip:</b> {p.tip}
          </p>
        )}
        {onClose && (
          <div className="dlg-act">
            <button className="btn btn-ink" onClick={onPrint}>
              Print deze les
            </button>
            {p.pdf && (
              <a className="btn btn-line" href={p.pdf} download>
                Download PDF
              </a>
            )}
            <button className="btn btn-line" onClick={onClose}>
              Sluiten
            </button>
          </div>
        )}
      </div>
      {onClose && (
        <button className="x" onClick={onClose} aria-label="Sluiten" autoFocus>
          ×
        </button>
      )}
    </>
  );
}

export default function Lessons() {
  const [filter, setFilter] = useState<(typeof GROEPEN)[number]>('alle');
  const [open, setOpen] = useState<Lesplan | null>(null);
  const [printing, setPrinting] = useState<Lesplan | null>(null);
  const dlg = useRef<HTMLDialogElement>(null);
  const list = LESPLANNEN.filter((p) => filter === 'alle' || p.groep === filter);

  const show = (p: Lesplan) => {
    setOpen(p);
    dlg.current?.showModal();
    requestAnimationFrame(() => {
      if (dlg.current) dlg.current.scrollTop = 0;
    });
  };
  const close = () => dlg.current?.close();
  const print = () => {
    setPrinting(open);
    close();
    setTimeout(() => {
      window.print();
      setPrinting(null);
    }, 80);
  };

  return (
    <section className="band lessen wavy" id="lesplannen">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2>Lesplannen</h2>
          <p>Complete lessen met doel, materiaal en stap-voor-stap opbouw. Open een les, gebruik hem direct of print hem uit.</p>
        </Reveal>
        <div className="filters" role="group" aria-label="Filter op groep">
          {GROEPEN.map((gr) => (
            <button key={gr} className={`chip${filter === gr ? ' on' : ''}`} aria-pressed={filter === gr} onClick={() => setFilter(gr)}>
              {filter === gr && <motion.span className="chip-bg" layoutId="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 30 }} />}
              <span className="lbl">{gr === 'alle' ? 'Alle groepen' : `Groep ${g(gr)}`}</span>
            </button>
          ))}
        </div>
        <motion.div className="plans" layout>
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.article
                key={p.titel}
                className="plan"
                style={{ '--c': `var(--n${p.kleur})` } as React.CSSProperties}
                layout
                initial={{ opacity: 0, scale: 0.9, y: 30 }}
                whileInView={{ opacity: 1, scale: 1, y: 0 }}
                viewport={{ once: true }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 200, damping: 22, delay: (i % 3) * 0.06 }}
                whileHover={{ y: -6, rotate: i % 2 ? 0.6 : -0.6 }}
              >
                <div className="plan-top">
                  <span className="g">
                    <small>Groep</small>
                    {g(p.groep)}
                  </span>
                  <NoteIcon />
                </div>
                <div className="plan-body">
                  <h3>{p.titel}</h3>
                  <p>{p.kort}</p>
                  <div className="tags">
                    <span className="tag">{p.thema}</span>
                    <span className="tag">{p.duur} min</span>
                  </div>
                </div>
                <button className="btn btn-ink" onClick={() => show(p)}>
                  Open les
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
          {!list.length && <p className="empty">Voor deze groep staan nog geen lessen online.</p>}
        </motion.div>
      </div>

      <dialog
        ref={dlg}
        className="plan-dlg"
        aria-labelledby="plan-title"
        onClick={(e) => e.target === dlg.current && close()}
        onClose={() => setOpen(null)}
      >
        {open && (
          <motion.div className="dlg-in" initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 260, damping: 24 }}>
            <PlanContent p={open} onClose={close} onPrint={print} />
          </motion.div>
        )}
      </dialog>
      {printing &&
        createPortal(
          <div id="printArea" aria-hidden="true">
            <PlanContent p={printing} />
          </div>,
          document.body,
        )}
    </section>
  );
}
