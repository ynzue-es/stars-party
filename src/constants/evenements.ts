/** Un événement est une soirée ou un repas : c'est la première question posée à la création. */
export const TYPES = {
  soiree: { titre: 'Une soirée', phrase: 'On danse, on trinque' },
  repas: { titre: 'Un repas', phrase: 'On cuisine, on partage' },
} as const;

export type TypeEvenement = keyof typeof TYPES;
