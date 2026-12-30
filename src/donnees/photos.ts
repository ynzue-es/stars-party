import { Directory, File, Paths } from 'expo-file-system';
import { launchImageLibraryAsync } from 'expo-image-picker';

import { photos } from '@/constants/images';

import type { Photo, PhotoPerso } from './types';

/** On ne garde que le nom du fichier : le chemin du dossier change à chaque mise à jour de l'app sur iOS. */
const dossier = () => new Directory(Paths.document, 'photos');

export const source = (photo: Photo) =>
  typeof photo === 'string' ? photos[photo] : { uri: new File(dossier(), photo.fichier).uri };

export function effacerPhotos() {
  if (dossier().exists) dossier().delete();
}

/** Ouvre la photothèque et copie la photo choisie dans l'app. Rend `null` si on referme sans choisir. */
export async function choisirPhoto(aspect: [number, number]): Promise<PhotoPerso | null> {
  const choix = await launchImageLibraryAsync({ mediaTypes: ['images'], allowsEditing: true, aspect, quality: 0.6 });
  if (choix.canceled) return null;
  const original = new File(choix.assets[0].uri);
  const fichier = `${Date.now()}${original.extension || '.jpg'}`;
  dossier().create({ intermediates: true, idempotent: true });
  await original.copy(new File(dossier(), fichier));
  return { fichier };
}
