import { router, Stack, useLocalSearchParams } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useEffect, useRef, useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  View,
  type ScrollViewInstance,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Appui } from '@/components/appui';
import { Ecran } from '@/components/ecran';
import { Icone } from '@/components/icone';
import { Champ, LigneEvenement, Texte } from '@/components/ui';
import { couleurs, polices } from '@/constants/theme';
import { prenom, useMagasin, useMaintenant } from '@/donnees/magasin';

export default function Conversation() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { etat, envoyer, marquerLu } = useMagasin();
  const maintenant = useMaintenant();
  const { bottom } = useSafeAreaInsets();
  // Sur iPhone, l'en-tête flotte au-dessus des messages. On réserve sa place à la main :
  // avec la marge automatique, aller en bas d'une conversation courte la cachait dessous.
  const enTete = useHeaderHeight();
  const haut = Platform.OS === 'ios' ? enTete : 0;
  const defilement = useRef<ScrollViewInstance>(null);
  const [texte, setTexte] = useState('');
  const conversation = etat.conversations.find((c) => c.id === id);
  const nonLus = conversation?.nonLus ?? 0;

  useEffect(() => {
    if (nonLus) marquerLu(id);
  }, [id, nonLus, marquerLu]);

  if (!conversation) return <Ecran titre="Introuvable" phrase="Cette conversation n’existe plus." />;

  const partir = () => {
    if (!texte.trim()) return;
    envoyer(id, texte.trim());
    setTexte('');
  };

  return (
    <KeyboardAvoidingView behavior="padding" style={styles.fond}>
      <Stack.Screen options={{ title: conversation.titre, headerTitleStyle: { fontFamily: polices.fort } }} />
      <ScrollView
        ref={defilement}
        contentInsetAdjustmentBehavior="never"
        keyboardDismissMode="interactive"
        onContentSizeChange={() => defilement.current?.scrollToEnd({ animated: false })}
        contentContainerStyle={[styles.messages, { paddingTop: haut + 16 }]}>
        <Texte v="petit" style={{ textAlign: 'center' }}>
          {conversation.membres.map((m) => prenom(etat, m)).join(', ')}
        </Texte>
        {conversation.messages.map((m, i) => {
          const mien = m.par === 'moi';
          const suite = conversation.messages[i - 1]?.par === m.par;
          const evenement = etat.evenements.find((e) => e.id === m.evenement);
          return (
            <View key={m.id} style={[styles.message, mien && { alignSelf: 'flex-end' }]}>
              {mien || suite ? null : <Texte v="petit">{prenom(etat, m.par)}</Texte>}
              <View style={[styles.bulle, mien && { backgroundColor: couleurs.violet, alignSelf: 'flex-end' }]}>
                <Texte couleur={mien ? couleurs.blanc : couleurs.encre}>{m.texte}</Texte>
              </View>
              {evenement ? (
                <View style={styles.evenement}>
                  <LigneEvenement
                    evenement={evenement}
                    maintenant={maintenant}
                    onPress={() => router.push({ pathname: '/evenement/[id]', params: { id: evenement.id } })}
                  />
                </View>
              ) : null}
            </View>
          );
        })}
      </ScrollView>
      <View style={[styles.saisie, { paddingBottom: Math.max(bottom, 12) }]}>
        <View style={{ flex: 1 }}>
          <Champ
            placeholder="Ton message"
            value={texte}
            onChangeText={setTexte}
            onSubmitEditing={partir}
            submitBehavior="submit"
            returnKeyType="send"
            maxLength={500}
          />
        </View>
        <Appui
          accessibilityRole="button"
          accessibilityLabel="Envoyer"
          disabled={!texte.trim()}
          onPress={partir}
          style={[styles.envoyer, { opacity: texte.trim() ? 1 : 0.4 }]}>
          <Icone nom="envoyer" couleur={couleurs.blanc} />
        </Appui>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  fond: { flex: 1, backgroundColor: couleurs.blanc },
  messages: { padding: 16, gap: 8 },
  message: { maxWidth: '82%', gap: 4 },
  bulle: {
    alignSelf: 'flex-start',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 22,
    backgroundColor: couleurs.brume,
  },
  evenement: { width: 280, padding: 10, borderRadius: 26, borderWidth: 1, borderColor: couleurs.trait },
  saisie: { flexDirection: 'row', gap: 10, paddingHorizontal: 14, paddingTop: 10 },
  envoyer: {
    width: 56,
    height: 56,
    borderRadius: 28,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: couleurs.violet,
  },
});
