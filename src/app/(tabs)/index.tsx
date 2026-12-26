import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { Etoile, Logo } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Icone, type NomIcone } from '@/components/icone';
import { Bouton, CarteEvenement, Champ, Texte } from '@/components/ui';
import { illustrations } from '@/constants/images';
import { couleurs, marge } from '@/constants/theme';
import { aNoter, filtrer, visibles, type Filtre } from '@/donnees/calculs';
import { useMagasin, useMaintenant } from '@/donnees/magasin';

const FILTRES: { cle: Filtre; nom: string; icone: NomIcone; image?: keyof typeof illustrations }[] = [
  { cle: 'pourtoi', nom: 'Pour toi', icone: 'etoile' },
  { cle: 'soiree', nom: 'Soirées', icone: 'ballons' },
  { cle: 'repas', nom: 'Repas', icone: 'couverts' },
  { cle: 'boite', nom: 'Boîtes', icone: 'boule', image: 'boite' },
  { cle: 'pleinair', nom: 'Plein air', icone: 'soleil', image: 'pleinair' },
  { cle: 'apero', nom: 'Apéros', icone: 'apero', image: 'apero' },
  { cle: 'karaoke', nom: 'Karaoké', icone: 'micro' },
  { cle: 'concert', nom: 'Concerts', icone: 'enceinte' },
];

export default function Explorer() {
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const [filtre, setFiltre] = useState<Filtre>('pourtoi');
  const [recherche, setRecherche] = useState('');

  const evenements = filtrer(visibles(etat, maintenant), filtre, recherche, etat.moi?.envies ?? []);
  const image = FILTRES.find((f) => f.cle === filtre)?.image;
  const [aDonner] = aNoter(etat, maintenant);
  const accueil = filtre === 'pourtoi' && !recherche;

  return (
    <Ecran>
      <View style={styles.entete}>
        <Texte v="titre">On sort où ?</Texte>
        <Logo taille={44} />
      </View>
      <View style={{ marginTop: 18 }}>
        <Champ
          icone="loupe"
          placeholder={`Une soirée, un quartier de ${etat.moi?.ville}`}
          value={recherche}
          onChangeText={setRecherche}
          returnKeyType="search"
          clearButtonMode="while-editing"
        />
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        style={styles.filtres}
        contentContainerStyle={styles.filtresContenu}>
        {FILTRES.map(({ cle, nom, icone }) => (
          <Pressable
            key={cle}
            accessibilityRole="button"
            accessibilityState={{ selected: cle === filtre }}
            onPress={() => setFiltre(cle)}
            style={[styles.filtre, cle === filtre && { borderBottomColor: couleurs.violet }]}>
            <Icone nom={icone} taille={28} couleur={cle === filtre ? couleurs.violet : couleurs.gris} />
            <Texte v="fort" couleur={cle === filtre ? couleurs.violet : couleurs.gris} style={{ fontSize: 15 }}>
              {nom}
            </Texte>
          </Pressable>
        ))}
      </ScrollView>

      {image ? (
        <View style={styles.theme}>
          <Image source={illustrations[image]} contentFit="contain" accessible={false} style={styles.themeImage} />
        </View>
      ) : null}

      {accueil && aDonner ? (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push({ pathname: '/noter/[id]', params: { id: aDonner.id } })}
          style={styles.noter}>
          <Etoile taille={24} couleur={couleurs.jaune} />
          <Texte v="fort" couleur={couleurs.blanc} style={{ flex: 1 }}>
            Note « {aDonner.titre} »
          </Texte>
        </Pressable>
      ) : null}

      <View style={{ gap: 40 }}>
        {evenements.map((e, i) => (
          <View key={e.id} style={{ gap: 40 }}>
            <CarteEvenement
              evenement={e}
              maintenant={maintenant}
              hauteur={i === 0 ? 340 : 240}
              onPress={() => router.push({ pathname: '/evenement/[id]', params: { id: e.id } })}
            />
            {accueil && i === 1 ? <BanniereGroupes /> : null}
          </View>
        ))}
      </View>

      {evenements.length === 0 ? (
        <View style={styles.vide}>
          {image ? null : (
            <Image source={illustrations.apero} contentFit="contain" accessible={false} style={styles.videImage} />
          )}
          <Texte v="section">Rien pour l’instant</Texte>
          <Texte couleur={couleurs.gris}>
            {recherche ? 'Essaie un autre mot ou un autre thème.' : 'Et si c’était toi qui lançais le prochain ?'}
          </Texte>
          <Bouton titre="Créer un événement" onPress={() => router.push('/creer')} />
        </View>
      ) : null}
    </Ecran>
  );
}

function BanniereGroupes() {
  return (
    <Pressable accessibilityRole="button" onPress={() => router.push('/groupes')} style={styles.banniere}>
      <Texte v="section" style={{ width: '50%' }}>
        Ton groupe est dispo ?
      </Texte>
      <Image source={illustrations.groupes} contentFit="contain" accessible={false} style={styles.banniereImage} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  entete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  filtres: {
    marginHorizontal: -marge,
    marginTop: 14,
    marginBottom: 24,
    flexGrow: 0,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.trait,
  },
  filtresContenu: { paddingHorizontal: marge, gap: 24 },
  filtre: {
    alignItems: 'center',
    gap: 4,
    paddingBottom: 10,
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  theme: { backgroundColor: couleurs.lilas, borderRadius: 28, padding: 16, marginBottom: 24 },
  themeImage: { width: '100%', height: 190 },
  noter: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: couleurs.violet,
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 18,
    marginBottom: 24,
  },
  banniere: {
    height: 156,
    borderRadius: 28,
    backgroundColor: couleurs.lilas,
    paddingHorizontal: 22,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  banniereImage: { position: 'absolute', right: 8, top: 12, width: 160, height: 156 },
  vide: { gap: 12, paddingTop: 12 },
  videImage: { width: '100%', height: 220 },
});
