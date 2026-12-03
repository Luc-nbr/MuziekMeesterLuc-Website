import Image from 'next/image';

/** Cartoon-portret van Luc als logo. */
export default function Logo({ size = 44 }: { size?: number }) {
  return <Image className="logo-mark" src="/img/logo/luc-cartoon.webp" alt="" width={size} height={size} priority />;
}
