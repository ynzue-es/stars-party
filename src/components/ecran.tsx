import { router, type Href } from 'expo-router';
import type { ReactNode } from 'react';
import { Platform, Pressable, ScrollView, StyleSheet, Text } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Icone } from '@/components/icone';
import { couleurs, marge, polices } from '@/constants/theme';

type EcranProps = {
  titre: string;
  phrase?: string;
  /** Affiche la flèche de retour. L'adresse sert de repli quand on arrive directement par un lien. */
  retour?: Href;
  children?: ReactNode;
};

/** Base commune des écrans : fond blanc, grand titre, une phrase, puis le contenu. */
export function Ecran({ titre, phrase, retour, children }: EcranProps) {
  const insets = useSafeAreaInsets();
  // Sur iOS, la ScrollView ajoute elle-même les marges de l'encoche et de la barre d'onglets.
  const haut = Platform.OS === 'ios' ? 0 : insets.top;

  return (
    <ScrollView
      contentInsetAdjustmentBehavior="automatic"
      style={styles.fond}
      contentContainerStyle={[styles.contenu, { paddingTop: haut + 16 }]}>
      {retour ? (
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Retour"
          hitSlop={12}
          onPress={() => (router.canGoBack() ? router.back() : router.replace(retour))}
          style={styles.retour}>
          <Icone nom="retour" couleur={couleurs.encre} />
        </Pressable>
      ) : null}
      <Text accessibilityRole="header" style={styles.titre}>
        {titre}
      </Text>
      {phrase ? <Text style={styles.phrase}>{phrase}</Text> : null}
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  fond: { flex: 1, backgroundColor: couleurs.blanc },
  contenu: { paddingHorizontal: marge, paddingBottom: 32 },
  retour: { alignSelf: 'flex-start', marginLeft: -8, marginBottom: 14 },
  titre: { fontFamily: polices.titre, fontSize: 38, lineHeight: 42, color: couleurs.encre },
  phrase: { fontFamily: polices.texte, fontSize: 18, lineHeight: 25, color: couleurs.gris, marginTop: 8 },
});
