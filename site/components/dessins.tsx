/** Les dessins maison, les mêmes que dans l'app (src/components/dessins.tsx, écrit pour React Native). */
const ETOILE = "M50 3L61 39L97 50L61 61L50 97L39 61L3 50L39 39Z";

type Props = { className?: string };

function Branche({ x = 0, y = 0, k = 1, couleur }: { x?: number; y?: number; k?: number; couleur: string }) {
  return (
    <path
      d={ETOILE}
      transform={`translate(${x} ${y}) scale(${k})`}
      fill={couleur}
      stroke={couleur}
      strokeWidth={5}
      strokeLinejoin="round"
    />
  );
}

export function Etoile({ className }: Props) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <Branche couleur="currentColor" />
    </svg>
  );
}

export function Logo({ className, petite = "var(--color-encre)" }: Props & { petite?: string }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden className={className}>
      <Branche y={16} k={0.84} couleur="currentColor" />
      <Branche x={62} k={0.38} couleur={petite} />
    </svg>
  );
}
