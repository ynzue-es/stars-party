import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Ecran } from '@/components/ecran';
import { AvatarGroupe, Bouton, Info, Texte } from '@/components/ui';
import { illustrations } from '@/constants/images';
import { couleurs } from '@/constants/theme';
import { THEMES } from '@/constants/themes';
import { jour } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

export default function GroupesDispo() {
  const { etat, retirerDispo, ouvrirConversation } = useMagasin();
  const maintenant = useMaintenant();
  const dispos = etat.dispos.filter((d) => new Date(d.jour).getTime() > maintenant);

  return (
    <Ecran
      tirage
      titre="Groupes dispo"
      phrase="Pas de soirée prévue, juste envie de sortir."
      pied={<Bouton titre="Mon groupe est dispo" onPress={() => router.push('/groupes/publier')} />}>
      <View style={styles.scene}>
        <Image source={illustrations.groupes} contentFit="contain" accessible={false} style={{ height: 190 }} />
      </View>
      {dispos.length === 0 ? <Texte>Personne pour l’instant. Lancez-vous en premier.</Texte> : null}
      {dispos.map((d) => {
        const groupe = etat.groupes.find((g) => g.id === d.groupe);
        if (!groupe) return null;
        const mien = groupe.membres.includes('moi');
        return (
          <View key={d.id} style={styles.dispo}>
            <View style={styles.ligne}>
              <AvatarGroupe noms={groupe.membres.map((m) => prenom(etat, m))} taille={56} />
              <View style={{ flex: 1 }}>
                <Texte v="fort">{groupe.nom}</Texte>
                <Info icone="groupe" texte={`${groupe.membres.length} personnes`} />
              </View>
            </View>
            <View style={styles.infos}>
              <Info icone={THEMES[d.envie].icone} couleur={couleurs.violet} texte={THEMES[d.envie].nom} />
              <Info icone="date" couleur={couleurs.encre} texte={jour(d.jour, maintenant)} />
              <Info icone="lieu" couleur={couleurs.encre} texte={d.quartier} />
            </View>
            {d.mot ? <Texte>{d.mot}</Texte> : null}
            {mien ? (
              <Bouton titre="Retirer l’annonce" genre="lilas" onPress={() => retirerDispo(d.id)} />
            ) : (
              <Bouton
                titre="On vous suit"
                genre="encre"
                onPress={() =>
                  router.push({
                    pathname: '/conversation/[id]',
                    params: { id: ouvrirConversation({ groupe: groupe.id }, 'Salut, on vous suit !') },
                  })
                }
              />
            )}
          </View>
        );
      })}
    </Ecran>
  );
}

const styles = StyleSheet.create({
  scene: { backgroundColor: couleurs.lilas, borderRadius: 28, paddingTop: 16, marginVertical: 22, overflow: 'hidden' },
  dispo: { gap: 14, padding: 18, marginBottom: 16, borderRadius: 28, backgroundColor: couleurs.brume },
  infos: { flexDirection: 'row', flexWrap: 'wrap', columnGap: 18, rowGap: 8 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
