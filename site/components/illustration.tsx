import Image from "next/image";

/**
 * Les personnages (public/illustrations), qui bougent tout seuls : l'animation est dans le SVG et respecte
 * « réduire les animations ». Les versions `-jaune` se posent sur un fond violet, les autres sur du jaune ou du clair.
 */
const TAILLES = {
  "danse-jaune": [758, 477],
  barbecue: [688, 450],
  "fiesta-jaune": [664, 403],
  maison: [672, 456],
  table: [468, 330],
  groupes: [420, 443],
  "groupes-jaune": [420, 443],
  joie: [439, 425],
  "gateau-jaune": [427, 425],
  "verre-jaune": [427, 483],
} as const;

export type NomIllustration = keyof typeof TAILLES;

export function Illustration({ nom, alt = "", priority, className }: { nom: NomIllustration; alt?: string; priority?: boolean; className?: string }) {
  const [width, height] = TAILLES[nom];
  return <Image src={`/illustrations/${nom}.svg`} alt={alt} width={width} height={height} priority={priority} className={className} />;
}
