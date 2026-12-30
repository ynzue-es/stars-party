import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Ecran } from '@/components/ecran';
import { Icone } from '@/components/icone';
import { Avatar, Bouton, Champ, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { useMagasin } from '@/donnees/magasin';

export default function NouveauGroupe() {
  const { etat, creerGroupe } = useMagasin();
  const [nom, setNom] = useState('');
  const [membres, setMembres] = useState<string[]>([]);

  return (
    <Ecran
      titre="Nouveau groupe"
      pied={
        <Bouton
          titre="Créer le groupe"
          inactif={!nom.trim() || membres.length === 0}
          onPress={() =>
            router.replace({ pathname: '/conversation/[id]', params: { id: creerGroupe(nom.trim(), membres) } })
          }
        />
      }>
      <View style={{ marginVertical: 24 }}>
        <Champ label="Son nom" placeholder="La bande du samedi" value={nom} onChangeText={setNom} maxLength={30} />
      </View>
      <Texte v="fort">Qui en fait partie ?</Texte>
      {etat.personnes.map((p) => {
        const choisi = membres.includes(p.id);
        return (
          <Appui
            key={p.id}
            accessibilityRole="checkbox"
            accessibilityState={{ checked: choisi }}
            onPress={() => setMembres(choisi ? membres.filter((m) => m !== p.id) : [...membres, p.id])}
            style={styles.ligne}>
            <Avatar nom={p.prenom} />
            <Texte v="fort" style={{ flex: 1 }}>
              {p.prenom}
            </Texte>
            <View style={[styles.case, choisi && { backgroundColor: couleurs.violet, borderColor: couleurs.violet }]}>
              {choisi ? <Icone nom="ok" taille={18} couleur={couleurs.blanc} /> : null}
            </View>
          </Appui>
        );
      })}
    </Ecran>
  );
}

const styles = StyleSheet.create({
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 10 },
  case: {
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: couleurs.eteint,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
