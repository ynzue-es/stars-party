import { useState } from 'react';
import { RefreshControl, type RefreshControlProps } from 'react-native';

import { couleurs } from '@/constants/theme';
import { useMagasin } from '@/donnees/magasin';

/** Tirer vers le bas pour mettre à jour. La ScrollView passe elle-même les autres propriétés. */
export function Tirage(props: Partial<RefreshControlProps>) {
  const { rafraichir } = useMagasin();
  const [enCours, setEnCours] = useState(false);
  return (
    <RefreshControl
      {...props}
      refreshing={enCours}
      tintColor={couleurs.violet}
      colors={[couleurs.violet]}
      onRefresh={async () => {
        setEnCours(true);
        await rafraichir();
        setEnCours(false);
      }}
    />
  );
}
