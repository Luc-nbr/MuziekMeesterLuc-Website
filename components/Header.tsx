'use client';
import { motion, useMotionValueEvent, useScroll, useSpring } from 'motion/react';
import { useEffect, useState } from 'react';
import Logo from './Logo';

const LINKS = [
  ['muziek', 'Muziek'],
  ['lesplannen', 'Lesplannen'],
  ['speelhoek', 'Speelhoek'],
  ['over', 'Over Luc'],
] as const;

export default function Header() {
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  useMotionValueEvent(scrollY, 'change', (v) => setStuck(v > 24));

  // welke sectie is in beeld
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    [...LINKS.map((l) => l[0]), 'contact'].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <header className={`top${stuck ? ' stuck' : ''}`}>
      <nav className="nav" aria-label="Hoofdmenu">
        <a className="logo" href="#top" aria-label="MuziekMeesterLuc, naar boven">
          <Logo />
          <span>
            MuziekMeester<b>Luc</b>
          </span>
        </a>
        <button className="menu-btn" aria-expanded={open} aria-controls="menu" aria-label="Menu" onClick={() => setOpen(!open)}>
          <span />
          <span />
          <span />
        </button>
        <ul id="menu" className={`menu${open ? ' open' : ''}`} onClick={() => setOpen(false)}>
          {LINKS.map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={active === id ? 'act' : ''}>
                {active === id && <motion.span className="act-bg" layoutId="nav-act" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="lbl">{label}</span>
              </a>
            </li>
          ))}
          <li>
            <a className="pill" href="#contact">
              Contact
            </a>
          </li>
        </ul>
      </nav>
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
    </header>
  );
}
