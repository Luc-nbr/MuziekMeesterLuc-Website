'use client';
import { useEffect, useRef, useState } from 'react';
import { hitNote, onNoteHit } from '@/lib/bus';
import { SCALE, SOLFA, noteColor } from '@/lib/notes';

/** Een golvende, levende notenbalk. De golf beweegt langzaam mee; noten springen en geven een ring als ze klinken. */
export default function Staff() {
  const box = useRef<HTMLDivElement>(null);
  const lines = useRef<(SVGPathElement | null)[]>([]);
  const notes = useRef<(SVGGElement | null)[]>([]);
  const [size, setSize] = useState({ W: 0, H: 0 });

  // maat bijhouden
  useEffect(() => {
    const el = box.current!;
    const ro = new ResizeObserver(() => setSize({ W: el.clientWidth, H: el.clientHeight }));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const { W, H } = size;
  const g = Math.max(10, Math.min(14, H / 12));
  const A = Math.min(16, H * 0.09);
  const mid = H * 0.56;
  const left = Math.min(60, W * 0.05);
  const right = W - Math.min(30, W * 0.03);
  const step = (right - left) / SCALE.length;
  const xs = SCALE.map((_, i) => left + step * (i + 0.5));

  // golf laten bewegen (stil bij 'minder beweging' of buiten beeld)
  useEffect(() => {
    if (!W) return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let raf = 0;
    let visible = true;
    const base = (x: number, ph: number) => mid + A * Math.sin((x / W) * Math.PI * 2.2 + ph);
    const draw = (ph: number) => {
      for (let l = 0; l < 5; l++) {
        let d = '';
        for (let x = 0; x <= W + 12; x += 12) d += `${x ? 'L' : 'M'}${x} ${(base(x, ph) - l * g).toFixed(1)}`;
        lines.current[l]?.setAttribute('d', d);
      }
      xs.forEach((x, i) => {
        const y = base(x, ph) - ((i - 2) * g) / 2;
        notes.current[i]?.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      });
    };
    const t0 = performance.now();
    const loop = (t: number) => {
      draw(0.5 + (t - t0) * 0.00045);
      if (visible) raf = requestAnimationFrame(loop);
    };
    draw(0.5);
    if (still) return;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(loop);
    });
    io.observe(box.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [W, H, g, A, mid, xs.join()]);

  // springen + ring bij elke geraakte noot
  useEffect(
    () =>
      onNoteHit((i) => {
        const el = notes.current[i];
        if (!el) return;
        el.classList.remove('hit');
        void el.getBoundingClientRect();
        el.classList.add('hit');
        window.setTimeout(() => el.classList.remove('hit'), 600);
      }),
    [],
  );

  return (
    <div className="staff" ref={box} role="group" aria-label="Notenbalk: tik een noot aan om hem te horen">
      {W > 0 && (
        <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
          {[0, 1, 2, 3, 4].map((l) => (
            <path
              key={l}
              ref={(el) => {
                lines.current[l] = el;
              }}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              opacity=".3"
            />
          ))}
          {SCALE.map((n, i) => {
            const pos = i - 2;
            const rx = g * 0.8;
            const ry = g * 0.6;
            const up = pos < 4;
            const sx = up ? rx * 0.88 : -rx * 0.88;
            return (
              <g
                key={n}
                className="note"
                ref={(el) => {
                  notes.current[i] = el;
                }}
                tabIndex={0}
                role="button"
                aria-label={`Speel ${n.replace("'", ' hoog')} (${SOLFA[i]})`}
                onPointerDown={() => hitNote(i)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    hitNote(i);
                  }
                }}
              >
                <rect x={-step / 2} y={-H} width={step} height={H * 2} fill="transparent" />
                <circle className="ripple" r={rx * 1.2} fill="none" stroke={noteColor(n)} strokeWidth="3" />
                <g className="nb" style={{ animationDelay: `${-i * 0.6}s` }}>
                  {pos === -2 && (
                    <line x1={-rx * 1.6} x2={rx * 1.6} y1="0" y2="0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" opacity=".5" />
                  )}
                  <line x1={sx} x2={sx} y1="0" y2={up ? -g * 3.4 : g * 3.4} stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <ellipse className="head" rx={rx} ry={ry} transform="rotate(-22)" fill={noteColor(n)} />
                  <ellipse cx={-rx * 0.3} cy={-ry * 0.3} rx={rx * 0.32} ry={ry * 0.22} transform="rotate(-22)" fill="#fff" opacity=".5" />
                </g>
                {W > 520 && (
                  <text y={(pos * g) / 2 + g + 34} textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor" opacity=".6">
                    {SOLFA[i]}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      )}
    </div>
  );
}
