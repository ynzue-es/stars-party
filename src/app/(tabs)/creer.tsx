import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { Cloche, Coupe } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { TYPES, type TypeEvenement } from '@/constants/evenements';
import { arrondis, couleurs, polices } from '@/constants/theme';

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
  const texte = { color: soiree ? couleurs.blanc : couleurs.encre };

  return (
    <Link href={{ pathname: '/nouveau/[type]', params: { type } }} asChild>
      <Pressable
        accessibilityRole="button"
        style={StyleSheet.flatten([styles.carte, { backgroundColor: soiree ? couleurs.violet : couleurs.lilas }])}>
        <View style={styles.dessin}>
          {soiree ? <Coupe taille={130} couleur={couleurs.blanc} /> : <Cloche taille={130} />}
        </View>
        <Text style={[styles.titre, texte]}>{titre}</Text>
        <Text style={[styles.phrase, texte]}>{phrase}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  choix: { gap: 14, marginTop: 22 },
  carte: { height: 240, borderRadius: arrondis.carte, padding: 24, justifyContent: 'flex-end', overflow: 'hidden' },
  dessin: { position: 'absolute', right: 18, top: 18 },
  titre: { fontFamily: polices.titre, fontSize: 34, lineHeight: 38 },
  phrase: { fontFamily: polices.texte, fontSize: 18, marginTop: 4 },
});
