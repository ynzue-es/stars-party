import { Urbanist_500Medium } from '@expo-google-fonts/urbanist/500Medium';
import { Urbanist_700Bold } from '@expo-google-fonts/urbanist/700Bold';
import { Urbanist_800ExtraBold } from '@expo-google-fonts/urbanist/800ExtraBold';
import { useFonts } from 'expo-font';
import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect, useState } from 'react';
import { useReducedMotion } from 'react-native-reanimated';

import { Ouverture } from '@/components/ouverture';
import { couleurs } from '@/constants/theme';
import { Magasin, useMagasin } from '@/donnees/magasin';

SplashScreen.preventAutoHideAsync();

export default function Racine() {
  return (
    <Magasin>
      <Navigation />
    </Magasin>
  );
}

function Navigation() {
  const { etat, pret: donneesPretes } = useMagasin();
  const [chargees, erreur] = useFonts({ Urbanist_500Medium, Urbanist_700Bold, Urbanist_800ExtraBold });
  // Si une police échoue, on ouvre quand même l'app avec celle du système.
  const pret = donneesPretes && (chargees || erreur !== null);

  const [ouverture, setOuverture] = useState(!useReducedMotion());

  useEffect(() => {
    if (pret) SplashScreen.hideAsync();
  }, [pret]);

  if (!pret) return null;

  const inscrit = etat.moi !== null;

  return (
    <>
      <StatusBar style={ouverture ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          title: '',
          headerShadowVisible: false,
          headerBackButtonDisplayMode: 'minimal',
          headerTintColor: couleurs.encre,
          contentStyle: { backgroundColor: couleurs.blanc },
        }}>
        <Stack.Protected guard={!inscrit}>
          <Stack.Screen name="bienvenue" options={{ headerShown: false }} />
          <Stack.Screen name="inscription" />
        </Stack.Protected>
        <Stack.Protected guard={inscrit}>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="nouveau/[type]" />
          <Stack.Screen name="evenement/[id]" />
          <Stack.Screen name="confirme/[id]" options={{ headerShown: false, presentation: 'fullScreenModal' }} />
          <Stack.Screen name="inviter/[id]" />
          <Stack.Screen name="argent/[id]" />
          <Stack.Screen name="noter/[id]" />
          <Stack.Screen name="groupes/index" />
          <Stack.Screen name="groupes/publier" />
          <Stack.Screen name="groupes/nouveau" />
          <Stack.Screen name="lieux" />
          <Stack.Screen name="lieu/[id]" />
          <Stack.Screen name="conversation/[id]" />
          <Stack.Screen name="hote/[id]" />
          <Stack.Screen name="classement" />
        </Stack.Protected>
      </Stack>
      {ouverture ? <Ouverture onFin={() => setOuverture(false)} /> : null}
    </>
  );
}
