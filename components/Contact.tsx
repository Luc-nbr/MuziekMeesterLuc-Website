'use client';
import Reveal from './Reveal';

export const EMAIL = 'hallo@muziekmeesterluc.nl';

export default function Contact() {
  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const naam = String(f.get('naam')).trim();
    const school = String(f.get('school')).trim();
    const sub = `Bericht via muziekmeesterluc.nl van ${naam}`;
    const txt = `${String(f.get('bericht')).trim()}\n\n${naam}${school ? `\n${school}` : ''}`;
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(txt)}`;
  };
  return (
    <section className="band contact wavy flip" id="contact">
      <div className="wrap contact-grid">
        <Reveal>
          <h2>Samen muziek maken?</h2>
          <p>Een workshop op jouw school, een vraag over een les of een idee voor nieuw materiaal? Stuur me een bericht.</p>
          <p className="mail">
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <form className="form" onSubmit={submit}>
            <label htmlFor="f-naam">Naam</label>
            <input id="f-naam" name="naam" autoComplete="name" required />
            <label htmlFor="f-school">
              School <span className="opt">(optioneel)</span>
            </label>
            <input id="f-school" name="school" autoComplete="organization" />
            <label htmlFor="f-bericht">Bericht</label>
            <textarea id="f-bericht" name="bericht" rows={4} required />
            <button className="btn" type="submit">
              Verstuur bericht
            </button>
            <p className="form-note">Opent je eigen mailprogramma met het bericht klaar.</p>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
