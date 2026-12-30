import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { FadeInDown } from 'react-native-reanimated';

import { Ecran } from '@/components/ecran';
import { Avatar, AvatarGroupe, Bouton, Info, LigneEvenement, Puce, Section, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { affluence, attendus, memeJour, visibles } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

const QUAND = ['Ce soir', 'Demain', 'Après-demain'];

/** Un lieu public : qui y sera, quels groupes suivre, quels événements s'y passent. */
export default function PageLieu() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { etat, basculerSortie, ouvrirConversation } = useMagasin();
  const maintenant = useMaintenant();
  const [quand, setQuand] = useState(0);
  const endroit = etat.lieux.find((l) => l.lieu.id === id);
  if (!endroit) return <Ecran titre="Introuvable" phrase="Ce lieu n’est plus dans l’app." />;

  const date = new Date(maintenant);
  date.setDate(date.getDate() + quand);
  const jour = date.toISOString();
  const monde = attendus(etat, id, jour);
  const annonce = etat.sorties.some((s) => s.lieu === id && s.personne === 'moi' && memeJour(s.jour, jour));
  const groupes = etat.dispos
    .filter((d) => d.lieu === id && memeJour(d.jour, jour))
    .flatMap((d) => etat.groupes.filter((g) => g.id === d.groupe).map((g) => ({ ...g, mot: d.mot })));
  const evenements = visibles(etat, maintenant).filter((e) => e.lieu?.id === id && !e.prive && e.adresseVisible);

  return (
    <Ecran
      tirage
      titre={endroit.lieu.nom}
      pied={
        <>
          <Bouton
            titre={annonce ? 'Je n’y vais plus' : `J’y vais ${QUAND[quand].toLowerCase()}`}
            genre={annonce ? 'lilas' : 'violet'}
            onPress={() => basculerSortie(id, jour)}
          />
          {annonce ? null : (
            <Texte v="petit" style={{ textAlign: 'center' }}>
              Ton prénom sera visible sur cette page.
            </Texte>
          )}
        </>
      }>
      <Info icone="lieu" texte={endroit.adresse} style={{ marginTop: 8 }} />
      <View style={styles.puces}>
        {QUAND.map((nom, i) => (
          <Puce key={nom} titre={nom} active={i === quand} onPress={() => setQuand(i)} />
        ))}
      </View>

      <Animated.View key={quand} entering={FadeInDown.duration(250)} style={styles.monde}>
        <Texte v="titre">{affluence(monde.length)}</Texte>
        {monde.length ? (
          <>
            <Texte>
              {monde.length} personne{monde.length > 1 ? 's' : ''} {QUAND[quand].toLowerCase()}
            </Texte>
            <View style={styles.tetes}>
              {monde.map((p) => (
                <View key={p} style={styles.tete}>
                  <Avatar
                    nom={p === 'moi' ? (etat.moi?.prenom ?? '') : prenom(etat, p)}
                    photo={p === 'moi' ? etat.moi?.photo : undefined}
                    taille={48}
                  />
                  <Texte v="petit" numberOfLines={1}>
                    {prenom(etat, p)}
                  </Texte>
                </View>
              ))}
            </View>
          </>
        ) : (
          <Texte>Lance le mouvement.</Texte>
        )}
      </Animated.View>

      <Section titre="Y aller en groupe" icone="groupe">
        <View style={{ gap: 18 }}>
          {groupes.map((g) => (
            <View key={g.id} style={styles.ligne}>
              <AvatarGroupe noms={g.membres.map((m) => prenom(etat, m))} taille={52} />
              <View style={{ flex: 1 }}>
                <Texte v="fort">{g.nom}</Texte>
                {g.mot ? <Texte v="petit">{g.mot}</Texte> : null}
              </View>
              {g.membres.includes('moi') ? null : (
                <Bouton
                  titre="Je vous suis"
                  genre="encre"
                  style={styles.suivre}
                  onPress={() =>
                    router.push({
                      pathname: '/conversation/[id]',
                      params: {
                        id: ouvrirConversation(
                          { groupe: g.id },
                          `Salut, je peux venir avec vous ? (${endroit.lieu.nom})`,
                        ),
                      },
                    })
                  }
                />
              )}
            </View>
          ))}
          {groupes.length ? null : <Texte couleur={couleurs.gris}>Aucun groupe pour l’instant.</Texte>}
          <Bouton
            titre="Proposer mon groupe"
            genre="lilas"
            onPress={() => router.push({ pathname: '/groupes/publier', params: { lieu: id, quand: String(quand) } })}
          />
        </View>
      </Section>

      {evenements.length ? (
        <Section titre="Prévu ici" icone="date">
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
    </Ecran>
  );
}

const styles = StyleSheet.create({
  puces: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginTop: 20 },
  monde: { gap: 8, marginTop: 20, padding: 20, borderRadius: 28, backgroundColor: couleurs.brume },
  tetes: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 10 },
  tete: { width: 56, alignItems: 'center', gap: 4 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  suivre: { minHeight: 44, paddingVertical: 8, paddingHorizontal: 16 },
});
