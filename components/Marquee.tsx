import { SCALE, noteColor } from '@/lib/notes';

import { TEKST } from '@/content/data';

const ITEMS = TEKST.lint;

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
