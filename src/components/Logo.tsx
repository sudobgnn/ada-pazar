import { brand } from '../config/brand';

/** Original ADA PAZAR mark: a peak-and-horizon "A" (island silhouette) with a sun dot. */
export function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="var(--c-accent)" />
      <path d="M9 23 16 8l7 15" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="21" r="1.8" fill="#fff" />
    </svg>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  const [a, b] = brand.name.split(' ');
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className={`text-[17px] font-bold tracking-[0.14em] ${light ? 'text-white' : 'text-ink'}`}>
        {a}
        <span className={light ? 'text-white/70' : 'text-accent'}> {b}</span>
      </span>
    </span>
  );
}
