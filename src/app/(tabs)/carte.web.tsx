import { Ecran } from '@/components/ecran';

/** Apple Plans n'existe pas dans le navigateur : cet aperçu sert seulement à relire les autres écrans. */
export default function Carte() {
  return <Ecran titre="La carte" phrase="Elle s’affiche sur le téléphone." />;
}
