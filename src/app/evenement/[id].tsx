import { Image } from 'expo-image';
import { router, Stack, useLocalSearchParams } from 'expo-router';
import { Alert, StyleSheet, View } from 'react-native';
import Animated, { ZoomIn } from 'react-native-reanimated';

import { Appui } from '@/components/appui';
import { Coeur } from '@/components/coeur';
import { EtoileNote } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Icone, type NomIcone } from '@/components/icone';
import { Avatar, Bouton, Champ, ChampAjout, Info, Section, Texte } from '@/components/ui';
import { couleurs, teintes } from '@/constants/theme';
import {
  aNoter,
  bilan,
  estPasse,
  euros,
  heure,
  jour,
  moyenne,
  participe,
  presents,
  prix,
  restantes,
  total,
  virgule,
  voitAdresse,
} from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';
import { source } from '@/donnees/photos';
import type { SorteDePot } from '@/donnees/types';

const POTS: { sorte: SorteDePot; icone: NomIcone }[] = [
  { sorte: 'cadeau', icone: 'cadeau' },
  { sorte: 'cagnotte', icone: 'cagnotte' },
  { sorte: 'courses', icone: 'ticket' },
];

export default function FicheEvenement() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const magasin = useMagasin();
  const { etat } = magasin;
  const maintenant = useMaintenant();
  const e = etat.evenements.find((x) => x.id === id);

  if (!e || (e.prive && !participe(e, 'moi')))
    return <Ecran titre="Introuvable" phrase="Cet événement n’existe plus, ou il est sur invitation." />;

  const hote = e.hote === 'moi';
  const dedans = participe(e, 'moi');
  const passe = estPasse(e, maintenant);
  const note = moyenne(bilan(etat, e.hote, maintenant));
  const lieu = !e.prive && e.adresseVisible ? etat.lieux.find((l) => l.lieu.id === e.lieu?.id)?.lieu : undefined;
  const regimes = Object.entries(e.regimes ?? {});

  const discuter = () =>
    router.push({ pathname: '/conversation/[id]', params: { id: magasin.ouvrirConversation({ evenement: e.id }) } });

  const partir = () =>
    Alert.alert('Tu ne viens plus ?', 'Ta place et ce que tu devais ramener seront libérés.', [
      { text: 'Je reste', style: 'cancel' },
      { text: 'Je ne viens plus', style: 'destructive', onPress: () => magasin.quitter(e.id) },
    ]);

  const supprimer = () =>
    Alert.alert('Supprimer cet événement ?', 'Il disparaîtra avec sa conversation.', [
      { text: 'Annuler', style: 'cancel' },
      {
        text: 'Supprimer',
        style: 'destructive',
        onPress: () => {
          router.back();
          magasin.supprimerEvenement(e.id);
        },
      },
    ]);

  const action = () => {
    if (passe)
      return aNoter(etat, maintenant).includes(e) ? (
        <Bouton titre="Donner ma note" onPress={() => router.push({ pathname: '/noter/[id]', params: { id: e.id } })} />
      ) : null;
    if (dedans)
      return (
        <Bouton titre="Inviter" onPress={() => router.push({ pathname: '/inviter/[id]', params: { id: e.id } })} />
      );
    const complet = restantes(e) === 0;
    return (
      <Bouton
        titre={
          complet
            ? 'Complet'
            : e.prix
              ? `Je viens, ${euros(e.prix)}`
              : e.type === 'repas'
                ? 'Je viens manger'
                : 'Je viens'
        }
        inactif={complet}
        onPress={() => {
          magasin.rejoindre(e.id);
          router.push({ pathname: '/confirme/[id]', params: { id: e.id } });
        }}
      />
    );
  };

  return (
    <>
      <Stack.Screen
        options={{
          headerRight: () => <Coeur id={e.id} />,
        }}
      />
      <Ecran
        image={<Image source={source(e.photo)} contentFit="cover" accessible={false} style={styles.photo} />}
        titre={e.titre}
        pied={action()}>
        <View style={styles.infos}>
          <Info
            icone="date"
            couleur={couleurs.encre}
            texte={`${jour(e.date, maintenant)}, ${heure(e.date)}`}
            style={styles.info}
          />
          <Info icone="ticket" couleur={couleurs.encre} texte={prix(e)} style={styles.info} />
          <Info icone="lieu" couleur={couleurs.encre} texte={(voitAdresse(e, 'moi') && e.lieu?.nom) || e.quartier} style={styles.info} />
          <Info icone="groupe" couleur={couleurs.encre} texte={`${presents(e)} sur ${e.places}`} style={styles.info} />
          {e.prive ? (
            <Info icone="cadenas" couleur={couleurs.encre} texte="Privé" style={styles.info} />
          ) : null}
          {e.groupesBienvenus ? (
            <Info icone="ok" couleur={couleurs.violet} texte="Groupes bienvenus" style={styles.info} />
          ) : null}
        </View>
        {voitAdresse(e, 'moi') && e.adresse ? (
          <View style={[styles.ligne, styles.adresse, { backgroundColor: teintes[e.type].clair }]}>
            <Icone nom={e.lieu ? 'lieu' : 'maison'} />
            <View style={{ flex: 1 }}>
              <Texte v="fort" selectable>
                {e.adresse}
              </Texte>
              {dedans && e.acces ? <Texte selectable>{e.acces}</Texte> : null}
            </View>
          </View>
        ) : (
          <Texte v="petit" style={{ marginTop: 14 }}>
            L’adresse exacte s’affiche dès que tu viens.
          </Texte>
        )}
        {lieu ? (
          <Bouton
            titre="Voir qui sera là-bas"
            genre="lilas"
            style={{ marginTop: 10 }}
            onPress={() => router.push({ pathname: '/lieu/[id]', params: { id: lieu.id } })}
          />
        ) : null}

        <Appui
          accessibilityRole="button"
          disabled={hote}
          onPress={() => router.push({ pathname: '/hote/[id]', params: { id: e.hote } })}
          style={[styles.ligne, { marginTop: 20 }]}>
          <Avatar
            nom={hote ? (etat.moi?.prenom ?? '') : prenom(etat, e.hote)}
            photo={hote ? etat.moi?.photo : undefined}
          />
          <View style={{ flex: 1 }}>
            <Texte v="fort">{hote ? 'Tu organises' : `Chez ${prenom(etat, e.hote)}`}</Texte>
            {!hote && note ? (
              <View style={[styles.ligne, { gap: 6 }]}>
                <EtoileNote taille={18} couleur={couleurs.jaune} />
                <Texte v="petit">{virgule(note)} sur 5</Texte>
              </View>
            ) : null}
          </View>
        </Appui>

        {e.apports ? (
          <Section type={e.type} titre={e.type === 'repas' ? 'Qui prépare quoi' : 'On ramène'} icone="panier">
            {e.apports.map((a) => {
              const libre = !a.par;
              const modifiable = dedans && !passe && (libre || a.par === 'moi');
              return (
                <Appui
                  key={a.id}
                  accessibilityRole="button"
                  accessibilityLabel={`${a.nom}, ${libre ? 'libre' : prenom(etat, a.par ?? '')}`}
                  disabled={!modifiable}
                  onPress={() => magasin.basculerApport(e.id, a.id)}
                  style={styles.rangee}>
                  <Icone nom={a.icone ?? 'panier'} taille={26} />
                  <Texte v="fort" style={{ flex: 1 }}>
                    {a.nom}
                  </Texte>
                  {libre ? null : <Texte couleur={couleurs.gris}>{prenom(etat, a.par ?? '')}</Texte>}
                  {/* Un plus pour prendre, une coche quand quelqu'un s'en charge. */}
                  <Animated.View
                    key={a.par ?? 'libre'}
                    entering={ZoomIn.springify().damping(14)}
                    style={[
                      styles.etat,
                      {
                        backgroundColor:
                          a.par === 'moi' ? couleurs.violet : libre && modifiable ? couleurs.lilas : 'transparent',
                      },
                    ]}>
                    {libre && !modifiable ? null : (
                      <Icone
                        nom={libre ? 'plus' : 'ok'}
                        taille={20}
                        couleur={a.par === 'moi' ? couleurs.blanc : libre ? couleurs.violet : couleurs.gris}
                      />
                    )}
                  </Animated.View>
                </Appui>
              );
            })}
            {e.apports.length === 0 ? <Texte couleur={couleurs.gris}>Rien pour l’instant.</Texte> : null}
            {dedans && !passe ? (
              <View style={{ marginTop: 14 }}>
                <ChampAjout
                  placeholder={hote ? 'Il manque quoi ?' : 'Je ramène autre chose'}
                  onAjout={(nom) => magasin.ajouterApport(e.id, nom)}
                />
              </View>
            ) : null}
          </Section>
        ) : null}

        {e.regimes ? (
          <Section type={e.type} titre="Allergies et régimes" icone="attention">
            {regimes.map(([personne, regime]) => (
              <View key={personne} style={[styles.ligne, { marginBottom: 10 }]}>
                <Avatar nom={prenom(etat, personne)} taille={36} />
                <Texte v="fort">{prenom(etat, personne)}</Texte>
                <Texte couleur={couleurs.gris} style={{ flex: 1 }}>
                  {regime}
                </Texte>
              </View>
            ))}
            {regimes.length === 0 ? <Texte couleur={couleurs.gris}>Rien de signalé.</Texte> : null}
            {dedans && !passe ? (
              <View style={{ marginTop: 14 }}>
                <Champ
                  placeholder="Les tiens, si tu en as"
                  defaultValue={e.regimes.moi}
                  onEndEditing={(evt) => magasin.direRegime(e.id, evt.nativeEvent.text.trim())}
                  returnKeyType="done"
                  maxLength={60}
                />
              </View>
            ) : null}
          </Section>
        ) : null}

        {dedans && POTS.some(({ sorte }) => e[sorte]) ? (
          <Section type={e.type} titre="L’argent" icone="cagnotte">
            {POTS.map(({ sorte, icone }) => {
              const pot = e[sorte];
              if (!pot) return null;
              return (
                <Appui
                  key={sorte}
                  accessibilityRole="button"
                  onPress={() => router.push({ pathname: '/argent/[id]', params: { id: e.id, sorte } })}
                  style={[styles.ligne, styles.pot]}>
                  <Icone nom={icone} />
                  <Texte v="fort" style={{ flex: 1 }}>
                    {pot.nom}
                  </Texte>
                  <Texte>
                    {euros(total(pot))}
                    {pot.objectif ? ` sur ${euros(pot.objectif)}` : ''}
                  </Texte>
                </Appui>
              );
            })}
          </Section>
        ) : null}

        <Section type={e.type} titre="Qui vient" icone="groupe">
          <View style={styles.presents}>
            {[e.hote, ...e.inscrits].map((p) => (
              <View key={p} style={styles.present}>
                <Avatar
                  nom={p === 'moi' ? (etat.moi?.prenom ?? '') : prenom(etat, p)}
                  photo={p === 'moi' ? etat.moi?.photo : undefined}
                  taille={52}
                />
                <Texte v="petit">{prenom(etat, p)}</Texte>
              </View>
            ))}
          </View>
        </Section>

        {dedans ? (
          <View style={{ gap: 10, marginTop: 28 }}>
            <Bouton titre="Ouvrir la conversation" genre="lilas" onPress={discuter} />
            {hote ? (
              <Bouton titre="Supprimer l’événement" genre="blanc" onPress={supprimer} />
            ) : passe ? null : (
              <Bouton titre="Je ne viens plus" genre="blanc" onPress={partir} />
            )}
          </View>
        ) : null}
      </Ecran>
    </>
  );
}

const styles = StyleSheet.create({
  photo: { width: '100%', height: 330, borderBottomLeftRadius: 32, borderBottomRightRadius: 32 },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  infos: { flexDirection: 'row', flexWrap: 'wrap', rowGap: 12, marginTop: 16 },
  info: { width: '50%', paddingRight: 8 },
  adresse: { marginTop: 18, padding: 16, borderRadius: 24 },
  etat: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center' },
  presents: { flexDirection: 'row', flexWrap: 'wrap', gap: 14 },
  present: { width: 60, alignItems: 'center', gap: 4 },
  rangee: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    minHeight: 56,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.trait,
  },
  pot: { marginBottom: 12, padding: 18, borderRadius: 28, backgroundColor: couleurs.brume },
});
