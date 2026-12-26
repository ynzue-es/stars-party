import { Redirect, useLocalSearchParams } from 'expo-router';

import { Ecran } from '@/components/ecran';
import { TYPES } from '@/constants/evenements';

export default function Nouveau() {
  const { type } = useLocalSearchParams<{ type: string }>();

  // L'adresse peut venir d'un lien externe : on n'accepte que les deux types connus.
  if (type !== 'soiree' && type !== 'repas') return <Redirect href="/creer" />;

  return <Ecran titre={TYPES[type].titre} phrase="Le formulaire arrivera ici." retour="/creer" />;
}
