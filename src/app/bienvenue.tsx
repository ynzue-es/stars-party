import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useRef, useState } from 'react';
import { ScrollView, StyleSheet, useWindowDimensions, View, type ScrollViewInstance } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Etoile } from '@/components/dessins';
import { Bouton, Pied, Texte } from '@/components/ui';
import { illustrations } from '@/constants/images';
import { couleurs } from '@/constants/theme';

const PAGES = [
  {
    image: illustrations.maison,
    titre: 'Trouve ta soirée ou ton repas',
    phrase: 'Entre amis, en boîte ou chez l’habitant, près de chez toi.',
  },
  {
    image: illustrations.fiesta,
    titre: 'Organise sans courir après tout le monde',
    phrase: 'Chacun voit ce qu’il ramène, ce qu’il reste à prévoir et qui vient.',
  },
  {
    image: illustrations.groupes,
    titre: 'Rien de prévu ? Ton groupe est dispo',
    phrase: 'Dites que vous sortez ce soir, un autre groupe vous rejoint.',
  },
] as const;

export default function Bienvenue() {
  const { width } = useWindowDimensions();
  const { top } = useSafeAreaInsets();
  const defilement = useRef<ScrollViewInstance>(null);
  const [page, setPage] = useState(0);
  const derniere = page === PAGES.length - 1;

  return (
    <View style={styles.fond}>
      <ScrollView
        ref={defilement}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        contentInsetAdjustmentBehavior="never"
        onMomentumScrollEnd={(e) => setPage(Math.round(e.nativeEvent.contentOffset.x / width))}>
        {PAGES.map(({ image, titre, phrase }) => (
          <View key={titre} style={{ width }}>
            <View style={[styles.scene, { paddingTop: top + 16 }]}>
              <View style={styles.etoile}>
                <Etoile taille={width * 1.25} couleur={couleurs.blanc} />
              </View>
              <Image source={image} contentFit="contain" accessible={false} style={styles.image} />
            </View>
            <View style={styles.texte}>
              <Texte v="titre">{titre}</Texte>
              <Texte couleur={couleurs.gris} style={{ fontSize: 19, lineHeight: 27 }}>
                {phrase}
              </Texte>
            </View>
          </View>
        ))}
      </ScrollView>
      <View style={styles.reperes} accessible accessibilityLabel={`Page ${page + 1} sur ${PAGES.length}`}>
        {PAGES.map(({ titre }, i) => (
          <Etoile key={titre} taille={16} couleur={i === page ? couleurs.violet : couleurs.eteint} />
        ))}
      </View>
      <Pied>
        <Bouton
          titre={derniere ? 'C’est parti' : 'Continuer'}
          onPress={() => {
            if (derniere) return router.push('/inscription');
            defilement.current?.scrollTo({ x: width * (page + 1), animated: true });
            setPage(page + 1);
          }}
        />
        {derniere ? null : <Bouton titre="Passer" genre="lilas" onPress={() => router.push('/inscription')} />}
      </Pied>
    </View>
  );
}

const styles = StyleSheet.create({
  fond: { flex: 1, backgroundColor: couleurs.blanc },
  scene: {
    flex: 1,
    backgroundColor: couleurs.lilas,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  etoile: { position: 'absolute', right: '-45%', top: '6%' },
  image: { width: '100%', height: '82%' },
  texte: { paddingHorizontal: 28, paddingTop: 26, gap: 12, minHeight: 210 },
  reperes: { flexDirection: 'row', justifyContent: 'center', gap: 8, paddingVertical: 8 },
});
