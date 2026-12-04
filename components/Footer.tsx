import Logo, { Wordmark } from './Logo';
import { TEKST } from '@/content/data';

export default function Footer() {
  return (
    <footer className="foot wavy">
      <div className="wrap foot-in">
        <a className="logo" href="#top">
          <Logo />
          <Wordmark />
        </a>
        <p>{TEKST.footer}</p>
        <p className="small">© {new Date().getFullYear()} MuziekMeesterLuc · muziekmeesterluc.nl</p>
      </div>
    </footer>
  );
}
