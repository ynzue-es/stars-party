/**
 * La direction artistique de Stars Party, en un seul endroit.
 * Toute couleur, police ou arrondi utilisé dans l'app vient d'ici.
 */
export const couleurs = {
  /** Action principale, logo, onglet actif. Le texte posé dessus est toujours blanc. */
  violet: '#8F1FFF',
  /** Texte et bouton secondaire. */
  encre: '#1C1C1E',
  /** Accents, reflets des dessins. */
  mauve: '#CFA8FF',
  /** Fond des illustrations. */
  lilas: '#EEE2FF',
  /** Champs de saisie et cartes. */
  brume: '#F5F2F9',
  /** Texte secondaire. */
  gris: '#625D6B',
  blanc: '#FFFFFF',
} as const;

/** Noms donnés à `useFonts` dans `src/app/_layout.tsx`. */
export const polices = {
  texte: 'Urbanist_500Medium',
  fort: 'Urbanist_700Bold',
  titre: 'Urbanist_800ExtraBold',
} as const;

export const arrondis = { carte: 28, bouton: 28 } as const;

/** Marge latérale commune à tous les écrans. */
export const marge = 20;
