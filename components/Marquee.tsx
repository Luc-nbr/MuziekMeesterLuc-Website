import { SCALE, noteColor } from '@/lib/notes';

const ITEMS = ['Zingen', 'Ritme', 'Boomwhackers', 'Luisteren', 'Bewegen', 'Componeren', 'Samen spelen'];

/** Een schuin lint dat eindeloos voorbij schuift. */
export default function Marquee() {
  const row = ITEMS.map((t, i) => (
    <span className="mq-item" key={t}>
      <i style={{ background: noteColor(SCALE[i % 7]) }} />
      {t}
    </span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq-track">
        <div className="mq-row">{row}</div>
        <div className="mq-row">{row}</div>
      </div>
    </div>
  );
}
