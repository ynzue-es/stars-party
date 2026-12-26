import { router } from 'expo-router';
import { Pressable, StyleSheet, View } from 'react-native';

import { Cloche, Coupe } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Texte } from '@/components/ui';
import { arrondis, couleurs, teintes } from '@/constants/theme';
import { TYPES } from '@/constants/themes';
import type { TypeEvenement } from '@/donnees/types';

export default function Creer() {
  return (
    <Ecran titre="Tu organises quoi ?">
      <View style={styles.choix}>
        <Choix type="soiree" />
        <Choix type="repas" />
      </View>
    </Ecran>
  );
}

function Choix({ type }: { type: TypeEvenement }) {
  const { titre, phrase } = TYPES[type];
  const soiree = type === 'soiree';
  const couleur = teintes[type].texte;

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/nouveau/[type]', params: { type } })}
      style={({ pressed }) => [styles.carte, { backgroundColor: teintes[type].fond, opacity: pressed ? 0.85 : 1 }]}>
      <View style={styles.dessin}>
        {soiree ? <Coupe taille={130} couleur={couleurs.blanc} /> : <Cloche taille={130} />}
      </View>
      <Texte v="titre" couleur={couleur}>
        {titre}
      </Texte>
      <Texte couleur={couleur}>{phrase}</Texte>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  choix: { gap: 14, marginTop: 22 },
  carte: { height: 240, borderRadius: arrondis.carte, padding: 24, justifyContent: 'flex-end', overflow: 'hidden' },
  dessin: { position: 'absolute', right: 18, top: 18 },
});
