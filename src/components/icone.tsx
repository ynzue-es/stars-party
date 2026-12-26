import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/** Tracés des icônes, sur une grille de 24. Celles des onglets viennent du système. */
const TRACES = {
  retour: 'M14.5 5L8 12l6.5 7',
} as const;

export type NomIcone = keyof typeof TRACES;

export function Icone({ nom, taille = 28, couleur }: { nom: NomIcone; taille?: number; couleur: ColorValue }) {
  return (
    <Svg width={taille} height={taille} viewBox="0 0 24 24">
      <Path
        d={TRACES[nom]}
        fill="none"
        stroke={couleur}
        strokeWidth={1.8}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
}
