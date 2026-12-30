import { Image } from 'expo-image';
import { useRef, useState, type ReactNode } from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
  type StyleProp,
  type TextInputInstance,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Appui } from '@/components/appui';
import { EtoileNote } from '@/components/dessins';
import { Icone, type NomIcone } from '@/components/icone';
import { arrondis, couleurs, marge, polices, teintes } from '@/constants/theme';
import { jour, ou } from '@/donnees/calculs';
import { source } from '@/donnees/photos';
import type { Evenement, PhotoPerso, TypeEvenement } from '@/donnees/types';

type Variante = 'titre' | 'section' | 'fort' | 'corps' | 'petit';

/** Tout le texte de l'app passe par ici. */
export function Texte({
  v = 'corps',
  couleur,
  style,
  ...reste
}: TextProps & { v?: Variante; couleur?: string; style?: StyleProp<TextStyle> }) {
  return (
    <Text
      accessibilityRole={v === 'titre' || v === 'section' ? 'header' : undefined}
      style={[textes[v], couleur ? { color: couleur } : null, style]}
      {...reste}
    />
  );
}

export function Bouton({
  titre,
  onPress,
  genre = 'violet',
  inactif = false,
  style,
}: {
  titre: string;
  onPress: () => void;
  genre?: 'violet' | 'encre' | 'lilas' | 'blanc';
  inactif?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const [fond, texte] = {
    violet: [couleurs.violet, couleurs.blanc],
    encre: [couleurs.encre, couleurs.blanc],
    lilas: [couleurs.lilas, couleurs.encre],
    blanc: [couleurs.blanc, couleurs.violet],
  }[genre];
  return (
    <Appui
      accessibilityRole="button"
      accessibilityState={{ disabled: inactif }}
      disabled={inactif}
      onPress={onPress}
      style={[s.bouton, { backgroundColor: fond, opacity: inactif ? 0.4 : 1 }, style]}>
      <Text style={[s.boutonTexte, { color: texte }]}>{titre}</Text>
    </Appui>
  );
}

/**
 * Une partie d'écran, séparée de la précédente par une bande pleine largeur.
 * L'icône permet de la retrouver sans lire.
 */
export function Section({
  titre,
  icone,
  type = 'soiree',
  children,
}: {
  titre: string;
  icone: NomIcone;
  /** Donne sa couleur à l'icône. */
  type?: TypeEvenement;
  children: ReactNode;
}) {
  return (
    <View>
      <View style={s.bande} />
      <View style={[s.ligne, { marginBottom: 16 }]}>
        <View style={[s.pastille, type === 'repas' && { backgroundColor: couleurs.jaune }]}>
          <Icone nom={icone} taille={22} couleur={type === 'repas' ? couleurs.encre : couleurs.violet} />
        </View>
        <Texte v="section" style={{ flex: 1 }}>
          {titre}
        </Texte>
      </View>
      {children}
    </View>
  );
}

/** Une information courte, avec l'icône qui dit de quoi il s'agit. */
export function Info({
  icone,
  texte,
  couleur = couleurs.gris,
  style,
}: {
  icone: NomIcone;
  texte: string;
  couleur?: string;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <View style={[s.info, style]}>
      <Icone nom={icone} taille={19} couleur={couleur} />
      <Texte v="petit" couleur={couleur} numberOfLines={1} style={{ flexShrink: 1 }}>
        {texte}
      </Texte>
    </View>
  );
}

/** Zone fixe en bas d'écran, pour l'action principale. */
export function Pied({ children }: { children: ReactNode }) {
  const { bottom } = useSafeAreaInsets();
  return <View style={[s.pied, { paddingBottom: Math.max(bottom, 16) }]}>{children}</View>;
}

export function Puce({
  titre,
  icone,
  active,
  onPress,
}: {
  titre: string;
  icone?: NomIcone;
  active: boolean;
  onPress: () => void;
}) {
  const couleur = active ? couleurs.blanc : couleurs.encre;
  return (
    <Appui
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      onPress={onPress}
      style={[s.puce, active && { backgroundColor: couleurs.violet }]}>
      {icone ? <Icone nom={icone} taille={20} couleur={couleur} /> : null}
      <Text style={[s.puceTexte, { color: couleur }]}>{titre}</Text>
    </Appui>
  );
}

export function Champ({ label, icone, style, ...reste }: TextInputProps & { label?: string; icone?: NomIcone }) {
  const saisie = useRef<TextInputInstance>(null);
  return (
    <View style={{ gap: 8 }}>
      {/* Toucher l'étiquette ouvre le clavier. Elle est déjà lue avec le champ, donc cachée aux lecteurs d'écran. */}
      {label ? (
        <Texte v="fort" accessibilityElementsHidden onPress={() => saisie.current?.focus()}>
          {label}
        </Texte>
      ) : null}
      <TextInput
        ref={saisie}
        accessibilityLabel={label ?? reste.placeholder}
        placeholderTextColor={couleurs.gris}
        selectionColor={couleurs.violet}
        style={[s.champ, icone && { paddingLeft: 54 }, style]}
        {...reste}
      />
      {icone ? (
        <View pointerEvents="none" style={s.champIcone}>
          <Icone nom={icone} taille={22} couleur={couleurs.gris} />
        </View>
      ) : null}
    </View>
  );
}

/** Un champ pour allonger une liste : on valide au clavier ou avec le bouton. */
export function ChampAjout({ placeholder, onAjout }: { placeholder: string; onAjout: (texte: string) => void }) {
  const [texte, setTexte] = useState('');
  const vide = !texte.trim();
  const ajouter = () => {
    if (vide) return;
    onAjout(texte.trim());
    setTexte('');
  };
  return (
    <View style={s.ligne}>
      <View style={{ flex: 1 }}>
        <Champ
          placeholder={placeholder}
          value={texte}
          onChangeText={setTexte}
          onSubmitEditing={ajouter}
          submitBehavior="submit"
          returnKeyType="done"
          maxLength={40}
        />
      </View>
      <Appui
        accessibilityRole="button"
        accessibilityLabel="Ajouter"
        disabled={vide}
        onPress={ajouter}
        style={[s.ajout, vide && { opacity: 0.4 }]}>
        <Icone nom="plus" couleur={couleurs.blanc} />
      </Appui>
    </View>
  );
}

/** Une option à activer, avec son réglage en dessous quand elle est allumée. */
export function Option({
  titre,
  icone,
  phrase,
  active,
  onChange,
  children,
}: {
  titre: string;
  icone: NomIcone;
  phrase?: string;
  active: boolean;
  onChange: (active: boolean) => void;
  children?: ReactNode;
}) {
  return (
    <View style={s.option}>
      <View style={s.ligne}>
        <Icone nom={icone} couleur={active ? couleurs.violet : couleurs.encre} />
        <View style={{ flex: 1 }}>
          <Texte v="fort">{titre}</Texte>
          {phrase ? <Texte v="petit">{phrase}</Texte> : null}
        </View>
        <Switch
          accessibilityLabel={titre}
          value={active}
          onValueChange={onChange}
          trackColor={{ true: couleurs.violet }}
        />
      </View>
      {active ? children : null}
    </View>
  );
}

export function Compteur({
  label,
  valeur,
  onChange,
  pas = 1,
  min = 0,
  max = 500,
  suffixe = '',
}: {
  label: string;
  valeur: number;
  onChange: (valeur: number) => void;
  pas?: number;
  min?: number;
  max?: number;
  suffixe?: string;
}) {
  const bouton = (signe: '−' | '+', cible: number) => (
    <Appui
      accessibilityRole="button"
      accessibilityLabel={`${signe === '+' ? 'Augmenter' : 'Réduire'} : ${label}`}
      disabled={cible < min || cible > max}
      onPress={() => onChange(cible)}
      style={[s.rond, { opacity: cible < min || cible > max ? 0.35 : 1 }]}>
      <Text style={s.signe}>{signe}</Text>
    </Appui>
  );
  return (
    <View style={s.ligne}>
      <Texte v="fort" style={{ flex: 1 }}>
        {label}
      </Texte>
      {bouton('−', valeur - pas)}
      <Texte v="fort" style={s.valeur}>
        {valeur}
        {suffixe}
      </Texte>
      {bouton('+', valeur + pas)}
    </View>
  );
}

const TEINTES = [
  [couleurs.violet, couleurs.blanc],
  [couleurs.mauve, couleurs.encre],
  [couleurs.lilas, couleurs.encre],
  [couleurs.encre, couleurs.blanc],
] as const;

export function Avatar({
  nom,
  taille = 44,
  teinte,
  photo,
}: {
  nom: string;
  taille?: number;
  teinte?: number;
  photo?: PhotoPerso;
}) {
  const [fond, texte] = TEINTES[(teinte ?? nom.charCodeAt(0)) % TEINTES.length];
  if (photo)
    return (
      <Image
        source={source(photo)}
        contentFit="cover"
        accessible={false}
        style={{ width: taille, height: taille, borderRadius: taille / 2 }}
      />
    );
  return (
    // L'initiale ne dit rien de plus que le prénom affiché à côté.
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[s.avatar, { width: taille, height: taille, borderRadius: taille / 2, backgroundColor: fond }]}>
      <Text allowFontScaling={false} style={{ fontFamily: polices.titre, fontSize: taille * 0.42, color: texte }}>
        {nom.charAt(0)}
      </Text>
    </View>
  );
}

/** Jusqu'à quatre membres, en mosaïque. */
export function AvatarGroupe({ noms, taille = 48 }: { noms: string[]; taille?: number }) {
  const cote = (taille - 3) / 2;
  return (
    <View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={{ width: taille, height: taille, flexDirection: 'row', flexWrap: 'wrap', gap: 3 }}>
      {noms.slice(0, 4).map((nom, i) => (
        <View
          key={i}
          style={[s.avatar, { width: cote, height: cote, borderRadius: cote * 0.32, backgroundColor: TEINTES[i][0] }]}>
          <Text
            allowFontScaling={false}
            style={{ fontFamily: polices.titre, fontSize: cote * 0.5, color: TEINTES[i][1] }}>
            {nom.charAt(0)}
          </Text>
        </View>
      ))}
    </View>
  );
}

/** Quelques visages qui se chevauchent. */
export function Pile({ noms }: { noms: string[] }) {
  return (
    <View style={{ flexDirection: 'row', paddingRight: 8 }}>
      {noms.slice(0, 4).map((nom, i) => (
        <View key={i} style={s.tete}>
          <Avatar nom={nom} taille={30} teinte={i + 1} />
        </View>
      ))}
    </View>
  );
}

export function Etoiles({ note, taille = 18 }: { note: number; taille?: number }) {
  return (
    <View accessible accessibilityLabel={`${note} étoiles sur 5`} style={{ flexDirection: 'row', gap: 3 }}>
      {[1, 2, 3, 4, 5].map((n) => (
        <EtoileNote key={n} taille={taille} couleur={n <= Math.round(note) ? couleurs.jaune : couleurs.eteint} />
      ))}
    </View>
  );
}

/** La version en ligne, pour les listes. */
export function LigneEvenement({
  evenement,
  maintenant,
  detail,
  onPress,
}: {
  evenement: Evenement;
  maintenant: number;
  /** Remplace le lieu, par exemple par ce qu'on doit ramener. */
  detail?: { icone: NomIcone; texte: string };
  onPress: () => void;
}) {
  return (
    <Appui
      accessibilityRole="button"
      onPress={onPress}
      style={[s.ligne, { gap: 14 }]}>
      <View>
        <Image source={source(evenement.photo)} contentFit="cover" accessible={false} style={s.vignette} />
        <View style={[s.type, { backgroundColor: teintes[evenement.type].fond }]}>
          <Icone
            nom={evenement.type === 'repas' ? 'couverts' : 'ballons'}
            taille={16}
            couleur={teintes[evenement.type].texte}
          />
        </View>
      </View>
      <View style={{ flex: 1, gap: 2 }}>
        <Texte v="fort" numberOfLines={1}>
          {evenement.titre}
        </Texte>
        <Info icone="date" texte={jour(evenement.date, maintenant)} />
        <Info icone={detail?.icone ?? 'lieu'} texte={detail?.texte ?? ou(evenement, 'moi')} />
      </View>
    </Appui>
  );
}

const textes = StyleSheet.create({
  titre: { fontFamily: polices.titre, fontSize: 36, lineHeight: 40, color: couleurs.encre },
  section: { fontFamily: polices.titre, fontSize: 24, lineHeight: 29, color: couleurs.encre },
  fort: { fontFamily: polices.fort, fontSize: 18, lineHeight: 24, color: couleurs.encre },
  corps: { fontFamily: polices.texte, fontSize: 17, lineHeight: 24, color: couleurs.encre },
  petit: { fontFamily: polices.texte, fontSize: 16, lineHeight: 22, color: couleurs.gris },
});

const s = StyleSheet.create({
  bouton: {
    minHeight: 56,
    borderRadius: arrondis.bouton,
    paddingHorizontal: 22,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  boutonTexte: { fontFamily: polices.titre, fontSize: 18, textAlign: 'center' },
  pied: { paddingHorizontal: marge, paddingTop: 12, gap: 10, backgroundColor: couleurs.blanc },
  puce: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 18,
    borderRadius: 22,
    backgroundColor: couleurs.brume,
  },
  puceTexte: { fontFamily: polices.fort, fontSize: 16 },
  champ: {
    minHeight: 56,
    borderRadius: 28,
    paddingHorizontal: 22,
    backgroundColor: couleurs.brume,
    fontFamily: polices.texte,
    fontSize: 17,
    color: couleurs.encre,
  },
  option: { gap: 14, paddingVertical: 14, borderBottomWidth: 1, borderBottomColor: couleurs.trait },
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rond: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.lilas,
  },
  signe: { fontFamily: polices.titre, fontSize: 22, color: couleurs.encre },
  valeur: { minWidth: 58, textAlign: 'center' },
  avatar: { alignItems: 'center', justifyContent: 'center' },
  vignette: { width: 84, height: 84, borderRadius: 22 },
  ajout: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.violet,
  },
  tete: { marginRight: -8, borderRadius: 40, borderWidth: 2, borderColor: couleurs.blanc },
  type: {
    position: 'absolute',
    right: -5,
    bottom: -5,
    width: 30,
    height: 30,
    borderRadius: 15,
    borderWidth: 2,
    borderColor: couleurs.blanc,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bande: { height: 10, marginHorizontal: -marge, marginTop: 32, marginBottom: 26, backgroundColor: couleurs.brume },
  pastille: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.lilas,
  },
  info: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  champIcone: { position: 'absolute', left: 20, bottom: 0, height: 56, justifyContent: 'center' },
});
