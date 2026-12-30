import type { ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Tirage } from '@/components/tirage';
import { Pied, Texte } from '@/components/ui';
import { couleurs, marge } from '@/constants/theme';

type EcranProps = {
  titre?: string;
  phrase?: string;
  /** Contenu bord à bord, sous la barre d'état : photo ou illustration. */
  image?: ReactNode;
  /** Permet de tirer vers le bas pour mettre à jour. */
  tirage?: boolean;
  /** Action fixe en bas. */
  pied?: ReactNode;
  children?: ReactNode;
};

/** Base commune des écrans : fond blanc, grand titre, une phrase, puis le contenu. */
export function Ecran({ titre, phrase, image, tirage, pied, children }: EcranProps) {
  const insets = useSafeAreaInsets();
  // Sur iOS, la ScrollView ajoute elle-même les marges de l'encoche, de l'en-tête et de la barre d'onglets.
  const haut = image || Platform.OS === 'ios' ? 0 : insets.top;

  return (
    <View style={styles.fond}>
      <ScrollView
        refreshControl={tirage ? <Tirage /> : undefined}
        contentInsetAdjustmentBehavior={image ? 'never' : 'automatic'}
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="interactive"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 32 }}>
        {image}
        <View style={{ paddingHorizontal: marge, paddingTop: haut + (image ? 24 : 12) }}>
          {titre ? <Texte v="titre">{titre}</Texte> : null}
          {phrase ? (
            <Texte couleur={couleurs.gris} style={{ marginTop: 8 }}>
              {phrase}
            </Texte>
          ) : null}
          {children}
        </View>
      </ScrollView>
      {pied ? <Pied>{pied}</Pied> : null}
    </View>
  );
}

const styles = StyleSheet.create({ fond: { flex: 1, backgroundColor: couleurs.blanc } });
