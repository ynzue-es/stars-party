import { router } from 'expo-router';
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Appui } from '@/components/appui';
import { CarteLieu } from '@/components/carte-lieu';
import { Icone } from '@/components/icone';
import { AvatarGroupe, LigneEvenement, Puce, Texte } from '@/components/ui';
import { couleurs, marge, teintes } from '@/constants/theme';
import { THEMES, VILLES, type Ville } from '@/constants/themes';
import { jour, lieuxDuJour, position, prix, visibles } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

type Affiche = 'tout' | 'soiree' | 'repas' | 'groupes';
const AFFICHES: { cle: Affiche; nom: string }[] = [
  { cle: 'tout', nom: 'Tout' },
  { cle: 'soiree', nom: 'Soirées' },
  { cle: 'repas', nom: 'Repas' },
  { cle: 'groupes', nom: 'Groupes' },
];

export default function Carte() {
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const { top, bottom } = useSafeAreaInsets();
  const [affiche, setAffiche] = useState<Affiche>('tout');
  const [choisi, setChoisi] = useState<string | null>(null);

  const evenements = visibles(etat, maintenant).filter((e) => affiche === 'tout' || e.type === affiche);
  const lieux = affiche === 'tout' || affiche === 'groupes' ? lieuxDuJour(etat, maintenant) : [];
  // Un groupe qui a choisi son lieu est compté dedans : pas de second repère.
  const dispos = etat.dispos.filter(
    (d) => !d.lieu && (affiche === 'tout' || affiche === 'groupes') && new Date(d.jour).getTime() > maintenant,
  );
  const lieu = lieux.find((l) => l.lieu.id === choisi);
  const evenement = evenements.find((e) => e.id === choisi);
  const dispo = dispos.find((d) => d.id === choisi);
  const groupe = dispo && etat.groupes.find((g) => g.id === dispo.groupe);

  return (
    <View style={styles.fond}>
      <MapView
        style={StyleSheet.absoluteFill}
        showsPointsOfInterests={false}
        initialRegion={{ ...VILLES[etat.moi?.ville as Ville], latitudeDelta: 0.045, longitudeDelta: 0.045 }}
        onPress={() => setChoisi(null)}>
        {evenements.map((e) => {
          const coordonnees = position(e, 'moi');
          return coordonnees ? (
          <Marker
            key={e.id}
            coordinate={coordonnees}
            accessibilityLabel={`${e.titre}, ${prix(e)}`}
            onPress={(evt) => {
              evt.stopPropagation();
              setChoisi(e.id);
            }}>
            <View
              style={[
                styles.repere,
                {
                  backgroundColor: e.id === choisi ? couleurs.encre : teintes[e.type].fond,
                },
              ]}>
              <Texte
                v="fort"
                allowFontScaling={false}
                couleur={e.id === choisi ? couleurs.blanc : teintes[e.type].texte}
                style={{ fontSize: 15 }}>
                {prix(e)}
              </Texte>
            </View>
          </Marker>
          ) : null;
        })}
        {lieux.map((l) =>
          l.latitude === undefined || l.longitude === undefined ? null : (
            <Marker
              key={l.lieu.id}
              coordinate={{ latitude: l.latitude, longitude: l.longitude }}
              // Au-dessus du repère d'un événement qui se passerait au même endroit.
              centerOffset={{ x: 0, y: -40 }}
              accessibilityLabel={`${l.lieu.nom}, ${l.monde.length} personnes ce soir`}
              onPress={(evt) => {
                evt.stopPropagation();
                setChoisi(l.lieu.id);
              }}>
              <View style={[styles.repere, styles.ligne, { gap: 6, backgroundColor: couleurs.encre }]}>
                <Icone nom="groupe" taille={18} couleur={couleurs.blanc} />
                <Texte v="fort" allowFontScaling={false} couleur={couleurs.blanc} style={{ fontSize: 15 }}>
                  {l.monde.length}
                </Texte>
              </View>
            </Marker>
          ),
        )}
        {dispos.map((d) => (
          <Marker
            key={d.id}
            coordinate={d}
            accessibilityLabel="Groupe dispo"
            onPress={(evt) => {
              evt.stopPropagation();
              setChoisi(d.id);
            }}>
            <View style={[styles.repere, { backgroundColor: d.id === choisi ? couleurs.mauve : couleurs.blanc }]}>
              <Icone nom="groupe" taille={20} />
            </View>
          </Marker>
        ))}
      </MapView>

      <View style={[styles.filtres, { top: top + 8 }]}>
        {AFFICHES.map(({ cle, nom }) => (
          <Puce key={cle} titre={nom} active={cle === affiche} onPress={() => setAffiche(cle)} />
        ))}
      </View>

      {lieu ? (
        <View style={[styles.fiche, { bottom: Math.max(bottom, 84) + 12 }]}>
          <CarteLieu lieu={lieu} monde={lieu.monde} />
        </View>
      ) : null}
      {evenement ? (
        <View style={[styles.fiche, { bottom: Math.max(bottom, 84) + 12 }]}>
          <LigneEvenement
            evenement={evenement}
            maintenant={maintenant}
            onPress={() => router.push({ pathname: '/evenement/[id]', params: { id: evenement.id } })}
          />
        </View>
      ) : null}
      {dispo && groupe ? (
        <Appui
          accessibilityRole="button"
          onPress={() => router.push('/groupes')}
          style={[styles.fiche, styles.ligne, { bottom: Math.max(bottom, 84) + 12 }]}>
          <AvatarGroupe noms={groupe.membres.map((m) => prenom(etat, m))} taille={60} />
          <View style={{ flex: 1 }}>
            <Texte v="fort">{groupe.nom}</Texte>
            <Texte v="petit">
              {THEMES[dispo.envie].nom}, {jour(dispo.jour, maintenant).toLowerCase()}
            </Texte>
          </View>
        </Appui>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  fond: { flex: 1, backgroundColor: couleurs.brume },
  filtres: { position: 'absolute', left: marge, right: marge, flexDirection: 'row', gap: 8 },
  repere: {
    minHeight: 36,
    minWidth: 44,
    paddingHorizontal: 12,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: couleurs.blanc,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fiche: {
    position: 'absolute',
    left: 14,
    right: 14,
    padding: 12,
    borderRadius: 28,
    backgroundColor: couleurs.blanc,
    boxShadow: '0 6px 24px rgba(60, 20, 110, 0.22)',
  },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 14 },
});
