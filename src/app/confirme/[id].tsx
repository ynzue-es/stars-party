import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Cloche, Coupe, Etoile } from '@/components/dessins';
import { Bouton, Texte } from '@/components/ui';
import { couleurs, teintes } from '@/constants/theme';
import { heure, jour } from '@/donnees/calculs';
import { useMagasin, useMaintenant } from '@/donnees/magasin';

export default function Confirme() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const insets = useSafeAreaInsets();
  const e = etat.evenements.find((x) => x.id === id);
  const repas = e?.type === 'repas';
  const teinte = teintes[e?.type ?? 'soiree'];

  return (
    <View
      style={[
        styles.fond,
        { backgroundColor: teinte.fond, paddingTop: insets.top + 30, paddingBottom: Math.max(insets.bottom, 20) },
      ]}>
      <StatusBar style={repas ? 'dark' : 'light'} />
      <View style={styles.etoile}>
        <Etoile taille={480} couleur={teinte.etoile} />
      </View>
      <View style={styles.dessin}>
        {repas ? <Cloche taille={250} /> : <Coupe taille={250} couleur={couleurs.blanc} />}
      </View>
      <Texte v="titre" couleur={teinte.texte} style={{ fontSize: 42, lineHeight: 46 }}>
        {repas ? 'À table, ta place est gardée !' : 'Santé, tu es sur la liste !'}
      </Texte>
      {e ? (
        <Texte couleur={teinte.texte} style={{ fontSize: 19, lineHeight: 27, marginTop: 12 }}>
          {e.titre}, {jour(e.date, maintenant).toLowerCase()} à {heure(e.date)}.
          {e.apports?.some((a) => !a.par) ? ' Il reste des choses à ramener.' : ''}
        </Texte>
      ) : null}
      <View style={{ gap: 10, marginTop: 34 }}>
        <Bouton
          titre="Inviter mon groupe"
          genre={repas ? 'violet' : 'blanc'}
          onPress={() => router.replace({ pathname: '/inviter/[id]', params: { id } })}
        />
        <Bouton titre={repas ? 'Voir le repas' : 'Voir la soirée'} genre="encre" onPress={() => router.back()} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fond: { flex: 1, paddingHorizontal: 28, overflow: 'hidden' },
  etoile: { position: 'absolute', right: -200, top: -70 },
  dessin: { flex: 1, alignItems: 'center', justifyContent: 'center' },
});
