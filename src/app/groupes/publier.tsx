import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ChampLieu } from '@/components/champ-lieu';
import { Ecran } from '@/components/ecran';
import { Bouton, Champ, Puce, Texte } from '@/components/ui';
import { THEMES } from '@/constants/themes';
import { estLieu, useMagasin, useMaintenant } from '@/donnees/magasin';
import type { Lieu, Theme } from '@/donnees/types';

const QUAND = ['Ce soir', 'Demain', 'Après-demain'];
const ENVIES: Theme[] = ['boite', 'apero', 'karaoke', 'concert', 'pleinair', 'appart', 'table'];

export default function Publier() {
  // En venant de la page d'un lieu, le lieu et le jour sont déjà choisis.
  const params = useLocalSearchParams<{ lieu?: string; quand?: string }>();
  const { etat, publierDispo } = useMagasin();
  const maintenant = useMaintenant();
  const miens = etat.groupes.filter((g) => g.membres.includes('moi'));
  const [groupe, setGroupe] = useState(miens[0]?.id);
  const [ou, setOu] = useState<Lieu | null>(() => etat.lieux.find((l) => l.lieu.id === params.lieu) ?? null);
  const [envie, setEnvie] = useState<Theme>(ou?.lieu.theme ?? 'boite');
  const [quand, setQuand] = useState(Number(params.quand) || 0);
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
      ou,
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
        <ChampLieu
          label="Où ?"
          placeholder="Un bar, une boîte, si tu sais"
          lieuxSeulement
          valeur={ou}
          onChange={(e) => setOu(estLieu(e) ? e : null)}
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
