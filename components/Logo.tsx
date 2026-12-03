import Image from 'next/image';

/** Speels gitaarlogo. */
export default function Logo({ size = 44 }: { size?: number }) {
  return <Image className="logo-mark" src="/img/logo/logo-gitaar.webp" alt="" width={size} height={size} priority />;
}
