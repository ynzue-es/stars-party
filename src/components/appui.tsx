import { Pressable, type PressableProps, type StyleProp, type ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';

const PressableAnime = Animated.createAnimatedComponent(Pressable);
const ressort = { mass: 0.4, damping: 14, stiffness: 320 };

/** Tout ce qui se touche passe par ici : la surface s'enfonce sous le doigt, puis revient. */
export function Appui({
  style,
  onPressIn,
  onPressOut,
  ...reste
}: Omit<PressableProps, 'style'> & { style?: StyleProp<ViewStyle> }) {
  const echelle = useSharedValue(1);
  const anime = useAnimatedStyle(() => ({ transform: [{ scale: echelle.get() }] }));
  return (
    <PressableAnime
      {...reste}
      onPressIn={(evt) => {
        echelle.set(withSpring(0.95, ressort));
        onPressIn?.(evt);
      }}
      onPressOut={(evt) => {
        echelle.set(withSpring(1, ressort));
        onPressOut?.(evt);
      }}
      style={[style, anime]}
    />
  );
}
