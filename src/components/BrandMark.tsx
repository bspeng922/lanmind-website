/**
 * src/components/BrandMark.tsx — Official LanMind brand mark matching lanmind-icon.svg.
 *
 * CALLING SPEC:
 *   <BrandMark size={32} /> -> SVG logo node
 *   Side effects: None.
 */

interface BrandMarkProps {
  readonly size?: number;
  readonly className?: string;
}

export function BrandMark({ size = 32, className = '' }: BrandMarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1024 1024"
      width={size}
      height={size}
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="lanmind-brand-grad" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#2563eb" />
          <stop offset="1" stopColor="#6366f1" />
        </linearGradient>
      </defs>
      <rect x="64" y="64" width="896" height="896" rx="224" fill="url(#lanmind-brand-grad)" />
      <path
        d="M554 208 292 552h226l-48 264 262-344H506z"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="72"
      />
    </svg>
  );
}
