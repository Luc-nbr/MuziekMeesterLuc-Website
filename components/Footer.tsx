import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="foot wavy">
      <div className="wrap foot-in">
        <a className="logo" href="#top">
          <Logo />
          <span>
            MuziekMeester<b>Luc</b>
          </span>
        </a>
        <p>Liedjes, lesplannen en digitaal materiaal voor muziek op de basisschool.</p>
        <p className="small">© {new Date().getFullYear()} MuziekMeesterLuc · muziekmeesterluc.nl</p>
      </div>
    </footer>
  );
}
