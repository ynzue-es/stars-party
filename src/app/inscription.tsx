import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Ecran } from '@/components/ecran';
import { Bouton, Champ, Puce, Texte } from '@/components/ui';
import { THEMES, VILLES, type Ville } from '@/constants/themes';
import { useMagasin } from '@/donnees/magasin';
import type { Theme } from '@/donnees/types';

export default function Inscription() {
  const { demarrer } = useMagasin();
  const [prenom, setPrenom] = useState('');
  const [ville, setVille] = useState<Ville | null>(null);
  const [envies, setEnvies] = useState<Theme[]>([]);

  return (
    <Ecran
      titre="On fait connaissance ?"
      phrase="Pour l’instant, tout reste sur ce téléphone."
      pied={
        <Bouton
          titre="Entrer"
          inactif={!prenom.trim() || !ville}
          // La navigation suit toute seule : les écrans de l'app s'ouvrent dès que le profil existe.
          onPress={() => ville && demarrer({ prenom: prenom.trim(), ville, envies })}
        />
      }>
      <View style={styles.bloc}>
        <Champ
          icone="profil"
          label="Ton prénom"
          placeholder="Prénom"
          value={prenom}
          onChangeText={setPrenom}
          maxLength={30}
          autoComplete="given-name"
          textContentType="givenName"
          autoCorrect={false}
        />
      </View>
      <View style={styles.bloc}>
        <Texte v="fort">Ta ville</Texte>
        <View style={styles.puces}>
          {(Object.keys(VILLES) as Ville[]).map((v) => (
            <Puce key={v} titre={v} active={v === ville} onPress={() => setVille(v)} />
          ))}
        </View>
      </View>
      <View style={styles.bloc}>
        <Texte v="fort">Tes envies</Texte>
        <View style={styles.puces}>
          {(Object.keys(THEMES) as Theme[]).map((t) => (
            <Puce
              key={t}
              titre={THEMES[t].nom}
              icone={THEMES[t].icone}
              active={envies.includes(t)}
              onPress={() => setEnvies(envies.includes(t) ? envies.filter((e) => e !== t) : [...envies, t])}
            />
          ))}
        </View>
      </View>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  bloc: { marginTop: 34, gap: 14 },
  puces: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
});
