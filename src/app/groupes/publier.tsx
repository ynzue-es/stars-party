import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Ecran } from '@/components/ecran';
import { Bouton, Champ, Puce, Texte } from '@/components/ui';
import { THEMES } from '@/constants/themes';
import { useMagasin, useMaintenant } from '@/donnees/magasin';
import type { Theme } from '@/donnees/types';

const QUAND = ['Ce soir', 'Demain', 'Après-demain'];
const ENVIES: Theme[] = ['boite', 'apero', 'karaoke', 'concert', 'pleinair', 'appart', 'table'];

export default function Publier() {
  const { etat, publierDispo } = useMagasin();
  const maintenant = useMaintenant();
  const miens = etat.groupes.filter((g) => g.membres.includes('moi'));
  const [groupe, setGroupe] = useState(miens[0]?.id);
  const [envie, setEnvie] = useState<Theme>('boite');
  const [quand, setQuand] = useState(0);
  const [quartier, setQuartier] = useState('');
  const [mot, setMot] = useState('');

  const publier = () => {
    if (!groupe) return;
    const jour = new Date(maintenant);
    jour.setDate(jour.getDate() + quand);
    jour.setHours(23, 59, 0, 0);
    publierDispo({
      groupe,
      envie,
      jour: jour.toISOString(),
      quartier: quartier.trim() || 'Centre-ville',
      mot: mot.trim(),
    });
    router.back();
  };

  return (
    <Ecran titre="Mon groupe est dispo" pied={<Bouton titre="On est dispo" inactif={!groupe} onPress={publier} />}>
      <View style={styles.blocs}>
        <View style={styles.bloc}>
          <Texte v="fort">Qui sort ?</Texte>
          <View style={styles.puces}>
            {miens.map((g) => (
              <Puce key={g.id} titre={g.nom} active={g.id === groupe} onPress={() => setGroupe(g.id)} />
            ))}
            <Puce titre="Nouveau groupe" icone="plus" active={false} onPress={() => router.push('/groupes/nouveau')} />
          </View>
        </View>
        <View style={styles.bloc}>
          <Texte v="fort">Pour faire quoi ?</Texte>
          <View style={styles.puces}>
            {ENVIES.map((t) => (
              <Puce
                key={t}
                titre={THEMES[t].nom}
                icone={THEMES[t].icone}
                active={t === envie}
                onPress={() => setEnvie(t)}
              />
            ))}
          </View>
        </View>
        <View style={styles.bloc}>
          <Texte v="fort">Quand ?</Texte>
          <View style={styles.puces}>
            {QUAND.map((nom, i) => (
              <Puce key={nom} titre={nom} active={i === quand} onPress={() => setQuand(i)} />
            ))}
          </View>
        </View>
        <Champ
          label="Vers où ?"
          placeholder="Centre-ville"
          value={quartier}
          onChangeText={setQuartier}
          maxLength={40}
        />
        <Champ
          label="Un mot"
          placeholder="On cherche du monde pour danser"
          value={mot}
          onChangeText={setMot}
          maxLength={100}
        />
      </View>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  blocs: { gap: 36, marginTop: 28 },
  bloc: { gap: 12 },
  puces: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
