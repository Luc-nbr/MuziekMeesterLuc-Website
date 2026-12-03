'use client';
import { useEffect, useState } from 'react';
import Reveal from './Reveal';
import { LIEDJES, type Liedje } from '@/content/data';
import { onPlayingChange, playMelody, stopMelody } from '@/lib/audio';
import { hitNote } from '@/lib/bus';
import { NOTES, SCALE, SOLFA, noteColor, parseMelody, scaleIndex } from '@/lib/notes';

function SongCard({ song, id }: { song: Liedje; id: string }) {
  const [playing, setPlaying] = useState(false);
  const [now, setNow] = useState(-1);
  useEffect(
    () =>
      onPlayingChange((p) => {
        setPlaying(p === id);
        if (p !== id) setNow(-1);
      }),
    [id],
  );
  const bars = parseMelody(song.melodie);
  let k = 0;
  const toggle = () => {
    if (playing) return stopMelody();
    playMelody(id, song, (n, idx) => {
      setNow(idx);
      const i = scaleIndex(n);
      if (i > -1) hitNote(i, false);
    });
  };
  return (
    <article className={`song${playing ? ' playing' : ''}`}>
      <div className="song-head">
        <button className="play" aria-pressed={playing} aria-label={playing ? `Stop ${song.titel}` : `Speel ${song.titel}`} onClick={toggle}>
          {playing ? (
            <span className="eq small" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
        <div>
          <h3>{song.titel}</h3>
          <p className="meta">
            {song.info} · {song.tempo} bpm
          </p>
        </div>
      </div>
      {song.audio && <audio controls preload="none" src={song.audio} />}
      <div className="strip" aria-label={`Noten van ${song.titel}`}>
        {bars.map((b, bi) => (
          <span className="bar" key={bi}>
            {b.map((x) => {
              const idx = k++;
              const w = x.beats >= 4 ? ' w4' : x.beats >= 2 ? ' w2' : x.beats < 1 ? ' wh' : '';
              if (x.n === '_') return <span key={idx} className={`dot rest${w}`} />;
              return (
                <span key={idx} className={`dot${w}${idx === now ? ' on' : ''}`} style={{ '--c': noteColor(x.n) } as React.CSSProperties}>
                  {NOTES[x.n]?.label ?? x.n}
                </span>
              );
            })}
          </span>
        ))}
      </div>
    </article>
  );
}

export default function Songs() {
  return (
    <section className="band muziek" id="meespelen">
      <div className="wrap">
        <Reveal className="sec-head">
          <h2>Liedjes om mee te spelen</h2>
          <p>
            Druk op play en speel mee: elke noot licht op in zijn eigen boomwhacker-kleur. Handig op het digibord, met boomwhackers,
            klokkenspel of gewoon meezingen.
          </p>
        </Reveal>
        <div className="songs">
          {LIEDJES.map((s, i) => (
            <Reveal key={s.titel} delay={(i % 2) * 0.08}>
              <SongCard song={s} id={`song-${i}`} />
            </Reveal>
          ))}
        </div>
        <div className="legend" aria-label="Kleuren van de noten">
          {SCALE.slice(0, 7).map((n, i) => (
            <span key={n}>
              <i style={{ '--c': noteColor(n) } as React.CSSProperties} />
              {n} · {SOLFA[i]}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
