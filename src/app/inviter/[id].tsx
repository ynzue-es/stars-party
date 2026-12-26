import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Share, StyleSheet, View } from 'react-native';

import { Ecran } from '@/components/ecran';
import { AvatarGroupe, Bouton, Texte } from '@/components/ui';
import { invitation } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

export default function Inviter() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { etat, ouvrirConversation, envoyer } = useMagasin();
  const maintenant = useMaintenant();
  const [envoyes, setEnvoyes] = useState<string[]>([]);
  const e = etat.evenements.find((x) => x.id === id);
  if (!e) return <Ecran titre="Introuvable" phrase="Cet événement n’existe plus." />;

  return (
    <Ecran
      titre="Qui vient avec toi ?"
      phrase={e.titre}
      pied={
        <Bouton
          titre="Partager autrement"
          // Fermer la feuille de partage n'est pas une erreur.
          onPress={() => Share.share({ message: invitation(e, maintenant) }).catch(() => {})}
        />
      }>
      <View style={{ gap: 18, marginTop: 24 }}>
        {etat.groupes
          .filter((g) => g.membres.includes('moi'))
          .map((g) => (
            <View key={g.id} style={styles.ligne}>
              <AvatarGroupe noms={g.membres.map((m) => prenom(etat, m))} taille={52} />
              <Texte v="fort" style={{ flex: 1 }}>
                {g.nom}
              </Texte>
              <Bouton
                titre={envoyes.includes(g.id) ? 'Envoyé' : 'Envoyer'}
                genre="lilas"
                inactif={envoyes.includes(g.id)}
                style={{ minHeight: 44, paddingVertical: 8 }}
                onPress={() => {
                  envoyer(ouvrirConversation({ groupe: g.id }), 'On y va ensemble ?', e.id);
                  setEnvoyes([...envoyes, g.id]);
                }}
              />
            </View>
          ))}
        <Bouton titre="Créer un groupe" genre="lilas" onPress={() => router.push('/groupes/nouveau')} />
      </View>
    </Ecran>
  );
}

const styles = StyleSheet.create({ ligne: { flexDirection: 'row', alignItems: 'center', gap: 14 } });
