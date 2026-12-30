/** Les dessins maison, les mêmes que dans l'app (src/components/dessins.tsx, écrit pour React Native). */
const ETOILE = "M50 2L59 41L98 50L59 59L50 98L41 59L2 50L41 41Z";

type Props = { className?: string };

function Branche({ x = 0, y = 0, k = 1, couleur }: { x?: number; y?: number; k?: number; couleur: string }) {
  return (
    <path
      d={ETOILE}
      transform={`translate(${x} ${y}) scale(${k})`}
      fill={couleur}    />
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
