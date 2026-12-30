import { useState } from 'react';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Appui } from '@/components/appui';
import { Icone } from '@/components/icone';
import { couleurs } from '@/constants/theme';
import { useMagasin } from '@/donnees/magasin';

/** Ajoute aux favoris ou en retire, d'un seul geste. */
export function Coeur({ id, surPhoto = false }: { id: string; surPhoto?: boolean }) {
  const { etat, basculerFavori } = useMagasin();
  // Le rebond répond au doigt : il ne se joue pas quand la carte apparaît.
  const [touche, setTouche] = useState(false);
  const favori = etat.favoris.includes(id);
  return (
    <Appui
      accessibilityRole="button"
      accessibilityLabel={favori ? 'Retirer des favoris' : 'Ajouter aux favoris'}
      hitSlop={8}
      onPress={() => {
        setTouche(true);
        basculerFavori(id);
      }}
      style={{
        width: surPhoto ? 40 : 36,
        height: surPhoto ? 40 : 36,
        borderRadius: 20,
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: surPhoto ? couleurs.blanc : undefined,
      }}>
      <Animated.View key={String(favori)} entering={touche ? ZoomIn.springify().damping(11) : undefined}>
        <Icone nom="coeur" taille={surPhoto ? 22 : 24} couleur={favori ? couleurs.violet : couleurs.encre} plein={favori} />
      </Animated.View>
    </Appui>
  );
}
