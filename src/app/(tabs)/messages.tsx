import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Ecran } from '@/components/ecran';
import { Icone } from '@/components/icone';
import { AvatarGroupe, Bouton, Texte } from '@/components/ui';
import { illustrations } from '@/constants/images';
import { couleurs } from '@/constants/theme';
import { heure, jour } from '@/donnees/calculs';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

export default function Messages() {
  const { etat } = useMagasin();
  const maintenant = useMaintenant();
  const conversations = [...etat.conversations].sort((a, b) =>
    (b.messages.at(-1)?.date ?? '9').localeCompare(a.messages.at(-1)?.date ?? '9'),
  );

  const quand = (date: string) => {
    const j = jour(date, maintenant);
    return j === "Aujourd'hui" ? heure(date) : j;
  };

  return (
    <Ecran tirage>
      <View style={styles.entete}>
        <Texte v="titre">Messages</Texte>
        <Appui
          accessibilityRole="button"
          accessibilityLabel="Créer un groupe"
          onPress={() => router.push('/groupes/nouveau')}
          style={styles.plus}>
          <Icone nom="plus" taille={26} />
        </Appui>
      </View>

      <View style={{ marginTop: 14 }}>
        {conversations.map((c) => {
          const dernier = c.messages.at(-1);
          return (
            <Appui
              key={c.id}
              accessibilityRole="button"
              onPress={() => router.push({ pathname: '/conversation/[id]', params: { id: c.id } })}
              style={styles.ligne}>
              <AvatarGroupe noms={c.membres.map((m) => prenom(etat, m))} taille={56} />
              <View style={{ flex: 1 }}>
                <Texte v="fort" numberOfLines={1}>
                  {c.titre}
                </Texte>
                <Texte v="petit" numberOfLines={1}>
                  {dernier ? `${prenom(etat, dernier.par)} : ${dernier.texte}` : 'Dis bonjour au groupe'}
                </Texte>
              </View>
              <View style={{ alignItems: 'flex-end', gap: 4 }}>
                {dernier ? <Texte v="petit">{quand(dernier.date)}</Texte> : null}
                {c.nonLus ? (
                  <View accessible accessibilityLabel={`${c.nonLus} non lus`} style={styles.nonLus}>
                    <Texte v="fort" couleur={couleurs.blanc} style={{ fontSize: 14, lineHeight: 18 }}>
                      {c.nonLus}
                    </Texte>
                  </View>
                ) : null}
              </View>
            </Appui>
          );
        })}
      </View>

      {conversations.length === 0 ? (
        <View style={{ gap: 12 }}>
          <Image source={illustrations.messages} contentFit="contain" accessible={false} style={styles.image} />
          <Texte v="section">Pas encore de message</Texte>
          <Texte couleur={couleurs.gris}>Crée un groupe avec les gens avec qui tu sors.</Texte>
          <Bouton titre="Créer un groupe" onPress={() => router.push('/groupes/nouveau')} />
        </View>
      ) : null}
    </Ecran>
  );
}

const styles = StyleSheet.create({
  entete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  plus: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.lilas,
  },
  ligne: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: couleurs.trait,
  },
  nonLus: {
    minWidth: 24,
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: couleurs.violet,
  },
  image: { width: '100%', height: 240 },
});
