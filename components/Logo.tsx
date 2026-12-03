export default function Logo() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" className="logo-mark">
      <path d="M20 2c10 0 18 6 18 17s-7 19-18 19S2 31 2 20 10 2 20 2z" fill="var(--ink)" />
      <path d="M17 27.5V11l12-3v16" fill="none" stroke="var(--bg)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx="13.6" cy="27.6" rx="4.4" ry="3.4" fill="var(--nC)" />
      <ellipse cx="25.6" cy="24.4" rx="4.4" ry="3.4" fill="var(--nE)" />
    </svg>
  );
}
