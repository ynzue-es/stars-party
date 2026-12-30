import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState, type ReactNode } from 'react';
import { Platform, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, { cubicBezier, FadeInDown } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';

import { Appui } from '@/components/appui';
import { CarteEvenement } from '@/components/carte-evenement';
import { CarteLieu } from '@/components/carte-lieu';
import { Etoile, Logo } from '@/components/dessins';
import { Icone } from '@/components/icone';
import { Tirage } from '@/components/tirage';
import { Bouton, Champ, Texte } from '@/components/ui';
import { DESSINS, type NomDessin } from '@/constants/dessins-categories';
import { illustrations, photos } from '@/constants/images';
import { couleurs, marge } from '@/constants/theme';
import { THEMES } from '@/constants/themes';
import { aNoter, filtrer, lieuxDuJour, visibles, type Filtre } from '@/donnees/calculs';
import { useMagasin, useMaintenant } from '@/donnees/magasin';
import type { Evenement, Theme } from '@/donnees/types';

const FILTRES: { cle: NomDessin; nom: string; image?: keyof typeof illustrations }[] = [
  { cle: 'pourtoi', nom: 'Pour toi' },
  { cle: 'soiree', nom: 'Soirées' },
  { cle: 'repas', nom: 'Repas' },
  { cle: 'boite', nom: 'Boîtes', image: 'boite' },
  { cle: 'pleinair', nom: 'Plein air', image: 'pleinair' },
  { cle: 'apero', nom: 'Apéros', image: 'apero' },
  { cle: 'appart', nom: 'Apparts', image: 'maison' },
  { cle: 'karaoke', nom: 'Karaoké' },
  { cle: 'concert', nom: 'Concerts' },
];

/** Les ambiances, en deux colonnes de hauteurs décalées. Le jaune reste réservé aux repas. */
const AMBIANCES: { theme: Theme; filtre: Filtre; nom: string; fond: string; texte: string; hauteur: number }[][] = [
  [
    { theme: 'boite', filtre: 'boite', nom: 'Danser', fond: couleurs.violet, texte: couleurs.blanc, hauteur: 168 },
    { theme: 'table', filtre: 'repas', nom: 'Manger', fond: couleurs.jaune, texte: couleurs.encre, hauteur: 124 },
    { theme: 'pleinair', filtre: 'pleinair', nom: 'Dehors', fond: couleurs.lilas, texte: couleurs.encre, hauteur: 168 },
  ],
  [
    { theme: 'apero', filtre: 'apero', nom: 'Trinquer', fond: couleurs.mauve, texte: couleurs.encre, hauteur: 124 },
    { theme: 'concert', filtre: 'concert', nom: 'Du live', fond: couleurs.encre, texte: couleurs.blanc, hauteur: 168 },
    { theme: 'karaoke', filtre: 'karaoke', nom: 'Chanter', fond: couleurs.violetFonce, texte: couleurs.blanc, hauteur: 168 },
  ],
];

/** Dépasse un peu sa taille avant de se poser. */
const rebond = {
  transitionProperty: 'transform',
  transitionDuration: 260,
  transitionTimingFunction: cubicBezier(0.3, 1.8, 0.5, 1),
} as const;

const SEMAINE = 7 * 24 * 60 * 60 * 1000;

export default function Explorer() {
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const defilement = useRef<React.ComponentRef<typeof ScrollView>>(null);
  const [filtre, setFiltre] = useState<Filtre>('pourtoi');
  const [recherche, setRecherche] = useState('');
  /** Hauteur du titre : en changeant de catégorie, on revient juste en dessous. */
  const [hautTitre, setHautTitre] = useState(0);

  const evenements = filtrer(visibles(etat, maintenant), filtre, recherche, etat.moi?.envies ?? []);
  const image = FILTRES.find((f) => f.cle === filtre)?.image;
  const [aDonner] = aNoter(etat, maintenant);
  const accueil = filtre === 'pourtoi' && !recherche;

  const choisir = (f: Filtre) => {
    setFiltre(f);
    defilement.current?.scrollTo({ y: hautTitre, animated: false });
  };

  const carte = (e: Evenement, taille: { hauteur: number; largeur?: number; petite?: boolean }) => (
    <CarteEvenement key={e.id} evenement={e} maintenant={maintenant} {...taille} />
  );

  /** Une grande carte, puis deux petites côte à côte, et ainsi de suite. */
  const mosaique = (liste: Evenement[]) => {
    const rangees: ReactNode[] = [];
    for (let i = 0; i < liste.length; ) {
      const paire = rangees.length % 2 === 1 && i + 1 < liste.length;
      rangees.push(
        paire ? (
          <View key={liste[i].id} style={styles.paire}>
            {carte(liste[i], { hauteur: 210, petite: true })}
            {carte(liste[i + 1], { hauteur: 210, petite: true })}
          </View>
        ) : (
          carte(liste[i], { hauteur: rangees.length % 4 === 0 ? 340 : 250 })
        ),
      );
      i += paire ? 2 : 1;
    }
    return <View style={{ gap: 12 }}>{rangees}</View>;
  };

  const [une, ...suite] = evenements;
  const semaine = suite.filter((e) => new Date(e.date).getTime() < maintenant + SEMAINE);
  const repas = suite.filter((e) => e.type === 'repas');
  const lieux = lieuxDuJour(etat, maintenant);

  return (
    // Le cadre commence sous la barre d'état : l'en-tête collé s'arrête donc juste en dessous.
    // Dans le navigateur, ce sont les onglets qui sont en haut.
    <View style={[styles.fond, { paddingTop: Platform.OS === 'web' ? 72 : top }]}>
      <ScrollView
        ref={defilement}
        refreshControl={<Tirage />}
        stickyHeaderIndices={[1]}
        contentInsetAdjustmentBehavior="automatic"
        automaticallyAdjustKeyboardInsets
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 32 }}>
        <View style={styles.entete} onLayout={(evt) => setHautTitre(evt.nativeEvent.layout.height)}>
          <Texte v="titre">On sort où ?</Texte>
          <Logo taille={44} />
        </View>

        <View style={styles.colle}>
          <View style={{ paddingHorizontal: marge }}>
            <Champ
              icone="loupe"
              placeholder="Une soirée, un lieu"
              value={recherche}
              onChangeText={setRecherche}
              returnKeyType="search"
              clearButtonMode="while-editing"
              style={{ minHeight: 50 }}
            />
          </View>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentInsetAdjustmentBehavior="never"
            keyboardShouldPersistTaps="handled"
            style={{ flexGrow: 0 }}
            contentContainerStyle={styles.filtres}>
            {FILTRES.map(({ cle, nom }) => (
              <Appui
                key={cle}
                accessibilityRole="button"
                accessibilityState={{ selected: cle === filtre }}
                onPress={() => choisir(cle)}
                style={styles.filtre}>
                <Animated.View
                  style={[styles.dessin, rebond, { transform: [{ scale: cle === filtre ? 1.08 : 1 }] }]}>
                  <SvgXml width={46} height={46} xml={`<svg viewBox="0 0 100 100">${DESSINS[cle]}</svg>`} />
                </Animated.View>
                <Texte v="fort" couleur={cle === filtre ? couleurs.violet : couleurs.gris} style={{ fontSize: 15 }}>
                  {nom}
                </Texte>
                <Animated.View style={[styles.trait, { transform: [{ scaleX: cle === filtre ? 1 : 0 }] }]} />
              </Appui>
            ))}
          </ScrollView>
        </View>

        <Animated.View key={filtre} entering={FadeInDown.duration(280)} style={styles.contenu}>
          {accueil && aDonner ? (
            <Appui
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/noter/[id]', params: { id: aDonner.id } })}
              style={styles.noter}>
              <Etoile taille={24} couleur={couleurs.jaune} />
              <Texte v="fort" couleur={couleurs.blanc} style={{ flex: 1 }}>
                Note « {aDonner.titre} »
              </Texte>
            </Appui>
          ) : null}

          {accueil && une ? (
            <>
              {carte(une, { hauteur: 360 })}

              <Rayon titre="Ça bouge ce soir">
                {lieux.map((l) => (
                  <CarteLieu key={l.lieu.id} lieu={l} monde={l.monde} largeur={250} />
                ))}
                <Appui accessibilityRole="button" onPress={() => router.push('/lieux')} style={styles.choisirLieu}>
                  <Icone nom="plus" couleur={couleurs.violet} />
                  <Texte v="fort">Dire où je vais</Texte>
                </Appui>
              </Rayon>

              {semaine.length ? (
                <Rayon titre="Cette semaine">
                  {semaine.map((e, i) => carte(e, { hauteur: 210, largeur: i % 3 === 0 ? 230 : 156, petite: true }))}
                </Rayon>
              ) : null}

              <View style={{ gap: 16 }}>
                <Texte v="section">Quelle ambiance ?</Texte>
                <View style={styles.paire}>
                  {AMBIANCES.map((colonne, i) => (
                    <View key={i} style={{ flex: 1, gap: 12 }}>
                      {colonne.map((a) => (
                        <Appui
                          key={a.theme}
                          accessibilityRole="button"
                          onPress={() => choisir(a.filtre)}
                          style={[styles.ambiance, { height: a.hauteur, backgroundColor: a.fond }]}>
                          <Texte v="section" couleur={a.texte} style={{ fontSize: 21 }}>
                            {a.nom}
                          </Texte>
                          <Image
                            source={photos[THEMES[a.theme].photo]}
                            contentFit="cover"
                            accessible={false}
                            style={styles.ambiancePhoto}
                          />
                        </Appui>
                      ))}
                    </View>
                  ))}
                </View>
              </View>

              {repas.length ? (
                <Rayon titre="À table">
                  {repas.map((e) => carte(e, { hauteur: 170, largeur: Math.min(width * 0.74, 320), petite: true }))}
                </Rayon>
              ) : null}

              <BanniereGroupes />

              {suite.length ? (
                <View style={{ gap: 16 }}>
                  <Texte v="section">Tout ce qui arrive</Texte>
                  {mosaique(suite)}
                </View>
              ) : null}
            </>
          ) : (
            <>
              {image ? (
                <View style={styles.theme}>
                  <Image
                    source={illustrations[image]}
                    contentFit="contain"
                    accessible={false}
                    style={styles.themeImage}
                  />
                </View>
              ) : null}
              {mosaique(evenements)}
            </>
          )}

          {evenements.length === 0 ? (
            <View style={{ gap: 12 }}>
              {image ? null : (
                <Image source={illustrations.apero} contentFit="contain" accessible={false} style={styles.videImage} />
              )}
              <Texte v="section">Rien pour l’instant</Texte>
              <Texte couleur={couleurs.gris}>
                {recherche ? 'Essaie un autre mot ou un autre thème.' : 'Et si c’était toi qui lançais le prochain ?'}
              </Texte>
              <Bouton titre="Créer un événement" onPress={() => router.push('/creer')} />
            </View>
          ) : null}
        </Animated.View>
      </ScrollView>
    </View>
  );
}

/** Une rangée qui défile sur le côté, bord à bord. */
function Rayon({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <View style={{ gap: 16 }}>
      <Texte v="section">{titre}</Texte>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        style={{ marginHorizontal: -marge }}
        contentContainerStyle={{ paddingHorizontal: marge, gap: 14 }}>
        {children}
      </ScrollView>
    </View>
  );
}

function BanniereGroupes() {
  return (
    <Appui accessibilityRole="button" onPress={() => router.push('/groupes')} style={styles.banniere}>
      <Texte v="section" style={{ width: '50%' }}>
        Ton groupe est dispo ?
      </Texte>
      <Image source={illustrations.groupes} contentFit="contain" accessible={false} style={styles.banniereImage} />
    </Appui>
  );
}

const styles = StyleSheet.create({
  fond: { flex: 1, backgroundColor: couleurs.blanc },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: marge,
    paddingTop: 12,
    paddingBottom: 8,
  },
  colle: {
    paddingTop: 8,
    backgroundColor: couleurs.blanc,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.trait,
  },
  filtres: { paddingHorizontal: marge, paddingTop: 12, gap: 24 },
  filtre: { alignItems: 'center', gap: 4 },
  dessin: {
    marginVertical: 3,
  },
  trait: {
    alignSelf: 'stretch',
    height: 3,
    marginTop: 5,
    borderRadius: 2,
    backgroundColor: couleurs.violet,
    transitionProperty: 'transform',
    transitionDuration: 220,
  },
  contenu: { gap: 40, paddingHorizontal: marge, paddingTop: 24 },
  paire: { flexDirection: 'row', gap: 12 },
  theme: { backgroundColor: couleurs.lilas, borderRadius: 28, padding: 16 },
  themeImage: { width: '100%', height: 190 },
  noter: {
    flexDirection: 'row',
    gap: 12,
    backgroundColor: couleurs.violet,
    borderRadius: 28,
    paddingHorizontal: 22,
    paddingVertical: 18,
  },
  choisirLieu: {
    width: 150,
    gap: 10,
    padding: 18,
    borderRadius: 28,
    justifyContent: 'center',
    backgroundColor: couleurs.brume,
  },
  ambiance: { padding: 16, borderRadius: 24, overflow: 'hidden' },
  ambiancePhoto: {
    position: 'absolute',
    right: -14,
    bottom: -12,
    width: 92,
    height: 92,
    borderRadius: 16,
    transform: [{ rotate: '18deg' }],
  },
  banniere: {
    height: 156,
    borderRadius: 28,
    backgroundColor: couleurs.lilas,
    paddingHorizontal: 22,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  banniereImage: { position: 'absolute', right: 8, top: 12, width: 160, height: 156 },
  videImage: { width: '100%', height: 220 },
});
