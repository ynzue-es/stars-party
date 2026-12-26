import type { NomIcone } from '@/components/icone';
import type { NomPhoto } from '@/constants/images';
import type { Theme, TypeEvenement } from '@/donnees/types';

export const THEMES: Record<Theme, { nom: string; icone: NomIcone; photo: NomPhoto }> = {
  appart: { nom: 'Appart', icone: 'maison', photo: 'toast' },
  boite: { nom: 'Boîte', icone: 'boule', photo: 'club' },
  karaoke: { nom: 'Karaoké', icone: 'micro', photo: 'scene' },
  apero: { nom: 'Apéro', icone: 'apero', photo: 'bar' },
  pleinair: { nom: 'Plein air', icone: 'soleil', photo: 'terrasse' },
  concert: { nom: 'Concert', icone: 'enceinte', photo: 'concert' },
  table: { nom: 'Repas', icone: 'couverts', photo: 'diner' },
};

/** Un événement est une soirée ou un repas : c'est la première question posée à la création. */
export const TYPES: Record<TypeEvenement, { titre: string; phrase: string; themes: Theme[] }> = {
  soiree: {
    titre: 'Une soirée',
    phrase: 'On danse, on trinque',
    themes: ['appart', 'boite', 'karaoke', 'apero', 'pleinair', 'concert'],
  },
  repas: { titre: 'Un repas', phrase: 'On cuisine, on partage', themes: ['table'] },
};

export const VILLES = {
  Paris: { latitude: 48.8566, longitude: 2.3522 },
  Lyon: { latitude: 45.764, longitude: 4.8357 },
  Marseille: { latitude: 43.2965, longitude: 5.3698 },
  Bordeaux: { latitude: 44.8378, longitude: -0.5792 },
  Lille: { latitude: 50.6292, longitude: 3.0573 },
  Nantes: { latitude: 47.2184, longitude: -1.5536 },
  Toulouse: { latitude: 43.6047, longitude: 1.4442 },
  Nice: { latitude: 43.7102, longitude: 7.262 },
} as const;

export type Ville = keyof typeof VILLES;
