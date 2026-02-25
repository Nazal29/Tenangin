export function YouthFigure() {
  return (
    <svg viewBox="0 0 220 220" className="h-full w-full" aria-hidden>
      <defs>
        <linearGradient id="hoodie" x1="0" x2="1">
          <stop offset="0%" stopColor="#1f5d3b" />
          <stop offset="100%" stopColor="#2b7b4f" />
        </linearGradient>
      </defs>
      <ellipse cx="110" cy="202" rx="66" ry="14" fill="#d6e8d8" />
      <circle cx="112" cy="70" r="30" fill="#ffd8b1" />
      <path d="M80 72c6-23 47-28 64-5 2-8-2-20-14-28-24-15-52-7-57 20-1 4 0 8 7 13z" fill="#21242b" />
      <rect x="66" y="102" width="94" height="84" rx="32" fill="url(#hoodie)" />
      <rect x="95" y="116" width="38" height="54" rx="14" fill="#f4f6f5" />
      <rect x="134" y="122" width="28" height="42" rx="10" fill="#243226" />
      <circle cx="148" cy="142" r="3.5" fill="#96e0ad" />
      <path d="M58 128l24 10-10 20-22-12z" fill="#2b7b4f" />
      <path d="M164 128l-20 8 8 22 20-8z" fill="#2b7b4f" />
      <path d="M24 156c10-16 30-15 38-2-14-1-21 7-26 17z" fill="#8abf96" />
      <path d="M180 170c7-16 24-20 36-11-12 3-18 11-23 20z" fill="#8abf96" />
      <circle cx="182" cy="45" r="18" fill="#ffd061" />
      <path d="M176 42h12M182 36v12" stroke="#f5a623" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
