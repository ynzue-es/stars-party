import Svg, { G, Path, Rect } from 'react-native-svg';

import { couleurs } from '@/constants/theme';

/** L'étoile à quatre branches, dans un carré de 100. Tout le reste en découle. */
const ETOILE = 'M50 2L59 41L98 50L59 59L50 98L41 59L2 50L41 41Z';

function Branche({ x = 0, y = 0, k = 1, couleur }: { x?: number; y?: number; k?: number; couleur: string }) {
  return (
    <G transform={`translate(${x} ${y}) scale(${k})`}>
      <Path d={ETOILE} fill={couleur} />
    </G>
  );
}

export function Etoile({ taille, couleur = couleurs.violet }: { taille: number; couleur?: string }) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 100 100">
      <Branche couleur={couleur} />
    </Svg>
  );
}

/** L'étoile des notes : plus large et arrondie que celle du logo, pour que le remplissage se lise en petit. */
export function EtoileNote({ taille, couleur = couleurs.jaune }: { taille: number; couleur?: string }) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 100 100">
      <Path
        d="M50 3L61 39L97 50L61 61L50 97L39 61L3 50L39 39Z"
        fill={couleur}
        stroke={couleur}
        strokeWidth={5}
        strokeLinejoin="round"
      />
    </Svg>
  );
}

/** Le logo : une grande étoile et sa petite sœur. */
export function Logo({
  taille,
  grande = couleurs.violet,
  petite = couleurs.encre,
}: {
  taille: number;
  grande?: string;
  petite?: string;
}) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 100 100">
      <Branche y={16} k={0.84} couleur={grande} />
      <Branche x={62} k={0.38} couleur={petite} />
    </Svg>
  );
}

type DessinProps = { taille: number; couleur?: string };

/** La coupe, symbole des soirées. */
export function Coupe({ taille, couleur = couleurs.violet }: DessinProps) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 100 100">
      <Path
        d="M12 34H80C80 59 65 68.5 49.5 70V91H66V95H26V91H42.5V70C27 68.5 12 59 12 34Z"
        fill={couleur}
        stroke={couleur}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <Path d="M18 42H74C72 57 60 64 46 64.5C32 64 20 57 18 42Z" fill={couleurs.mauve} />
      <Path d="M18 42H46V64.5C32 64 20 57 18 42Z" fill={couleurs.lilas} />
      <Branche x={55} k={0.42} couleur={couleurs.encre} />
    </Svg>
  );
}

/** Le trophée, symbole du classement. */
export function Trophee({ taille, couleur = couleurs.violet }: DessinProps) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 100 100">
      <Path d="M26 44H11C11 58 18 65 31 66M74 44H89C89 58 82 65 69 66" fill="none" stroke={couleur} strokeWidth={6} />
      <Path
        d="M24 36H76C76 58 69 71 54 74V85H68V93H32V85H46V74C31 71 24 58 24 36Z"
        fill={couleur}
        stroke={couleur}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <Path d="M31 43H69C68 58 62 66 50 67C38 66 32 58 31 43Z" fill={couleurs.mauve} />
      <Path d="M31 43H50V67C38 66 32 58 31 43Z" fill={couleurs.lilas} />
      <Branche x={30} k={0.4} couleur={couleurs.encre} />
    </Svg>
  );
}

/** La cloche, symbole des repas. */
export function Cloche({ taille, couleur = couleurs.violet }: DessinProps) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 100 100">
      <Path
        d="M12 78C12 54 28 39 50 39S88 54 88 78Z"
        fill={couleur}
        stroke={couleur}
        strokeWidth={3}
        strokeLinejoin="round"
      />
      <Path d="M20 72C22 56 34 46 50 46S78 56 80 72Z" fill={couleurs.mauve} />
      <Path d="M20 72C22 56 34 46 50 46V72Z" fill={couleurs.lilas} />
      <Rect x={5} y={83} width={90} height={8} rx={2} fill={couleur} />
      <Branche x={29} k={0.42} couleur={couleurs.encre} />
    </Svg>
  );
}
