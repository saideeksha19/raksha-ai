/**
 * Vector recreation of the supplied hero artwork: a soft 3D shield with a coral
 * medical cross resting on a cupped hand, ringed by SOS, first-aid, location,
 * AI and readiness chips. Drawn inline so it needs no image asset.
 */
export function ShieldIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 640 480"
      role="img"
      aria-label="A soft 3D shield with a medical cross held by a hand, surrounded by SOS, first-aid, location and AI icons"
      className={className}
    >
      <defs>
        <linearGradient id="raksha-canvas" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBF6EA" />
          <stop offset="60%" stopColor="#FAF8F2" />
          <stop offset="100%" stopColor="#F0F2E6" />
        </linearGradient>
        <linearGradient id="raksha-shield-face" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#FBF9F1" />
          <stop offset="100%" stopColor="#E7EDE3" />
        </linearGradient>
        <linearGradient id="raksha-shield-rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FDFBF4" />
          <stop offset="100%" stopColor="#DCE5D8" />
        </linearGradient>
        <linearGradient id="raksha-cross" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F2847A" />
          <stop offset="100%" stopColor="#DE6257" />
        </linearGradient>
        <linearGradient id="raksha-hand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F6DCC6" />
          <stop offset="100%" stopColor="#E7BE9F" />
        </linearGradient>
        <linearGradient id="raksha-mint" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#DCEFE2" />
          <stop offset="100%" stopColor="#BBDCC7" />
        </linearGradient>
        <filter id="raksha-soft" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="6" stdDeviation="7" floodColor="#8A8064" floodOpacity="0.14" />
        </filter>
        <filter id="raksha-soft-sm" x="-40%" y="-40%" width="180%" height="200%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#8A8064" floodOpacity="0.16" />
        </filter>
      </defs>

      <rect width="640" height="480" rx="26" fill="url(#raksha-canvas)" />
      <circle cx="332" cy="236" r="150" fill="#FFFFFF" opacity="0.35" />

      {/* orbit line behind the chips */}
      <path
        d="M120 330c-6-96 80-186 190-190s190 74 196 154c4 56-46 110-118 140"
        fill="none"
        stroke="#C9D8C6"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M140 372c40 34 102 52 162 46"
        fill="none"
        stroke="#D9E4D5"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* shield */}
      <g filter="url(#raksha-soft)">
        <path
          d="M330 80c40 24 80 32 112 38v118c0 74-52 120-112 148-60-28-112-74-112-148V118c32-6 72-14 112-38Z"
          fill="url(#raksha-shield-rim)"
          stroke="#DCE5D8"
          strokeWidth="9"
        />
        <path
          d="M330 100c34 20 68 27 96 32v106c0 64-45 104-96 128-51-24-96-64-96-128V132c28-5 62-12 96-32Z"
          fill="url(#raksha-shield-face)"
          stroke="#C9D9C3"
          strokeWidth="2.5"
        />
        <path
          d="M330 100c-34 20-68 27-96 32v106c0 64 45 104 96 128Z"
          fill="#FFFFFF"
          opacity="0.55"
        />
      </g>

      {/* hand holding the shield */}
      <g filter="url(#raksha-soft-sm)" transform="translate(6, 42) scale(0.94)">
        <path
          d="M268 300c10-16 30-24 52-26 26-2 48 6 62 22 5 6 2 13-6 14l-44 5c-7 1-7 11 1 13l46 8c11 2 10 17-1 19l-56 6c-34 4-62-10-70-30-4-11 2-21 16-31Z"
          fill="url(#raksha-hand)"
          stroke="#E2C4AB"
          strokeWidth="1.5"
        />
      </g>

      {/* coral cross with pulse line */}
      <g filter="url(#raksha-soft-sm)">
        <rect x="292" y="140" width="76" height="152" rx="20" fill="url(#raksha-cross)" />
        <rect x="256" y="176" width="148" height="76" rx="20" fill="url(#raksha-cross)" />
        <path
          d="M262 214h34l12-20 15 40 14-28 10 14h36"
          fill="none"
          stroke="#FFF6F4"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* SOS chip */}
      <g filter="url(#raksha-soft-sm)">
        <rect x="368" y="58" width="74" height="56" rx="16" fill="#FFFFFF" stroke="#F1DED8" />
        <text x="405" y="86" textAnchor="middle" fontSize="19" fontWeight="700" fill="#DE6257" fontFamily="ui-sans-serif, system-ui">SOS</text>
        <path d="M385 95h40" stroke="#F0C9C2" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* first-aid kit chip */}
      <g filter="url(#raksha-soft-sm)">
        <rect x="470" y="84" width="64" height="62" rx="16" fill="#FFFFFF" stroke="#E6EADF" />
        <rect x="492" y="102" width="20" height="24" rx="5" fill="#EFE9DA" stroke="#D8CFB9" />
        <rect x="489" y="110" width="26" height="7" rx="2" fill="#E07369" />
        <rect x="499" y="101" width="7" height="26" rx="2" fill="#E07369" />
      </g>

      {/* location pin chip */}
      <g filter="url(#raksha-soft-sm)">
        <rect x="448" y="162" width="54" height="54" rx="16" fill="#FFFFFF" stroke="#E6EADF" />
        <path d="M475 176c8 0 14 6 14 14 0 10-14 20-14 20s-14-10-14-20c0-8 6-14 14-14Z" fill="#E8877A" />
        <circle cx="475" cy="190" r="4.5" fill="#FFFFFF" />
      </g>

      {/* AI chip */}
      <g filter="url(#raksha-soft-sm)">
        <rect x="498" y="230" width="60" height="54" rx="15" fill="#FFFFFF" stroke="#DCE6D8" />
        <text x="528" y="258" textAnchor="middle" fontSize="17" fontWeight="700" fill="#6B9B7A" fontFamily="ui-sans-serif, system-ui">AI</text>
        <g fill="#9CBCA6">
          <circle cx="512" cy="266" r="2.6" />
          <circle cx="528" cy="266" r="2.6" />
          <circle cx="544" cy="266" r="2.6" />
        </g>
      </g>

      {/* small sage shield chip */}
      <g filter="url(#raksha-soft-sm)">
        <path d="M520 312c12 7 24 10 32 12v22c0 18-14 30-32 38-18-8-32-20-32-38v-22c8-2 20-5 32-12Z" fill="url(#raksha-mint)" stroke="#C4DCCB" />
        <path d="M520 326c8 5 16 7 21 8v16c0 12-9 20-21 26-12-6-21-14-21-26v-16c5-1 13-3 21-8Z" fill="#FFFFFF" opacity="0.45" />
      </g>

      {/* readiness check tile */}
      <g filter="url(#raksha-soft-sm)">
        <rect x="128" y="266" width="56" height="56" rx="16" fill="#FFFFFF" stroke="#E6EADF" />
        <circle cx="156" cy="294" r="16" fill="#D6E9DC" />
        <path d="M148 294l6 6 11-12" fill="none" stroke="#578264" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* mint check dot */}
      <g filter="url(#raksha-soft-sm)">
        <circle cx="404" cy="386" r="26" fill="url(#raksha-mint)" stroke="#C4DCCB" />
        <path d="M393 386l8 8 13-15" fill="none" stroke="#5E8A6B" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* sparkle */}
      <g fill="#FFFFFF" opacity="0.9">
        <path d="M590 388l4 10 10 4-10 4-4 10-4-10-10-4 10-4Z" />
        <path d="M566 262l3 7 7 3-7 3-3 7-3-7-7-3 7-3Z" opacity="0.7" />
      </g>
    </svg>
  );
}
