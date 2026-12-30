import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { EtoileNote } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Avatar, Puce, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { bilan, classement, MINIMUM_CLASSEMENT, moyenne, virgule } from '@/donnees/calculs';
import { useMagasin, useMaintenant } from '@/donnees/magasin';
import type { TypeEvenement } from '@/donnees/types';

/** Ordre d'affichage du podium : le premier au centre. */
const PODIUM = [
  { rang: 1, hauteur: 100, fond: couleurs.lilas, texte: couleurs.encre },
  { rang: 0, hauteur: 140, fond: couleurs.violet, texte: couleurs.blanc },
  { rang: 2, hauteur: 80, fond: couleurs.mauve, texte: couleurs.encre },
];

export default function Classement() {
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const [type, setType] = useState<TypeEvenement | undefined>();
  const ville = etat.moi?.ville ?? '';
  const lignes = classement(etat, ville, maintenant, type);
  const organises = bilan(etat, 'moi', maintenant, type).evenements;
  const classe = lignes.some((l) => l.personne.id === 'moi');
  const manque = MINIMUM_CLASSEMENT - organises;
  const voir = (id: string) => router.push({ pathname: '/hote/[id]', params: { id } });

  return (
    <Ecran titre="Les meilleurs hôtes" phrase={ville}>
      <View style={styles.filtres}>
        <Puce titre="Tous" active={!type} onPress={() => setType(undefined)} />
        <Puce titre="Soirées" active={type === 'soiree'} onPress={() => setType('soiree')} />
        <Puce titre="Repas" active={type === 'repas'} onPress={() => setType('repas')} />
      </View>

      <View style={styles.podium}>
        {PODIUM.map(({ rang, hauteur, fond, texte }) => {
          const ligne = lignes[rang];
          if (!ligne) return <View key={rang} style={{ flex: 1 }} />;
          return (
            <Appui
              key={rang}
              accessibilityRole="button"
              accessibilityLabel={`Rang ${rang + 1}, ${ligne.personne.prenom}, ${virgule(moyenne(ligne.bilan))} sur 5`}
              onPress={() => voir(ligne.personne.id)}
              style={styles.marche}>
              <Avatar nom={ligne.personne.prenom} taille={rang === 0 ? 76 : 60} teinte={rang === 0 ? 3 : 1} />
              <Texte v="fort">{ligne.personne.prenom}</Texte>
              <View style={[styles.bloc, { height: hauteur, backgroundColor: fond }]}>
                <Texte v="titre" couleur={texte}>
                  {rang + 1}
                </Texte>
                <Texte v="fort" couleur={texte}>
                  {virgule(moyenne(ligne.bilan))}
                </Texte>
              </View>
            </Appui>
          );
        })}
      </View>

      {lignes.slice(3).map(({ personne, bilan: b }, i) => (
        <Appui key={personne.id} accessibilityRole="button" onPress={() => voir(personne.id)} style={styles.ligne}>
          <Texte v="fort" style={{ width: 24 }}>
            {i + 4}
          </Texte>
          <Avatar nom={personne.prenom} />
          <View style={{ flex: 1 }}>
            <Texte v="fort">{personne.prenom}</Texte>
            <Texte v="petit">{b.evenements} événements</Texte>
          </View>
          <Texte v="fort">{virgule(moyenne(b))}</Texte>
          <EtoileNote taille={18} couleur={couleurs.jaune} />
        </Appui>
      ))}

      {classe ? null : (
        <Texte couleur={couleurs.gris} style={{ marginTop: 24 }}>
          {manque > 0
            ? `Encore ${manque} événement${manque > 1 ? 's' : ''} terminé${manque > 1 ? 's' : ''} pour entrer dans le classement.`
            : 'Il ne te manque qu’une première note.'}
        </Texte>
      )}
    </Ecran>
  );
}

const styles = StyleSheet.create({
  filtres: { flexDirection: 'row', gap: 10, marginTop: 18 },
  podium: { flexDirection: 'row', alignItems: 'flex-end', gap: 8, marginTop: 28, marginBottom: 8 },
  marche: { flex: 1, alignItems: 'center', gap: 6 },
  bloc: {
    width: '100%',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.trait,
  },
});
