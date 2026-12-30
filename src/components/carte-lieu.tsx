import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Icone } from '@/components/icone';
import { Pile, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { THEMES } from '@/constants/themes';
import { affluence } from '@/donnees/calculs';
import { prenom, useMagasin } from '@/donnees/magasin';
import type { Lieu } from '@/donnees/types';

/** Un lieu et le monde attendu. Plus c'est plein, plus la carte est vive. */
export function CarteLieu({ lieu, monde, largeur }: { lieu: Lieu; monde: string[]; largeur?: number }) {
  const { etat } = useMagasin();
  const plein = monde.length >= 8;
  const couleur = plein ? couleurs.blanc : couleurs.encre;
  return (
    <Appui
      accessibilityRole="button"
      onPress={() => router.push({ pathname: '/lieu/[id]', params: { id: lieu.lieu.id } })}
      style={[styles.carte, { width: largeur, backgroundColor: plein ? couleurs.violet : couleurs.lilas }]}>
      <View style={styles.ligne}>
        <Icone nom={THEMES[lieu.lieu.theme].icone} taille={26} couleur={plein ? couleurs.blanc : couleurs.violet} />
        <Texte v="fort" couleur={couleur} numberOfLines={1} style={{ flex: 1 }}>
          {lieu.lieu.nom}
        </Texte>
      </View>
      <Texte v="section" couleur={couleur}>
        {affluence(monde.length)}
      </Texte>
      <View style={styles.ligne}>
        <Pile noms={monde.map((p) => (p === 'moi' ? (etat.moi?.prenom ?? '') : prenom(etat, p)))} />
        <Texte v="petit" couleur={couleur}>
          {monde.length} personne{monde.length > 1 ? 's' : ''}
        </Texte>
      </View>
    </Appui>
  );
}

const styles = StyleSheet.create({
  carte: { gap: 12, padding: 18, borderRadius: 28 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 10 },
});
