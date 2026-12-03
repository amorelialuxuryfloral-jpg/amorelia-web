/**
 * Christmas touches for the home-page ticker band (approved by Diego,
 * 03-dic-2026, "opción B"): a red bow with a gold center between phrases and
 * soft falling snow inside the band.
 *
 * Server components only: no JS, no hydration. The season is decided when the
 * page renders on the server (the home page revalidates every 5 minutes), so
 * the bows and snow switch on and off by themselves, with no new deploy.
 */
import { getMiamiTime } from "@/lib/miamiTime";

/** Dec 1 – Jan 6 (Miami time): bows and snow. Outside it: the usual stars. */
export function isChristmasSeason(): boolean {
  const { month, date } = getMiamiTime();
  return month === 12 || (month === 1 && date <= 6);
}

export const ChristmasBow = () => (
  <svg
    viewBox="0 0 30 22"
    className="w-[48px] h-[35px] md:w-[62px] md:h-[45px] shrink-0"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M15 9 C10 1,2 1,2 6 C2 11,10 11,15 9Z" fill="#c8102e" />
    <path d="M15 9 C20 1,28 1,28 6 C28 11,20 11,15 9Z" fill="#c8102e" />
    <path d="M15 9 C9 4,5 5,5 6.5 C5 8,9 9,15 9Z" fill="#8e0b20" opacity=".55" />
    <path d="M15 9 C21 4,25 5,25 6.5 C25 8,21 9,15 9Z" fill="#8e0b20" opacity=".55" />
    <path d="M14 10 L9 21 L12 20 L13.5 22 L15 11Z" fill="#a50d26" />
    <path d="M16 10 L21 21 L18 20 L16.5 22 L15 11Z" fill="#a50d26" />
    <rect x="12.3" y="6.3" width="5.4" height="5.4" rx="1.6" fill="#c9a24a" />
  </svg>
);

/**
 * Deterministic flakes (same on every render): soft round dots of different
 * sizes; small ones are blurred so they read as farther away. Each flake falls
 * (outer span) and sways side to side (inner span), both with transforms only.
 */
const FLAKES = (() => {
  let seed = 11;
  const rnd = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return Array.from({ length: 48 }, () => {
    const depth = rnd();
    return {
      left: +(rnd() * 100).toFixed(1),
      size: +(2 + depth * 5).toFixed(1),
      blur: depth < 0.3 ? 1.2 : depth < 0.7 ? 0.4 : 0,
      opacity: +(0.55 + depth * 0.45).toFixed(2),
      fall: +(7 + (1 - depth) * 9).toFixed(1),
      delay: +(-rnd() * 16).toFixed(1),
      sway: Math.round(4 + rnd() * 14),
      swayDur: +(2.5 + rnd() * 3).toFixed(1),
    };
  });
})();

export const SnowLayer = () => (
  <div className="amorelia-snow" aria-hidden="true">
    {FLAKES.map((f, i) => (
      <span
        key={i}
        className="amorelia-snow-fall"
        style={{ left: `${f.left}%`, animationDuration: `${f.fall}s`, animationDelay: `${f.delay}s` }}
      >
        <span
          className="amorelia-snow-flake"
          style={
            {
              width: `${f.size}px`,
              height: `${f.size}px`,
              opacity: f.opacity,
              filter: f.blur ? `blur(${f.blur}px)` : undefined,
              animationDuration: `${f.swayDur}s`,
              animationDelay: `${f.delay}s`,
              "--sway": `${f.sway}px`,
            } as React.CSSProperties
          }
        />
      </span>
    ))}
  </div>
);
