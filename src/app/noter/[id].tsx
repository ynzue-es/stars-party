import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { EtoileNote } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Bouton, Champ, Puce, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { aNoter } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';
import { source } from '@/donnees/photos';

const TOPS = {
  soiree: ['L’ambiance', 'L’accueil', 'La musique', 'Le lieu', 'L’organisation'],
  repas: ['Le repas', 'L’accueil', 'L’ambiance', 'Le lieu', 'L’organisation'],
};

export default function Noter() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { etat, noter } = useMagasin();
  const maintenant = useMaintenant();
  const [etoiles, setEtoiles] = useState(0);
  const [tops, setTops] = useState<string[]>([]);
  const [mot, setMot] = useState('');

  const e = aNoter(etat, maintenant).find((x) => x.id === id);
  if (!e) return <Ecran titre="Rien à noter" phrase="Seules les personnes venues peuvent noter, une seule fois." />;

  return (
    <Ecran
      image={<Image source={source(e.photo)} contentFit="cover" accessible={false} style={styles.photo} />}
      titre={`C’était comment chez ${prenom(etat, e.hote)} ?`}
      phrase={e.titre}
      pied={
        <Bouton
          titre="Envoyer ma note"
          inactif={etoiles === 0}
          onPress={() => {
            noter({ evenement: e.id, hote: e.hote, type: e.type, etoiles, tops, mot: mot.trim() });
            router.replace({ pathname: '/hote/[id]', params: { id: e.hote } });
          }}
        />
      }>
      <View style={styles.etoiles}>
        {[1, 2, 3, 4, 5].map((n) => (
          <Appui
            key={n}
            accessibilityRole="button"
            accessibilityLabel={`${n} étoile${n > 1 ? 's' : ''}`}
            accessibilityState={{ selected: n === etoiles }}
            onPress={() => setEtoiles(n)}>
            <EtoileNote taille={56} couleur={n <= etoiles ? couleurs.jaune : couleurs.eteint} />
          </Appui>
        ))}
      </View>
      <Texte v="fort">Qu’est-ce qui était top ?</Texte>
      <View style={styles.puces}>
        {TOPS[e.type].map((t) => (
          <Puce
            key={t}
            titre={t}
            active={tops.includes(t)}
            onPress={() => setTops(tops.includes(t) ? tops.filter((x) => x !== t) : [...tops, t])}
          />
        ))}
      </View>
      <Champ
        label="Un mot, si tu veux"
        placeholder="Visible sur son profil"
        value={mot}
        onChangeText={setMot}
        maxLength={140}
      />
    </Ecran>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 260, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  etoiles: { flexDirection: 'row', justifyContent: 'space-between', marginVertical: 24 },
  puces: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 14, marginBottom: 26 },
});
