interface TuwaiqLogoProps {
  className?: string;
}

/**
 * Refined official emblem combining Saudi heritage (palm tree and crossed swords)
 * with subtle Tuwaiq escarpment ridge lines in Saudi green (#006C35) and gold (#C5A059).
 */
export function TuwaiqLogo({ className = 'h-9 w-9' }: TuwaiqLogoProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Emblem shield container */}
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="14"
        fill="#006C35"
        stroke="#C5A059"
        strokeOpacity="0.65"
        strokeWidth="1.75"
      />

      {/* Subtle geometric Tuwaiq cliff silhouette */}
      <path
        d="M11 47 L21 41.5 L28 43 L37 40 L45 43 L53 40.5 L53 49 L11 49 Z"
        fill="#004D26"
        opacity="0.7"
      />
      <path
        d="M13 49.5 H51"
        stroke="#DFBE72"
        strokeWidth="1.75"
        strokeLinecap="round"
      />

      {/* Palm tree */}
      <g stroke="#FFFFFF" strokeLinecap="round" strokeLinejoin="round">
        <path d="M32 37.5 V22.5" strokeWidth="2.8" />
        <path d="M32 23 C27 18.2 22 17.5 18 20.5" strokeWidth="2" />
        <path d="M32 23 C37 18.2 42 17.5 46 20.5" strokeWidth="2" />
        <path d="M32 21.5 C27.5 15.5 23.5 13.5 20.2 14.8" strokeWidth="1.8" />
        <path d="M32 21.5 C36.5 15.5 40.5 13.5 43.8 14.8" strokeWidth="1.8" />
        <path
          d="M32 21 C29.5 14.8 29.8 11.4 32 9.8 C34.2 11.4 34.5 14.8 32 21 Z"
          fill="#FFFFFF"
          strokeWidth="0.6"
        />
        <path d="M32 24.5 C26.8 23 23.2 24 20.5 27" strokeWidth="1.7" />
        <path d="M32 24.5 C37.2 23 40.8 24 43.5 27" strokeWidth="1.7" />
      </g>

      {/* Gold palm date accents */}
      <circle cx="30" cy="24.5" r="1.15" fill="#DFBE72" />
      <circle cx="34" cy="24.5" r="1.15" fill="#DFBE72" />

      {/* Two crossed ceremonial swords */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 40.5 C25.5 36.2 34.8 34.4 45 33.8" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M46 40.5 C38.5 36.2 29.2 34.4 19 33.8" stroke="#FFFFFF" strokeWidth="2" />
        {/* Gold hilts */}
        <path d="M17.2 38.6 L20.8 42.6" stroke="#DFBE72" strokeWidth="1.8" />
        <path d="M15.2 42 L18.4 40.2" stroke="#DFBE72" strokeWidth="1.6" />
        <path d="M46.8 38.6 L43.2 42.6" stroke="#DFBE72" strokeWidth="1.8" />
        <path d="M48.8 42 L45.6 40.2" stroke="#DFBE72" strokeWidth="1.6" />
      </g>
    </svg>
  );
}
