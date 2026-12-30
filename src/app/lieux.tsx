import { Image } from 'expo-image';
import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { CarteLieu } from '@/components/carte-lieu';
import { ChampLieu } from '@/components/champ-lieu';
import { Ecran } from '@/components/ecran';
import { Texte } from '@/components/ui';
import { illustrations } from '@/constants/images';
import { lieuxDuJour } from '@/donnees/calculs';
import { estLieu, useMagasin, useMaintenant } from '@/donnees/magasin';

/** Choisir où l'on va, ou suivre le mouvement. */
export default function Lieux() {
  const { etat, ajouterLieu } = useMagasin();
  const maintenant = useMaintenant();
  const lieux = lieuxDuJour(etat, maintenant);

  return (
    <Ecran tirage titre="Tu vas où ce soir ?" phrase="Dis où tu vas, et vois qui y sera.">
      <View style={{ marginTop: 22 }}>
        <ChampLieu
          placeholder="Un bar, une boîte, un parc"
          lieuxSeulement
          valeur={null}
          onChange={(endroit) => {
            if (!estLieu(endroit)) return;
            ajouterLieu(endroit);
            router.push({ pathname: '/lieu/[id]', params: { id: endroit.lieu.id } });
          }}
        />
      </View>
      {lieux.length ? (
        <View style={{ gap: 14, marginTop: 32 }}>
          <Texte v="section">Ça bouge ce soir</Texte>
          {lieux.map((l) => (
            <CarteLieu key={l.lieu.id} lieu={l} monde={l.monde} />
          ))}
        </View>
      ) : (
        <Image source={illustrations.apero} contentFit="contain" accessible={false} style={styles.vide} />
      )}
    </Ecran>
  );
}

const styles = StyleSheet.create({ vide: { width: '100%', height: 240, marginTop: 32 } });
