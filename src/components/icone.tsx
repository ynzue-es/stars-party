import { SvgXml } from 'react-native-svg';

import { TRACES, type NomIcone } from '@/constants/icones';
import { couleurs } from '@/constants/theme';

export type { NomIcone };

export function Icone({
  nom,
  taille = 24,
  couleur = couleurs.encre,
  plein = false,
}: {
  nom: NomIcone;
  taille?: number;
  couleur?: string;
  /** Remplit la forme, pour un état activé. */
  plein?: boolean;
}) {
  return (
    <SvgXml
      width={taille}
      height={taille}
      xml={`<svg viewBox="0 0 24 24" fill="${plein ? couleur : 'none'}" stroke="${couleur}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${TRACES[nom]}</svg>`}
    />
  );
}
