const PETALS = ["#ff2e93", "#ff8a00", "#ffe600", "#3cff8a", "#21d4fd", "#7a3cff", "#ff5ec4", "#ff3b30", "#00e0c6", "#b98cff", "#ffd23f", "#4d7cff"];

/** Superflat smiling flower: rainbow petals around a grinning face. */
export function Flower({ size = 80, className = "", offset = 0 }: { size?: number; className?: string; offset?: number }) {
  return (
    <svg viewBox="-50 -50 100 100" width={size} height={size} className={className} aria-hidden>
      {PETALS.map((c, i) => {
        const a = (i / PETALS.length) * Math.PI * 2;
        return (
          <ellipse
            key={i}
            cx={Math.cos(a) * 30}
            cy={Math.sin(a) * 30}
            rx={14}
            ry={14}
            fill={PETALS[(i + offset) % PETALS.length]}
            stroke="#111"
            strokeWidth={2.5}
          />
        );
      })}
      <circle r={24} fill="#ffe600" stroke="#111" strokeWidth={2.5} />
      <ellipse cx={-8} cy={-6} rx={3} ry={5} fill="#111" />
      <ellipse cx={8} cy={-6} rx={3} ry={5} fill="#111" />
      <path d="M-14 4 Q0 24 14 4 Z" fill="#d6004f" stroke="#111" strokeWidth={2.5} strokeLinejoin="round" />
      <path d="M-7 12 Q0 18 7 12" fill="#ff8fb8" />
      <ellipse cx={-15} cy={4} rx={4} ry={2.5} fill="#ff6fa8" opacity={0.7} />
      <ellipse cx={15} cy={4} rx={4} ry={2.5} fill="#ff6fa8" opacity={0.7} />
    </svg>
  );
}
