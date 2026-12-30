import { useEffect } from 'react';
import { StyleSheet, useWindowDimensions, View } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';

import { Etoile } from '@/components/dessins';
import { Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';

/** Taille de l'étoile dans l'écran de lancement natif (`imageWidth` dans app.json) : on repart d'elle, sans saut. */
const DEPART = 118;
/** L'étoile est dessinée en grand puis réduite, pour rester nette quand elle grossit. */
const DESSIN = 700;
/** Rayon du plus grand cercle qui tient dans l'étoile, pour une étoile de côté 1. */
const COEUR = 0.127;

/** L'accueil se monte en dessous au même moment : on lui laisse le temps, sinon le début de l'animation saute. */
const ATTENTE = 250;
const ENVOL = 1500;
const FIN = 1950;

/** L'ouverture de l'app : l'étoile tourne, sa petite sœur s'allume, puis elle grossit et laisse place à l'accueil. */
export function Ouverture({ onFin }: { onFin: () => void }) {
  const { width, height } = useWindowDimensions();
  const echelle = useSharedValue(DEPART / DESSIN);
  const angle = useSharedValue(0);
  const petite = useSharedValue(0);
  const nom = useSharedValue(0);
  const voile = useSharedValue(1);

  useEffect(() => {
    const repos = DEPART / DESSIN;
    // De quoi couvrir l'écran jusque dans les coins.
    const plein = (Math.hypot(width, height) / 2 / COEUR / DESSIN) * 1.05;
    const debut = setTimeout(() => {
      echelle.set(
        withSequence(
          withTiming(repos * 0.62, { duration: 220, easing: Easing.out(Easing.quad) }),
          withSpring(repos, { mass: 0.6, damping: 9, stiffness: 190 }),
        ),
      );
      angle.set(withTiming(360, { duration: 760, easing: Easing.out(Easing.cubic) }));
      petite.set(withDelay(320, withSpring(1, { mass: 0.5, damping: 8, stiffness: 220 })));
      nom.set(withDelay(320, withTiming(1, { duration: 280 })));
    }, ATTENTE);

    const envol = setTimeout(() => {
      petite.set(withTiming(0, { duration: 160 }));
      nom.set(withTiming(0, { duration: 160 }));
      angle.set(withTiming(405, { duration: FIN - ENVOL, easing: Easing.in(Easing.quad) }));
      echelle.set(withTiming(plein, { duration: FIN - ENVOL, easing: Easing.in(Easing.cubic) }));
      voile.set(withDelay(FIN - ENVOL, withTiming(0, { duration: 220 })));
    }, ATTENTE + ENVOL);
    const fin = setTimeout(onFin, ATTENTE + FIN + 240);
    return () => {
      clearTimeout(debut);
      clearTimeout(envol);
      clearTimeout(fin);
    };
    // Joué une seule fois, au lancement.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const styleFond = useAnimatedStyle(() => ({ opacity: voile.get() }));
  const styleGrande = useAnimatedStyle(() => ({
    transform: [{ rotate: `${angle.get()}deg` }, { scale: echelle.get() }],
  }));
  const stylePetite = useAnimatedStyle(() => ({
    transform: [{ translateX: 56 }, { translateY: -56 }, { scale: petite.get() }],
  }));
  const styleNom = useAnimatedStyle(() => ({
    opacity: nom.get(),
    transform: [{ translateY: 112 + (1 - nom.get()) * 14 }],
  }));

  return (
    <Animated.View
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[StyleSheet.absoluteFill, { backgroundColor: couleurs.violet }, styleFond]}>
      <View style={styles.centre}>
        <Animated.View style={styleNom}>
          <Texte v="titre" couleur={couleurs.blanc}>
            Stars Party
          </Texte>
        </Animated.View>
      </View>
      <View style={styles.centre}>
        <Animated.View style={stylePetite}>
          <Etoile taille={54} couleur={couleurs.jaune} />
        </Animated.View>
      </View>
      <View style={styles.centre}>
        <Animated.View style={styleGrande}>
          <Etoile taille={DESSIN} couleur={couleurs.blanc} />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  centre: { ...StyleSheet.absoluteFill, alignItems: 'center', justifyContent: 'center' },
});
