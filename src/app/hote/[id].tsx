import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Ecran } from '@/components/ecran';
import { Avatar, Etoiles, Info, LigneEvenement, Section, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { bilan, classement, moyenne, virgule, visibles } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

export default function Hote() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const personne = id === 'moi' ? etat.moi : etat.personnes.find((p) => p.id === id);
  if (!personne) return <Ecran titre="Introuvable" phrase="Ce profil n’existe pas." />;

  const b = bilan(etat, id, maintenant);
  const rang = classement(etat, personne.ville, maintenant).findIndex((l) => l.personne.id === id) + 1;
  const avis = etat.notes.filter((n) => n.hote === id);
  const evenements = visibles(etat, maintenant).filter((e) => e.hote === id);

  return (
    <Ecran>
      <Avatar nom={personne.prenom} taille={96} />
      <Texte v="titre" style={{ marginTop: 14 }}>
        {personne.prenom}
      </Texte>
      <Info icone="lieu" texte={rang ? `${personne.ville}, ${rang}${rang === 1 ? 'er' : 'e'} rang` : personne.ville} />

      {b.notes ? (
        <View style={styles.note}>
          <Texte v="titre" style={{ fontSize: 56, lineHeight: 62 }}>
            {virgule(moyenne(b))}
          </Texte>
          <View style={{ gap: 6 }}>
            <Etoiles note={moyenne(b)} taille={24} />
            <Texte v="petit">
              {b.notes} notes, {b.evenements} événements
            </Texte>
          </View>
        </View>
      ) : (
        <Texte style={{ marginTop: 20 }}>Pas encore de note.</Texte>
      )}

      {evenements.length ? (
        <Section titre="Prochainement" icone="date">
          <View style={{ gap: 18 }}>
            {evenements.map((e) => (
              <LigneEvenement
                key={e.id}
                evenement={e}
                maintenant={maintenant}
                onPress={() => router.push({ pathname: '/evenement/[id]', params: { id: e.id } })}
              />
            ))}
          </View>
        </Section>
      ) : null}

      {avis.length ? (
        <Section titre="Avis" icone="bulle">
          {avis.map((n) => (
            <View key={`${n.evenement}-${n.par}`} style={styles.avis}>
              <View style={styles.ligne}>
                <Texte v="fort">{prenom(etat, n.par)}</Texte>
                <Etoiles note={n.etoiles} taille={15} />
              </View>
              {n.mot ? <Texte>{n.mot}</Texte> : null}
              {n.tops.length ? <Texte v="petit">Top : {n.tops.join(', ').toLowerCase()}</Texte> : null}
            </View>
          ))}
        </Section>
      ) : null}
    </Ecran>
  );
}

const styles = StyleSheet.create({
  note: { flexDirection: 'row', alignItems: 'center', gap: 16, marginTop: 18 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  avis: { gap: 4, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: couleurs.trait },
});
