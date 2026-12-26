import { Tabs } from 'expo-router/js-tabs';
import { StyleSheet, View } from 'react-native';

import { Etoile } from '@/components/dessins';
import { Icone, type NomIcone } from '@/components/icone';
import { couleurs } from '@/constants/theme';

const ONGLETS: { name: string; title: string; icone: NomIcone }[] = [
  { name: 'index', title: 'Explorer', icone: 'explorer' },
  { name: 'carte', title: 'Carte', icone: 'carte' },
  { name: 'creer', title: 'Créer', icone: 'creer' },
  { name: 'messages', title: 'Messages', icone: 'messages' },
  { name: 'profil', title: 'Profil', icone: 'profil' },
];

/** Icônes seules, avec une petite étoile sous l'onglet actif. Le titre reste lu par les lecteurs d'écran. */
export default function Onglets() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: couleurs.violet,
        tabBarInactiveTintColor: couleurs.encre,
        tabBarStyle: styles.barre,
        tabBarIconStyle: styles.zone,
      }}>
      {ONGLETS.map(({ name, title, icone }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarAccessibilityLabel: title,
            tabBarIcon: ({ color, focused }) =>
              name === 'creer' ? (
                <View style={styles.creer}>
                  <Icone nom={icone} taille={26} couleur={couleurs.blanc} />
                </View>
              ) : (
                <View style={styles.onglet}>
                  <Icone nom={icone} couleur={color} />
                  <View style={{ opacity: focused ? 1 : 0 }}>
                    <Etoile taille={11} />
                  </View>
                </View>
              ),
          }}
        />
      ))}
    </Tabs>
  );
}

const styles = StyleSheet.create({
  barre: { backgroundColor: couleurs.blanc, borderTopWidth: 0, elevation: 0, shadowOpacity: 0 },
  zone: { width: 48, height: 48 },
  onglet: { alignItems: 'center', gap: 3 },
  creer: {
    width: 46,
    height: 46,
    borderRadius: 23,
    backgroundColor: couleurs.violet,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
