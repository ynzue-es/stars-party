import { SvgXml } from 'react-native-svg';

import { couleurs } from '@/constants/theme';

/** Les icônes de Stars Party, dessinées au trait sur une grille de 24. */
const TRACES = {
  couverts: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2 0-3.500 2.500-3.500 6s1.500 5 3.500 5"/>',
  panier: '<path d="M3.500 9.500h17L19 20H5zM8 9.500L12 4l4 5.500"/>',
  etoile: '<path d="M12 3l2.500 6.500L21 12l-6.500 2.500L12 21l-2.500-6.500L3 12l6.500-2.500z"/>',
  attention: '<path d="M12 4l9 16H3zM12 10v4.500M12 17v.500"/>',
  glacons:
    '<path d="M3.5 11.5L9 9l5.5 2.5V18L9 20.5 3.5 18zM3.5 11.5L9 14l5.5-2.5M9 14v6.5"/><path d="M12.5 8.2V6L17 4l4.5 2v5.5L17 13.6M12.5 6L17 8l4.5-2M17 8v5.6"/>',
  enceinte:
    '<rect x="6" y="2.5" width="12" height="19" rx="2"/><circle cx="12" cy="14.5" r="3.8"/><circle cx="12" cy="14.5" r="1"/><circle cx="12" cy="6.5" r="1.5"/>',
  softs:
    '<path d="M10 2.5h4M10.5 2.5v4.3C10.5 8.8 8 9.5 8 12.5V20a1.5 1.5 0 0 0 1.5 1.5h5A1.5 1.5 0 0 0 16 20v-7.5c0-3-2.5-3.7-2.5-5.7V2.5M8 13h8M8 17.5h8"/>',
  gobelets: '<path d="M5.5 7.5h13L17 21.5H7zM6 12h12M12.5 7.5L14.5 2h3"/>',
  pizzas:
    '<path d="M12 21.5L3.5 6.5C8.5 3 15.5 3 20.5 6.5zM5 9.2c4.3-2.7 9.7-2.7 14 0"/><circle cx="10" cy="11.5" r="1.2"/><circle cx="14" cy="12.5" r="1.2"/><circle cx="12" cy="16.5" r="1"/>',
  gateau:
    '<path d="M4 20.5V13a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v7.5zM2.5 20.5h19M4 15.5c2 2 3.3 2 5.3 0 2 2 3.4 2 5.4 0 2 2 3.3 2 5.3 0M12 11V7M12 5.2c1-1 .6-2 0-2.9-.6.9-1 1.9 0 2.9z"/>',
  ballons:
    '<path d="M9 14c-3 0-5.5-3-5.5-6.2S6 2.5 9 2.5s5.5 2.1 5.5 5.3S12 14 9 14zM8 15.5L9 14l1 1.5zM9 15.5c0 3 2 3 2 6M15.5 6.5c3 0 5 2 5 4.7s-2.2 5.3-4.7 5.3c-1 0-1.9-.4-2.6-1M15.8 16.5c0 2-1 3-1 5"/>',
  guirlande:
    '<path d="M2 5c5 6 15 6 20 0M5.5 8.2v2.3M12 9.5v2.3M18.5 8.2v2.3"/><path d="M5.5 10.5c1.8 1.6 1.8 4 0 5-1.8-1 -1.8-3.4 0-5zM12 11.8c1.8 1.6 1.8 4 0 5-1.8-1-1.8-3.4 0-5zM18.5 10.5c1.8 1.6 1.8 4 0 5-1.8-1-1.8-3.4 0-5z"/>',
  jeux: '<rect x="4" y="2.5" width="11" height="15.5" rx="1.8"/><path d="M15 6l4 1.2a1.7 1.7 0 0 1 1.2 2.1l-3 10.5a1.7 1.7 0 0 1-2.1 1.2L9 19.4M9.5 7.5l2.2 2.8-2.2 2.8-2.2-2.8z"/>',
  chaises: '<path d="M7 2.5h10l-.8 10H7.8zM6 12.5h12v3H6zM7.5 15.5L6.5 21.5M16.5 15.5l1 6"/>',
  loupe: '<circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5L21 21"/>',
  lieu: '<path d="M12 21.5S5 15 5 9.5a7 7 0 0 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9.5" r="2.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bulle: '<path d="M4 4.5h16v12h-9l-5 4v-4H4z"/>',
  profil: '<circle cx="12" cy="8" r="4"/><path d="M4.5 21c0-6 15-6 15 0"/>',
  coeur: '<path d="M12 20.5S3.5 15 3.5 8.8a4.3 4.3 0 0 1 8.5-1 4.3 4.3 0 0 1 8.5 1C20.5 15 12 20.5 12 20.5z"/>',
  groupe:
    '<circle cx="8.5" cy="8.5" r="3.3"/><circle cx="17" cy="9.5" r="2.5"/><path d="M2.5 20c0-6 12-6 12 0M16 14.5c3 0 5.5 1.5 5.5 4.5"/>',
  cadeau:
    '<path d="M4 11h16v10H4zM3 7.5h18V11H3zM12 7.5V21M12 7.5C8 7.5 7 6 7.5 4.5S11 3 12 7.5c1-4.5 4-4.5 4.5-3S16 7.5 12 7.5z"/>',
  cagnotte:
    '<path d="M4 9.5h16V19a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2zM8.5 9.5h7M10 13h4"/><circle cx="12" cy="4.5" r="2.5"/>',
  ticket: '<path d="M3 6.5h18v3.7a2 2 0 0 0 0 3.6v3.7H3v-3.7a2 2 0 0 0 0-3.6zM14.5 7v2M14.5 11v2M14.5 15v2"/>',
  cadenas: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/>',
  envoyer: '<path d="M21 3L3 10.5l7 3.5 3.5 7zM10 14L21 3"/>',
  micro: '<rect x="9" y="2.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5v4"/>',
  maison: '<path d="M3.5 11L12 3.5l8.5 7.5M6 9v11.5h12V9M10 20.5V14h4v6.5"/>',
  boule:
    '<path d="M12 2v3"/><circle cx="12" cy="13.5" r="8"/><path d="M4 13.5h16M5.5 9h13M5.5 18h13M12 5.5c-5 5-5 11 0 16M12 5.5c5 5 5 11 0 16"/>',
  soleil:
    '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.5 5.5l1.7 1.7M16.8 16.8l1.7 1.7M5.5 18.5l1.7-1.7M16.8 7.2l1.7-1.7"/>',
  date: '<rect x="3.5" y="5" width="17" height="16" rx="2"/><path d="M3.5 10h17M8 2.5V7M16 2.5V7"/>',
  ok: '<path d="M5 12.5l4.5 4.5L19 7"/>',
  apero: '<path d="M4 6h16c0 6-3.5 9-8 9s-8-3-8-9zM12 15v6M8 21.5h8M5 9.5h14"/>',
} as const;

export type NomIcone = keyof typeof TRACES;

export function Icone({
  nom,
  taille = 24,
  couleur = couleurs.encre,
}: {
  nom: NomIcone;
  taille?: number;
  couleur?: string;
}) {
  return (
    <SvgXml
      width={taille}
      height={taille}
      xml={`<svg viewBox="0 0 24 24" fill="none" stroke="${couleur}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${TRACES[nom]}</svg>`}
    />
  );
}
