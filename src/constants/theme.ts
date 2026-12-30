/**
 * La direction artistique de Stars Party, en un seul endroit.
 * Toute couleur, police ou arrondi utilisé dans l'app vient d'ici.
 */
export const couleurs = {
  /** Action principale, logo, onglet actif. Le texte posé dessus est toujours blanc. */
  violet: '#8F1FFF',
  /** Étoile posée sur un fond violet. */
  violetFonce: '#7A10E3',
  /** Les repas, les notes et les touches de couleur des dessins, rien d'autre. Le texte posé dessus est toujours encre : le blanc y est illisible. */
  jaune: '#FFC52E',
  /** Étoile posée sur un fond jaune. */
  jauneFonce: '#FFB300',
  /** Fond doux pour les repas. */
  jauneClair: '#FFF1CC',
  /** Texte et bouton secondaire. */
  encre: '#1C1C1E',
  /** Accents, reflets des dessins. */
  mauve: '#CFA8FF',
  /** Fond des illustrations. */
  lilas: '#EEE2FF',
  /** Champs de saisie et cartes. */
  brume: '#F5F2F9',
  /** Filets entre deux lignes. */
  trait: '#EEE8F5',
  /** Étoile non remplie. */
  eteint: '#DDD2EC',
  /** Texte secondaire. */
  gris: '#625D6B',
  blanc: '#FFFFFF',
} as const;

/** Une soirée est violette, un repas est jaune : on le sait avant de lire. */
export const teintes = {
  soiree: { fond: couleurs.violet, texte: couleurs.blanc, etoile: couleurs.violetFonce, clair: couleurs.lilas },
  repas: { fond: couleurs.jaune, texte: couleurs.encre, etoile: couleurs.jauneFonce, clair: couleurs.jauneClair },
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
