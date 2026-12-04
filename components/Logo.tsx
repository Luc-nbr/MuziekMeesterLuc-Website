import Image from 'next/image';

/** Cartoon van Luc als logo. */
export default function Logo({ size = 44 }: { size?: number }) {
  return <Image className="logo-mark" src="/img/logo/luc-cartoon.webp" alt="" width={size} height={size} priority />;
}

/** De naam in drie kleuren: Muziek (blauw), Meester (donkerblauw), Luc (oranje). */
export function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wm1">Muziek</span>
      <span className="wm2">Meester</span>
      <span className="wm3">Luc</span>
    </span>
  );
}
