import { useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Etoile } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Avatar, Bouton, Compteur, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { euros, participe, presents, total } from '@/donnees/calculs';
import { prenom, useMagasin } from '@/donnees/magasin';
import type { SorteDePot } from '@/donnees/types';

const ETOILES = 30;
const SORTES: SorteDePot[] = ['cadeau', 'cagnotte', 'courses'];

/** Qui a mis combien. L'app compte, elle n'encaisse rien. */
export default function Argent() {
  const params = useLocalSearchParams<{ id: string; sorte: string }>();
  const { etat, donner, retirerDon } = useMagasin();
  const [montant, setMontant] = useState(10);

  const sorte = SORTES.find((x) => x === params.sorte);
  const e = etat.evenements.find((x) => x.id === params.id);
  const pot = sorte && e?.[sorte];
  if (!e || !sorte || !pot || !participe(e, 'moi'))
    return <Ecran titre="Introuvable" phrase="Cette page n’est visible que par les inscrits." />;

  const somme = total(pot);
  const remplies = pot.objectif ? Math.min(ETOILES, Math.floor((somme / pot.objectif) * ETOILES)) : 0;

  return (
    <Ecran
      titre={pot.nom}
      phrase={e.titre}
      pied={
        <>
          <Compteur
            label={sorte === 'courses' ? 'J’ai payé' : 'J’ai mis'}
            valeur={montant}
            onChange={setMontant}
            pas={5}
            min={5}
            max={500}
            suffixe=" €"
          />
          <Bouton titre={`Ajouter ${euros(montant)}`} onPress={() => donner(e.id, sorte, montant)} />
        </>
      }>
      <View style={styles.total}>
        <Texte v="titre" style={{ fontSize: 60, lineHeight: 66 }}>
          {euros(somme)}
        </Texte>
        {pot.objectif ? <Texte couleur={couleurs.gris}>sur {euros(pot.objectif)}</Texte> : null}
      </View>

      {pot.objectif ? (
        <View
          accessible
          accessibilityLabel={`${Math.round((somme / pot.objectif) * 100)} % de l'objectif`}
          style={styles.etoiles}>
          {Array.from({ length: ETOILES }, (_, i) => (
            <Etoile key={i} taille={28} couleur={i < remplies ? couleurs.violet : couleurs.eteint} />
          ))}
        </View>
      ) : null}
      {sorte === 'courses' ? (
        <Texte v="fort">
          Soit {euros(Math.ceil((somme / presents(e)) * 100) / 100)} par personne, à {presents(e)}.
        </Texte>
      ) : null}
      <Texte v="petit" style={{ marginTop: 10 }}>
        L’app compte seulement. L’argent se règle entre vous.
      </Texte>

      <View style={{ gap: 16, marginTop: 26 }}>
        {pot.dons.map((don) => (
          <View key={don.id} style={styles.ligne}>
            <Avatar nom={prenom(etat, don.par)} />
            <Texte v="fort" style={{ flex: 1 }}>
              {prenom(etat, don.par)}
            </Texte>
            {don.par === 'moi' ? (
              <Appui accessibilityRole="button" hitSlop={12} onPress={() => retirerDon(e.id, sorte, don.id)}>
                <Texte couleur={couleurs.violet}>Retirer</Texte>
              </Appui>
            ) : null}
            <Texte v="fort">{euros(don.montant)}</Texte>
          </View>
        ))}
      </View>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  total: { flexDirection: 'row', alignItems: 'baseline', gap: 10, marginTop: 18 },
  etoiles: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginVertical: 14 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
