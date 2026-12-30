import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Coeur } from '@/components/coeur';
import { Pile, Texte } from '@/components/ui';
import { arrondis, couleurs, polices, teintes } from '@/constants/theme';
import { heure, jour, ou, presents, prix } from '@/donnees/calculs';
import { prenom, useMagasin } from '@/donnees/magasin';
import { source } from '@/donnees/photos';
import type { Evenement } from '@/donnees/types';

/** La carte de l'accueil : tout est posé sur la photo. En petit, on garde le nom, le jour et le prix. */
export function CarteEvenement({
  evenement: e,
  maintenant,
  hauteur,
  largeur,
  petite = false,
}: {
  evenement: Evenement;
  maintenant: number;
  hauteur: number;
  /** Toute la place disponible par défaut. */
  largeur?: number;
  petite?: boolean;
}) {
  const { etat, basculerFavori } = useMagasin();
  const n = presents(e);
  const quand = jour(e.date, maintenant);
  return (
    <Appui
      accessibilityRole="button"
      // Pour VoiceOver, la carte est un seul élément : le cœur devient une action de la carte.
      accessibilityActions={[
        { name: 'favori', label: etat.favoris.includes(e.id) ? 'Retirer des favoris' : 'Ajouter aux favoris' },
      ]}
      onAccessibilityAction={() => basculerFavori(e.id)}
      onPress={() => router.push({ pathname: '/evenement/[id]', params: { id: e.id } })}
      style={[
        styles.carte,
        { height: hauteur, borderRadius: petite ? 24 : arrondis.carte },
        largeur ? { width: largeur } : petite && { flex: 1 },
      ]}>
      <Image source={source(e.photo)} contentFit="cover" accessible={false} style={StyleSheet.absoluteFill} />
      <View style={[StyleSheet.absoluteFill, styles.voile]} />

      {/* La même étiquette que sur le plan : sa couleur dit soirée ou repas. */}
      <View style={[styles.prix, { backgroundColor: teintes[e.type].fond }, petite && styles.prixPetit]}>
        <Texte v="fort" couleur={teintes[e.type].texte} style={petite && { fontSize: 15, lineHeight: 20 }}>
          {prix(e)}
        </Texte>
      </View>

      <View style={[styles.coeur, petite && { top: 8, right: 8 }]}>
        <Coeur id={e.id} surPhoto />
      </View>

      <View style={{ padding: petite ? 14 : 20, gap: petite ? 2 : 4 }}>
        <Texte couleur={couleurs.blanc} numberOfLines={2} style={petite ? styles.titrePetit : styles.titre}>
          {e.titre}
        </Texte>
        <Texte v={petite ? 'petit' : 'corps'} couleur={couleurs.blanc} numberOfLines={1}>
          {petite ? quand : `${quand}, ${heure(e.date)} · ${ou(e, 'moi')}`}
        </Texte>
        {petite ? null : (
          <View style={styles.monde}>
            <Pile
              noms={[e.hote, ...e.inscrits].map((p) => (p === 'moi' ? (etat.moi?.prenom ?? '') : prenom(etat, p)))}
            />
            <Texte v="petit" couleur={couleurs.blanc}>
              {n > 1 ? `${n} y vont` : 'Sois le premier'}
            </Texte>
          </View>
        )}
      </View>
    </Appui>
  );
}

const styles = StyleSheet.create({
  carte: { overflow: 'hidden', justifyContent: 'flex-end', backgroundColor: couleurs.encre },
  /** Assombrit seulement le bas : le texte blanc reste lisible même sur une photo claire. */
  voile: {
    experimental_backgroundImage:
      'linear-gradient(to bottom, rgba(20, 8, 36, 0) 30%, rgba(20, 8, 36, 0.62) 62%, rgba(20, 8, 36, 0.9) 100%)',
  },
  titre: { fontFamily: polices.titre, fontSize: 28, lineHeight: 32 },
  titrePetit: { fontFamily: polices.titre, fontSize: 18, lineHeight: 22 },
  monde: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 8 },
  prix: { position: 'absolute', top: 16, left: 16, paddingHorizontal: 14, paddingVertical: 4, borderRadius: 16 },
  coeur: { position: 'absolute', top: 12, right: 12 },
  prixPetit: { top: 12, left: 12, paddingHorizontal: 10 },
});
