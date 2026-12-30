import { router, type Href } from 'expo-router';
import { Alert, Linking, StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Trophee } from '@/components/dessins';
import { Ecran } from '@/components/ecran';
import { Icone, type NomIcone } from '@/components/icone';
import { Avatar, AvatarGroupe, Bouton, Info, LigneEvenement, Section, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { estPasse, ou, participe } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';
import { choisirPhoto } from '@/donnees/photos';
import type { Evenement } from '@/donnees/types';

export default function Profil() {
  const { etat, toutEffacer, changerPhoto } = useMagasin();
  const maintenant = useMaintenant();
  const moi = etat.moi;
  if (!moi) return null;

  const miens = etat.evenements.filter((e) => participe(e, 'moi')).sort((a, b) => a.date.localeCompare(b.date));
  const aVenir = miens.filter((e) => !estPasse(e, maintenant));
  const passes = miens.filter((e) => estPasse(e, maintenant));
  const favoris = etat.evenements.filter((e) => etat.favoris.includes(e.id) && !participe(e, 'moi'));
  const groupes = etat.groupes.filter((g) => g.membres.includes('moi'));

  const chiffres: [number, string, NomIcone][] = [
    [miens.length, 'sorties', 'ballons'],
    [miens.filter((e) => e.hote === 'moi').length, 'organisées', 'maison'],
    [miens.flatMap((e) => e.apports ?? []).filter((a) => a.par === 'moi').length, 'à ramener', 'panier'],
  ];

  const role = (e: Evenement): { icone: NomIcone; texte: string } => {
    if (e.hote === 'moi') return { icone: 'maison', texte: 'Chez toi' };
    const objets = e.apports?.filter((a) => a.par === 'moi').map((a) => a.nom);
    return objets?.length ? { icone: 'panier', texte: objets.join(', ') } : { icone: 'lieu', texte: ou(e, 'moi') };
  };

  const prendrePhoto = async () => {
    try {
      const photo = await choisirPhoto([1, 1]);
      if (photo) changerPhoto(photo);
    } catch {
      Alert.alert('Photo illisible', 'Essaie avec une autre photo.');
    }
  };

  return (
    <Ecran tirage>
      <View style={styles.ligne}>
        <Appui accessibilityRole="button" accessibilityLabel="Changer ma photo" onPress={prendrePhoto}>
          <Avatar nom={moi.prenom} taille={84} teinte={0} photo={moi.photo} />
          <View style={styles.plus}>
            <Icone nom="plus" taille={18} couleur={couleurs.blanc} />
          </View>
        </Appui>
        <View style={{ flex: 1 }}>
          <Texte v="titre">{moi.prenom}</Texte>
          <Info icone="lieu" texte={moi.ville} />
        </View>
      </View>

      <View style={styles.chiffres}>
        {chiffres.map(([n, nom, icone]) => (
          <View key={nom} style={styles.chiffre}>
            <Icone nom={icone} couleur={couleurs.violet} />
            <Texte v="section">{n}</Texte>
            <Texte v="petit">{nom}</Texte>
          </View>
        ))}
      </View>

      <Appui accessibilityRole="button" onPress={() => router.push('/classement')} style={styles.classement}>
        <View style={{ flex: 1 }}>
          <Texte v="section">Les meilleurs hôtes</Texte>
          <Texte>Le classement de {moi.ville}</Texte>
        </View>
        <Trophee taille={84} />
      </Appui>

      <Liste titre="À venir" icone="date" evenements={aVenir} maintenant={maintenant} detail={role} />
      {aVenir.length === 0 ? (
        <Texte couleur={couleurs.gris} style={{ marginTop: 28 }}>
          Rien de prévu pour l’instant. Jette un œil à l’accueil.
        </Texte>
      ) : null}
      <Liste titre="Favoris" icone="coeur" evenements={favoris} maintenant={maintenant} />
      <Liste titre="Passés" icone="ok" evenements={passes} maintenant={maintenant} />

      <Section titre="Mes groupes" icone="groupe">
        <View style={{ gap: 18 }}>
          {groupes.map((g) => (
            <View key={g.id} style={styles.ligne}>
              <AvatarGroupe noms={g.membres.map((m) => prenom(etat, m))} taille={52} />
              <View style={{ flex: 1 }}>
                <Texte v="fort">{g.nom}</Texte>
                <Texte v="petit">{g.membres.map((m) => prenom(etat, m)).join(', ')}</Texte>
              </View>
            </View>
          ))}
          <Bouton
            titre="Créer un groupe"
            genre="lilas"
            onPress={() => router.push('/groupes/nouveau' satisfies Href)}
          />
        </View>
      </Section>

      <View style={styles.bas}>
        <Appui
          accessibilityRole="button"
          onPress={() =>
            Alert.alert('Tout effacer ?', 'Ton profil et tes événements seront supprimés de ce téléphone.', [
              { text: 'Annuler', style: 'cancel' },
              { text: 'Tout effacer', style: 'destructive', onPress: toutEffacer },
            ])
          }>
          <Texte v="fort">Tout effacer et recommencer</Texte>
        </Appui>
        <Texte v="petit" accessibilityRole="link" onPress={() => Linking.openURL('https://storyset.com/people')}>
          People illustrations by Storyset. Photos Unsplash. Adresses © OpenStreetMap.
        </Texte>
      </View>
    </Ecran>
  );
}

function Liste({
  titre,
  icone,
  evenements,
  maintenant,
  detail,
}: {
  titre: string;
  icone: NomIcone;
  evenements: Evenement[];
  maintenant: number;
  detail?: (e: Evenement) => { icone: NomIcone; texte: string };
}) {
  if (evenements.length === 0) return null;
  return (
    <Section titre={titre} icone={icone}>
      <View style={{ gap: 18 }}>
        {evenements.map((e) => (
          <LigneEvenement
            key={e.id}
            evenement={e}
            maintenant={maintenant}
            detail={detail?.(e)}
            onPress={() => router.push({ pathname: '/evenement/[id]', params: { id: e.id } })}
          />
        ))}
      </View>
    </Section>
  );
}

const styles = StyleSheet.create({
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  plus: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: couleurs.blanc,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.violet,
  },
  chiffres: { flexDirection: 'row', gap: 12, marginTop: 24 },
  classement: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
    padding: 22,
    borderRadius: 28,
    backgroundColor: couleurs.lilas,
  },
  chiffre: { flex: 1, gap: 4, padding: 14, borderRadius: 24, backgroundColor: couleurs.brume },
  bas: { marginTop: 40, gap: 16 },
});
