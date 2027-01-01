export function LogoMark({ className = 'h-8 w-8' }) {
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ankoder-mark" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0" stopColor="#D6CCFF" />
          <stop offset="0.45" stopColor="#9B7BFF" />
          <stop offset="1" stopColor="#6D3BF5" />
        </linearGradient>
      </defs>
      <path
        d="M92 34 L168 176 H132 L92 100 L52 176 H16 Z"
        fill="url(#ankoder-mark)"
        stroke="url(#ankoder-mark)"
        strokeWidth="10"
        strokeLinejoin="round"
      />
      <rect x="76" y="152" width="32" height="13" rx="3" fill="currentColor" />
      <path d="M158 18 Q162 44 188 48 Q162 52 158 78 Q154 52 128 48 Q154 44 158 18 Z" fill="currentColor" />
    </svg>
  );
}

export default function Logo({ className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 text-on-background select-none ${className}`}>
      <LogoMark />
      <span className="font-manrope text-xl font-extrabold tracking-[0.14em]">ANKODER</span>
    </span>
  );
}
