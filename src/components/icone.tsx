import type { ColorValue } from 'react-native';
import Svg, { Path } from 'react-native-svg';

/** Tracés des icônes, sur une grille de 24. */
const TRACES = {
  explorer: 'M17 10.5a6.5 6.5 0 1 1-13 0a6.5 6.5 0 0 1 13 0zM15.5 15.5L21 21',
  carte: 'M12 21.5S5 15 5 9.5a7 7 0 0 1 14 0c0 5.5-7 12-7 12zM14.5 9.5a2.5 2.5 0 1 1-5 0a2.5 2.5 0 0 1 5 0z',
  creer: 'M12 5v14M5 12h14',
  messages: 'M4 4.5h16v12h-9l-5 4v-4H4z',
  profil: 'M16 8a4 4 0 1 1-8 0a4 4 0 0 1 8 0zM4.5 21c0-6 15-6 15 0',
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
