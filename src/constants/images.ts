/** Photos des événements (Unsplash). */
export const photos = {
  electro: require('@/assets/photos/electro.jpg'),
  toast: require('@/assets/photos/toast.jpg'),
  scene: require('@/assets/photos/scene.jpg'),
  tablee: require('@/assets/photos/tablee.jpg'),
  ballons: require('@/assets/photos/ballons.jpg'),
  club: require('@/assets/photos/club.jpg'),
  dj: require('@/assets/photos/dj.jpg'),
  bar: require('@/assets/photos/bar.jpg'),
  terrasse: require('@/assets/photos/terrasse.jpg'),
  confettis: require('@/assets/photos/confettis.jpg'),
  concert: require('@/assets/photos/concert.jpg'),
  diner: require('@/assets/photos/diner.jpg'),
  cuisine: require('@/assets/photos/cuisine.jpg'),
} as const;

export type NomPhoto = keyof typeof photos;

/** Illustrations Storyset recolorées. Leur licence gratuite impose le crédit affiché dans le profil. */
export const illustrations = {
  maison: require('@/assets/illustrations/maison.png'),
  joie: require('@/assets/illustrations/joie.png'),
  fiesta: require('@/assets/illustrations/fiesta.png'),
  groupes: require('@/assets/illustrations/groupes.png'),
  boite: require('@/assets/illustrations/boite.png'),
  pleinair: require('@/assets/illustrations/pleinair.png'),
  apero: require('@/assets/illustrations/apero.png'),
  anniversaire: require('@/assets/illustrations/anniversaire.png'),
  messages: require('@/assets/illustrations/messages.png'),
} as const;
