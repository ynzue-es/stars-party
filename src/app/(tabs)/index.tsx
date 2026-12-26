import { StyleSheet, View } from 'react-native';

import { Logo } from '@/components/dessins';
import { Ecran } from '@/components/ecran';

export default function Explorer() {
  return (
    <Ecran titre="On sort où ?" phrase="Les soirées et les repas près de toi arriveront ici.">
      <View style={styles.logo}>
        <Logo taille={220} />
      </View>
    </Ecran>
  );
}

const styles = StyleSheet.create({ logo: { alignItems: 'center', marginTop: 90 } });
