interface Vision2030LogoProps {
  className?: string;
  label?: string;
}

type DotPoint = readonly [x: number, y: number, r: number, tone: 'primary' | 'mid' | 'gold'];

// Iconic dot-constellation numerals arranged LTR on a clean 220px canvas.
const DIGIT_TWO: readonly DotPoint[] = [
  // Top arc
  [20, 44, 2.7, 'mid'],
  [26, 39, 3.0, 'primary'],
  [33, 37.5, 3.3, 'primary'],
  [40, 39, 3.1, 'primary'],
  [45.5, 43.5, 2.8, 'gold'],
  // Right descending curve
  [47, 50, 3.2, 'primary'],
  [44.5, 56, 3.0, 'primary'],
  [39.5, 61, 2.8, 'mid'],
  [33.5, 65.5, 3.2, 'primary'],
  [27.5, 70, 2.9, 'primary'],
  [22, 74.5, 2.6, 'mid'],
  // Base horizontal bar
  [20, 80, 3.1, 'primary'],
  [26.5, 80, 3.0, 'primary'],
  [33, 80, 2.9, 'mid'],
  [39.5, 80, 3.1, 'primary'],
  [46, 80, 2.8, 'gold'],
  // Subtle secondary accent dots for depth
  [33, 43, 1.5, 'mid'],
  [41.5, 48, 1.6, 'gold'],
  [38.5, 74, 1.5, 'mid'],
  [28, 63, 1.4, 'mid'],
];

const DIGIT_ZERO_FIRST: readonly DotPoint[] = [
  // Top
  [79, 37.5, 3.1, 'primary'],
  [86, 38.5, 2.9, 'mid'],
  // Right side
  [92, 43, 3.2, 'primary'],
  [95.5, 49.5, 2.9, 'gold'],
  [97, 57, 3.3, 'primary'],
  [96, 65, 3.0, 'primary'],
  [93, 72.5, 2.8, 'mid'],
  // Bottom
  [87.5, 78, 3.1, 'primary'],
  [80.5, 80, 3.2, 'primary'],
  [73.5, 78, 2.8, 'mid'],
  // Left side
  [68, 72.5, 3.1, 'primary'],
  [65, 65, 2.9, 'gold'],
  [64, 57, 3.3, 'primary'],
  [65.5, 49.5, 3.0, 'primary'],
  [69.5, 43, 2.8, 'mid'],
  [73, 39, 2.7, 'mid'],
  // Inner subtle ring dots
  [80, 44, 1.4, 'mid'],
  [89, 54, 1.5, 'mid'],
  [88, 68, 1.4, 'gold'],
  [72, 67, 1.4, 'mid'],
  [71, 53, 1.5, 'mid'],
];

const DIGIT_THREE: readonly DotPoint[] = [
  // Top arc
  [117, 42, 2.7, 'mid'],
  [123.5, 38, 3.1, 'primary'],
  [131, 37.5, 3.2, 'primary'],
  [138, 40, 2.9, 'gold'],
  [142.5, 45.5, 3.1, 'primary'],
  // Upper-mid pinch
  [141, 52, 2.9, 'primary'],
  [135.5, 56.5, 3.0, 'mid'],
  [129, 58, 3.1, 'primary'],
  // Lower arc
  [136, 60.5, 2.9, 'primary'],
  [142, 65, 3.2, 'primary'],
  [143.5, 71.5, 3.0, 'gold'],
  [139.5, 77, 3.1, 'primary'],
  [132.5, 80, 3.2, 'primary'],
  [125, 79.5, 2.9, 'primary'],
  [118.5, 76, 2.7, 'mid'],
  // Inner echo dots
  [127, 44, 1.4, 'mid'],
  [135, 47.5, 1.5, 'mid'],
  [136.5, 70, 1.5, 'gold'],
  [127.5, 73.5, 1.4, 'mid'],
];

const DIGIT_ZERO_SECOND: readonly DotPoint[] = [
  // Top
  [174, 37.5, 3.1, 'primary'],
  [181, 38.5, 2.9, 'mid'],
  // Right side
  [187, 43, 3.2, 'primary'],
  [190.5, 49.5, 2.9, 'primary'],
  [192, 57, 3.3, 'gold'],
  [191, 65, 3.0, 'primary'],
  [188, 72.5, 2.8, 'mid'],
  // Bottom
  [182.5, 78, 3.1, 'primary'],
  [175.5, 80, 3.2, 'primary'],
  [168.5, 78, 2.8, 'mid'],
  // Left side
  [163, 72.5, 3.1, 'primary'],
  [160, 65, 2.9, 'mid'],
  [159, 57, 3.3, 'primary'],
  [160.5, 49.5, 3.0, 'gold'],
  [164.5, 43, 2.8, 'mid'],
  [168, 39, 2.7, 'mid'],
  // Inner subtle ring dots
  [175, 44, 1.4, 'mid'],
  [184, 54, 1.5, 'gold'],
  [183, 68, 1.4, 'mid'],
  [167, 67, 1.4, 'mid'],
  [166, 53, 1.5, 'mid'],
];

const ALL_DOTS: readonly DotPoint[] = [
  ...DIGIT_TWO,
  ...DIGIT_ZERO_FIRST,
  ...DIGIT_THREE,
  ...DIGIT_ZERO_SECOND,
];

/**
 * Saudi Vision 2030 emblem rendered as a crisp, theme-aware vector mark.
 * Uses transparent background and adapts seamlessly to light and dark modes.
 */
export function Vision2030Logo({
  className = 'h-16 w-auto',
  label = 'رؤية المملكة العربية السعودية 2030 — Saudi Vision 2030',
}: Vision2030LogoProps) {
  return (
    <svg
      direction="ltr"
      viewBox="0 0 212 118"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      className={className}
    >
      {/* Top bilingual title row: VISION / رؤية */}
      <text
        x="58"
        y="25"
        textAnchor="middle"
        fontFamily="Nunito, system-ui, sans-serif"
        fontSize="16"
        fontWeight="800"
        letterSpacing="0.2em"
        className="fill-[#00592C] dark:fill-[#EDF4F0]"
      >
        VISION
      </text>
      <text
        x="159"
        y="26"
        textAnchor="middle"
        direction="rtl"
        unicodeBidi="plaintext"
        fontFamily="Cairo, system-ui, sans-serif"
        fontSize="22"
        fontWeight="800"
        className="fill-[#00592C] dark:fill-[#EDF4F0]"
      >
        رؤية
      </text>

      {/* Subtle gold dot separator between VISION and رؤية */}
      <circle cx="109" cy="19.5" r="2" className="fill-[#A98233] dark:fill-[#DFBE72]" />

      {/* Dotted constellation numerals: 2030 */}
      <g>
        {ALL_DOTS.map(([cx, cy, r, tone], idx) => {
          const fillClass =
            tone === 'gold'
              ? 'fill-[#A98233] dark:fill-[#DFBE72]'
              : tone === 'mid'
                ? 'fill-[#006C35]/70 dark:fill-[#66D19A]/75'
                : 'fill-[#00592C] dark:fill-[#EDF4F0]';
          return <circle key={idx} cx={cx} cy={cy} r={r} className={fillClass} />;
        })}
      </g>

      {/* Clean hairline separator */}
      <line
        x1="18"
        y1="91"
        x2="194"
        y2="91"
        strokeWidth="0.9"
        className="stroke-[#006C35]/30 dark:stroke-[#DFBE72]/35"
      />

      {/* Bottom official bilingual caption */}
      <text
        x="106"
        y="103"
        textAnchor="middle"
        direction="rtl"
        unicodeBidi="plaintext"
        fontFamily="Cairo, system-ui, sans-serif"
        fontSize="10"
        fontWeight="700"
        className="fill-[#1D3B2B] dark:fill-[#D7E6DD]"
      >
        المملكة العربية السعودية
      </text>
      <text
        x="106"
        y="114"
        textAnchor="middle"
        fontFamily="Nunito, system-ui, sans-serif"
        fontSize="7.2"
        fontWeight="700"
        letterSpacing="0.14em"
        className="fill-[#43574C] dark:fill-[#9EB8AA]"
      >
        KINGDOM OF SAUDI ARABIA
      </text>
    </svg>
  );
}
