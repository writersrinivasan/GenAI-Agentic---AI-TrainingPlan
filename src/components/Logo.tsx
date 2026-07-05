export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
      <defs>
        <linearGradient id="logoGrad" x1="0" y1="0" x2="40" y2="40" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#D97757" />
          <stop offset="55%" stopColor="#7C6FBE" />
          <stop offset="100%" stopColor="#3E7CB1" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill="url(#logoGrad)" />
      <text
        x="17"
        y="27"
        textAnchor="middle"
        fontFamily="Arial, Helvetica, sans-serif"
        fontWeight="700"
        fontSize="16"
        fill="white"
      >
        SR
      </text>
      <g stroke="white" strokeWidth="1.6" strokeLinecap="round" opacity="0.95">
        <line x1="30" y1="5" x2="30" y2="13" />
        <line x1="26" y1="9" x2="34" y2="9" />
        <line x1="27.2" y1="6.2" x2="32.8" y2="11.8" />
        <line x1="27.2" y1="11.8" x2="32.8" y2="6.2" />
      </g>
    </svg>
  );
}
