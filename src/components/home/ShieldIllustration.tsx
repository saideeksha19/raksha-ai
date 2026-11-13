/**
 * Warm, text-free hero artwork drawn as inline SVG so the homepage needs no
 * external image host and stays fully available offline.
 */
export function ShieldIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 520"
      role="img"
      aria-label="Two hands protecting a shielded medical cross"
      className={className}
    >
      <defs>
        <linearGradient id="raksha-sky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F6F0E3" />
          <stop offset="55%" stopColor="#EEF4EF" />
          <stop offset="100%" stopColor="#E4EFE6" />
        </linearGradient>
        <linearGradient id="raksha-shield" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8FB79C" />
          <stop offset="100%" stopColor="#578264" />
        </linearGradient>
        <linearGradient id="raksha-hand" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3E2D2" />
          <stop offset="100%" stopColor="#DFC5AC" />
        </linearGradient>
        <radialGradient id="raksha-glow" cx="50%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="640" height="520" rx="36" fill="url(#raksha-sky)" />
      <circle cx="320" cy="245" r="185" fill="url(#raksha-glow)" />

      {/* soft rings */}
      <circle cx="320" cy="248" r="168" fill="none" stroke="#C6DCCD" strokeWidth="1.5" opacity="0.7" />
      <circle cx="320" cy="248" r="205" fill="none" stroke="#DDEBE1" strokeWidth="1.5" opacity="0.8" />

      {/* leaves */}
      <g fill="#89B398" opacity="0.85">
        <path d="M96 300c22-46 60-62 96-58-6 38-34 70-96 58Z" />
        <path d="M548 214c-14-38-46-54-78-52 2 32 24 60 78 52Z" />
      </g>
      <g fill="#A9C9B3" opacity="0.7">
        <path d="M78 372c10-30 34-44 58-42-2 26-20 46-58 42Z" />
        <path d="M566 330c-8-26-28-38-50-36 2 22 18 40 50 36Z" />
      </g>

      {/* shield */}
      <g>
        <path
          d="M320 112c34 22 68 30 96 34v104c0 66-44 106-96 130-52-24-96-64-96-130V146c28-4 62-12 96-34Z"
          fill="url(#raksha-shield)"
          stroke="#456A51"
          strokeWidth="2"
        />
        <path
          d="M320 130c28 18 56 26 78 30v88c0 54-35 88-78 108-43-20-78-54-78-108v-88c22-4 50-12 78-30Z"
          fill="#6B9B7A"
          opacity="0.55"
        />
        {/* cross */}
        <g fill="#FFFFFF">
          <rect x="306" y="176" width="28" height="112" rx="8" />
          <rect x="264" y="218" width="112" height="28" rx="8" />
        </g>
        {/* pulse line across the shield */}
        <path
          d="M232 300h48l14-26 18 52 16-34 12 18h68"
          fill="none"
          stroke="#F7E1E1"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity="0.9"
        />
      </g>

      {/* hands */}
      <g fill="url(#raksha-hand)" stroke="#C8A98D" strokeWidth="1.5">
        <path d="M132 392c18-30 46-44 78-46 24-2 44 4 60 16 6 5 5 14-3 17l-47 17c-8 3-8 15 1 17l58 12c12 3 12 21 0 24l-74 12c-40 6-72-14-86-38-8-14-4-22 13-31Z" />
        <path d="M508 392c-18-30-46-44-78-46-24-2-44 4-60 16-6 5-5 14 3 17l47 17c8 3 8 15-1 17l-58 12c-12 3-12 21 0 24l74 12c40 6 72-14 86-38 8-14 4-22-13-31Z" />
      </g>

      {/* small emergency badge */}
      <g>
        <circle cx="470" cy="128" r="30" fill="#FFFFFF" stroke="#F5C4BD" strokeWidth="2" />
        <path d="M470 112v20" stroke="#D94343" strokeWidth="6" strokeLinecap="round" />
        <circle cx="470" cy="142" r="3.6" fill="#D94343" />
      </g>
    </svg>
  );
}
