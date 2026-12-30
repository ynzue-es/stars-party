import DateTimePicker from '@react-native-community/datetimepicker';
import { Image } from 'expo-image';
import { Redirect, router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { ChampLieu } from '@/components/champ-lieu';
import { Ecran } from '@/components/ecran';
import { Icone } from '@/components/icone';
import { Bouton, Champ, ChampAjout, Compteur, Option, Puce, Section, Texte } from '@/components/ui';
import { photos, type NomPhoto } from '@/constants/images';
import { couleurs, marge } from '@/constants/theme';
import { THEMES, TYPES } from '@/constants/themes';
import { useMagasin, useMaintenant } from '@/donnees/magasin';
import { choisirPhoto, source } from '@/donnees/photos';
import type { Apport, Endroit, Photo, PhotoPerso, Theme, TypeEvenement } from '@/donnees/types';

const SUGGESTIONS: Record<TypeEvenement, Omit<Apport, 'id'>[]> = {
  soiree: [
    { nom: 'Glaçons', icone: 'glacons' },
    { nom: 'Enceinte', icone: 'enceinte' },
    { nom: 'Softs', icone: 'softs' },
    { nom: 'Gobelets', icone: 'gobelets' },
    { nom: 'Pizzas', icone: 'pizzas' },
    { nom: 'Jeux', icone: 'jeux' },
    { nom: 'Guirlande', icone: 'guirlande' },
    { nom: 'Ballons', icone: 'ballons' },
  ],
  repas: [
    { nom: 'Entrée', icone: 'couverts' },
    { nom: 'Plat', icone: 'pizzas' },
    { nom: 'Dessert', icone: 'gateau' },
    { nom: 'Boissons', icone: 'softs' },
    { nom: 'Pain', icone: 'panier' },
  ],
};

export default function Nouveau() {
  const params = useLocalSearchParams<{ type: string }>();
  // L'adresse peut venir d'un lien externe : on n'accepte que les deux types connus.
  if (params.type !== 'soiree' && params.type !== 'repas') return <Redirect href="/creer" />;
  return <Formulaire depart={params.type} />;
}

function Formulaire({ depart }: { depart: TypeEvenement }) {
  const { creerEvenement } = useMagasin();
  const maintenant = useMaintenant();

  const [type, setType] = useState(depart);
  const [theme, setTheme] = useState<Theme>(TYPES[depart].themes[0]);
  const [titre, setTitre] = useState('');
  const [photo, setPhoto] = useState<Photo>(THEMES[TYPES[depart].themes[0]].photo);
  const [date, setDate] = useState(() => {
    const d = new Date(maintenant + 7 * 86400000);
    d.setHours(20, 0, 0, 0);
    return d;
  });
  const [perso, setPerso] = useState<PhotoPerso | null>(null);
  const [endroit, setEndroit] = useState<Endroit | null>(null);
  const [acces, setAcces] = useState('');
  /** Tant qu'on n'y touche pas : visible pour un bar ou une boîte, cachée pour une adresse. */
  const [montrer, setMontrer] = useState<boolean | null>(null);
  const [places, setPlaces] = useState(depart === 'repas' ? 8 : 20);

  const [prive, setPrive] = useState(true);
  const [payant, setPayant] = useState(false);
  const [prix, setPrix] = useState(5);
  const [avecApports, setAvecApports] = useState(true);
  const [apports, setApports] = useState<string[]>([]);
  const [avecCadeau, setAvecCadeau] = useState(false);
  const [cadeau, setCadeau] = useState('');
  const [objectif, setObjectif] = useState(100);
  const [avecCagnotte, setAvecCagnotte] = useState(false);
  const [avecRegimes, setAvecRegimes] = useState(true);
  const [avecCourses, setAvecCourses] = useState(false);
  const [groupesBienvenus, setGroupesBienvenus] = useState(false);

  const soiree = type === 'soiree';
  const futur = date.getTime() > maintenant;
  const manque = [
    !titre.trim() && 'son nom',
    !futur && 'une date à venir',
    !endroit && 'le lieu',
    soiree && avecCadeau && !cadeau.trim() && 'le cadeau',
  ].filter(Boolean);

  const adresseVisible = montrer ?? Boolean(endroit?.lieu);
  const personnels = apports.filter((nom) => !SUGGESTIONS[type].some((s) => s.nom === nom));

  const choisirTheme = (t: Theme) => {
    setTheme(t);
    // Changer d'ambiance ne remplace pas une photo choisie par l'hôte.
    if (photo !== perso) setPhoto(THEMES[t].photo);
  };

  const prendrePhoto = async () => {
    try {
      const choisie = await choisirPhoto([4, 3]);
      if (!choisie) return;
      setPerso(choisie);
      setPhoto(choisie);
    } catch {
      Alert.alert('Photo illisible', 'Essaie avec une autre photo.');
    }
  };

  const ajouterObjet = (nom: string) => {
    if (!apports.some((a) => a.toLowerCase() === nom.toLowerCase())) setApports([...apports, nom]);
  };

  const publier = () => {
    if (!endroit) return;
    const id = creerEvenement({
      ...endroit,
      type,
      theme,
      titre: titre.trim(),
      photo,
      date: date.toISOString(),
      adresseVisible: !prive && adresseVisible,
      acces: acces.trim() || undefined,
      places,
      prive,
      prix: payant ? prix : 0,
      // Un événement privé n'est montré à personne d'autre : les groupes dispo ne le verraient pas.
      groupesBienvenus: soiree && !prive && groupesBienvenus,
      apports: avecApports
        ? apports.map((nom) => ({ id: nom, nom, icone: SUGGESTIONS[type].find((s) => s.nom === nom)?.icone }))
        : undefined,
      regimes: !soiree && avecRegimes ? {} : undefined,
      cadeau: soiree && avecCadeau ? { nom: cadeau.trim(), objectif, dons: [] } : undefined,
      cagnotte: soiree && avecCagnotte ? { nom: 'La cagnotte', dons: [] } : undefined,
      courses: !soiree && avecCourses ? { nom: 'Les courses', dons: [] } : undefined,
    });
    // On quitte le formulaire : revenir en arrière ne doit pas republier.
    router.dismissTo('/creer');
    router.push({ pathname: '/evenement/[id]', params: { id } });
  };

  return (
    <Ecran
      titre={soiree ? 'Ta soirée' : 'Ton repas'}
      pied={
        <>
          {manque.length ? <Texte v="petit">Il manque {manque.join(', ')}.</Texte> : null}
          <Bouton
            titre={soiree ? 'Publier la soirée' : 'Publier le repas'}
            inactif={manque.length > 0}
            onPress={publier}
          />
        </>
      }>
      <View style={styles.types}>
        {(['soiree', 'repas'] as const).map((t) => (
          <Puce
            key={t}
            titre={t === 'soiree' ? 'Soirée' : 'Repas'}
            icone={t === 'soiree' ? 'apero' : 'couverts'}
            active={t === type}
            onPress={() => {
              if (t === type) return;
              setType(t);
              setApports([]);
              setPlaces(t === 'repas' ? 8 : 20);
              choisirTheme(TYPES[t].themes[0]);
            }}
          />
        ))}
      </View>

      <View style={styles.champs}>
        <Champ
          label="Son nom"
          placeholder={soiree ? 'Les 25 ans de Karim' : 'Raclette du dimanche'}
          value={titre}
          onChangeText={setTitre}
          maxLength={50}
        />

        {soiree ? (
          <View style={{ gap: 10 }}>
            <Texte v="fort">L’ambiance</Texte>
            <View style={styles.puces}>
              {TYPES.soiree.themes.map((t) => (
                <Puce
                  key={t}
                  titre={THEMES[t].nom}
                  icone={THEMES[t].icone}
                  active={t === theme}
                  onPress={() => choisirTheme(t)}
                />
              ))}
            </View>
          </View>
        ) : null}

        <View style={{ gap: 10 }}>
          <Texte v="fort">La photo</Texte>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentInsetAdjustmentBehavior="never"
            style={{ marginHorizontal: -marge }}
            contentContainerStyle={{ paddingHorizontal: marge, gap: 10 }}>
            <Appui
              accessibilityRole="button"
              accessibilityLabel="Mettre ma photo"
              accessibilityState={{ selected: perso !== null && photo === perso }}
              onPress={prendrePhoto}
              style={[styles.photo, perso !== null && photo === perso && { borderColor: couleurs.violet }]}>
              {perso ? (
                <Image source={source(perso)} contentFit="cover" style={{ flex: 1, borderRadius: 18 }} />
              ) : (
                <View style={styles.maPhoto}>
                  <Icone nom="plus" couleur={couleurs.violet} />
                  <Texte v="petit" couleur={couleurs.violet}>
                    Ta photo
                  </Texte>
                </View>
              )}
            </Appui>
            {(Object.keys(photos) as NomPhoto[])
              .sort((a, b) => Number(b === THEMES[theme].photo) - Number(a === THEMES[theme].photo))
              .map((nom) => (
                <Appui
                  key={nom}
                  accessibilityRole="button"
                  accessibilityLabel={`Photo ${nom}`}
                  accessibilityState={{ selected: nom === photo }}
                  onPress={() => setPhoto(nom)}
                  style={[styles.photo, nom === photo && { borderColor: couleurs.violet }]}>
                  <Image source={photos[nom]} contentFit="cover" style={{ flex: 1, borderRadius: 18 }} />
                </Appui>
              ))}
          </ScrollView>
        </View>
      </View>

      <Section type={type} titre="Quand et où" icone="lieu">
        <View style={{ gap: 20 }}>
          {/* ponytail: affichage compact propre à iOS. Sur Android, ce composant ouvre une fenêtre : à revoir à ce moment-là. */}
          <View style={styles.date}>
            <Texte v="fort" style={{ flex: 1 }}>
              Quand
            </Texte>
            <DateTimePicker
              value={date}
              mode="datetime"
              display="compact"
              locale="fr-FR"
              minuteInterval={15}
              minimumDate={new Date(maintenant)}
              accentColor={couleurs.violet}
              onValueChange={(_, choisie) => setDate(choisie)}
            />
          </View>

          <ChampLieu label="Où" placeholder="Une adresse, un bar, une boîte" valeur={endroit} onChange={setEndroit} />
          {endroit ? (
            <Champ
              icone="maison"
              placeholder="Étage, code (inscrits seulement)"
              value={acces}
              onChangeText={setAcces}
              maxLength={80}
            />
          ) : null}
          <View>
            <Option
              icone="cadenas"
              titre="Privé"
              phrase={prive ? 'Seuls tes invités le voient' : 'Tout le monde peut le voir'}
              active={prive}
              onChange={setPrive}
            />
            {prive ? null : (
              <Option
                icone="lieu"
                titre="Montrer l’adresse"
                phrase={adresseVisible ? 'Visible par tous' : 'Les autres ne voient que le quartier'}
                active={adresseVisible}
                onChange={setMontrer}
              />
            )}
          </View>
          <Compteur label={soiree ? 'Places' : 'Couverts'} valeur={places} onChange={setPlaces} min={2} max={200} />
        </View>
      </Section>

      <Section type={type} titre="Les options" icone="plus">
        <Option icone="ticket" titre="Participation" phrase="À régler sur place" active={payant} onChange={setPayant}>
          <Compteur label="Par personne" valeur={prix} onChange={setPrix} min={1} max={100} suffixe=" €" />
        </Option>
        <Option
          icone="panier"
          titre={soiree ? 'On ramène' : 'Qui prépare quoi'}
          active={avecApports}
          onChange={setAvecApports}>
          <View style={styles.puces}>
            {SUGGESTIONS[type].map(({ nom, icone }) => (
              <Puce
                key={nom}
                titre={nom}
                icone={icone}
                active={apports.includes(nom)}
                onPress={() => setApports(apports.includes(nom) ? apports.filter((a) => a !== nom) : [...apports, nom])}
              />
            ))}
            {personnels.map((nom) => (
              <Puce
                key={nom}
                titre={nom}
                icone="panier"
                active
                onPress={() => setApports(apports.filter((a) => a !== nom))}
              />
            ))}
          </View>
          <ChampAjout placeholder="Autre chose" onAjout={ajouterObjet} />
        </Option>
        {soiree ? (
          <>
            <Option icone="cadeau" titre="Cadeau commun" active={avecCadeau} onChange={setAvecCadeau}>
              <Champ placeholder="Le cadeau, et pour qui" value={cadeau} onChangeText={setCadeau} maxLength={50} />
              <Compteur
                label="Objectif"
                valeur={objectif}
                onChange={setObjectif}
                pas={10}
                min={10}
                max={2000}
                suffixe=" €"
              />
            </Option>
            <Option icone="cagnotte" titre="Cagnotte" active={avecCagnotte} onChange={setAvecCagnotte} />
            {prive ? null : (
              <Option
                icone="groupe"
                titre="Groupes bienvenus"
                active={groupesBienvenus}
                onChange={setGroupesBienvenus}
              />
            )}
          </>
        ) : (
          <>
            <Option icone="attention" titre="Allergies et régimes" active={avecRegimes} onChange={setAvecRegimes} />
            <Option icone="ticket" titre="Partage des courses" active={avecCourses} onChange={setAvecCourses} />
          </>
        )}
      </Section>
    </Ecran>
  );
}

const styles = StyleSheet.create({
  types: { flexDirection: 'row', gap: 10, marginTop: 16 },
  champs: { gap: 24, marginTop: 24 },
  puces: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  photo: { width: 112, height: 112, padding: 3, borderRadius: 24, borderWidth: 3, borderColor: 'transparent' },
  maPhoto: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
    backgroundColor: couleurs.lilas,
  },
  date: { flexDirection: 'row', alignItems: 'center' },
});
