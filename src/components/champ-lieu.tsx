import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Appui } from '@/components/appui';
import { Icone } from '@/components/icone';
import { Champ, Texte } from '@/components/ui';
import { couleurs } from '@/constants/theme';
import { THEMES, VILLES, type Ville } from '@/constants/themes';
import { chercherEndroits } from '@/donnees/adresses';
import { useMagasin } from '@/donnees/magasin';
import type { Endroit } from '@/donnees/types';

/** Un champ qui propose des adresses et des lieux pendant qu'on écrit. */
export function ChampLieu({
  label,
  placeholder,
  valeur,
  onChange,
  lieuxSeulement = false,
}: {
  label?: string;
  placeholder: string;
  valeur: Endroit | null;
  onChange: (endroit: Endroit | null) => void;
  /** Ne propose que des bars, boîtes, restos, parcs… */
  lieuxSeulement?: boolean;
}) {
  const ville = useMagasin().etat.moi?.ville as Ville;
  const [texte, setTexte] = useState('');
  const [trouves, setTrouves] = useState<{ pour: string; endroits: Endroit[]; echec?: boolean } | null>(null);
  const demande = texte.trim();

  useEffect(() => {
    if (demande.length < 3) return;
    const arret = new AbortController();
    const attente = setTimeout(() => {
      chercherEndroits(demande, VILLES[ville], lieuxSeulement, arret.signal)
        .then((endroits) => setTrouves({ pour: demande, endroits }))
        .catch(() => {
          if (!arret.signal.aborted) setTrouves({ pour: demande, endroits: [], echec: true });
        });
    }, 300);
    return () => {
      clearTimeout(attente);
      arret.abort();
    };
  }, [demande, ville, lieuxSeulement]);

  const choisir = (endroit: Endroit) => {
    onChange(endroit);
    setTexte('');
    setTrouves(null);
  };

  if (valeur)
    return (
      <View style={{ gap: 8 }}>
        {label ? <Texte v="fort">{label}</Texte> : null}
        <View style={[styles.ligne, styles.choisi]}>
          <Icone nom={valeur.lieu ? THEMES[valeur.lieu.theme].icone : 'lieu'} couleur={couleurs.violet} />
          <View style={{ flex: 1 }}>
            {valeur.lieu ? <Texte v="fort">{valeur.lieu.nom}</Texte> : null}
            <Texte v={valeur.lieu ? 'petit' : 'fort'}>{valeur.adresse}</Texte>
          </View>
          <Appui accessibilityRole="button" hitSlop={12} onPress={() => onChange(null)}>
            <Texte v="fort" couleur={couleurs.violet}>
              Changer
            </Texte>
          </Appui>
        </View>
      </View>
    );

  const visibles = demande.length >= 3 ? trouves : null;
  return (
    <View>
      <Champ
        icone="lieu"
        label={label}
        placeholder={placeholder}
        value={texte}
        onChangeText={setTexte}
        maxLength={120}
        autoCorrect={false}
        clearButtonMode="while-editing"
      />
      {visibles ? (
        <View style={{ marginTop: 6 }}>
          {visibles.endroits.map((e) => (
            <Appui
              key={`${e.lieu?.id}${e.adresse}`}
              accessibilityRole="button"
              onPress={() => choisir(e)}
              style={[styles.ligne, styles.proposition]}>
              <Icone nom={e.lieu ? THEMES[e.lieu.theme].icone : 'lieu'} taille={22} couleur={couleurs.violet} />
              <View style={{ flex: 1 }}>
                <Texte v="fort" numberOfLines={1}>
                  {e.lieu?.nom ?? e.adresse}
                </Texte>
                {e.lieu ? (
                  <Texte v="petit" numberOfLines={1}>
                    {e.adresse}
                  </Texte>
                ) : null}
              </View>
            </Appui>
          ))}
          {visibles.echec ? <Texte v="petit">Recherche impossible pour l’instant.</Texte> : null}
          {lieuxSeulement ? (
            visibles.endroits.length || visibles.echec ? null : <Texte v="petit">Aucun lieu trouvé.</Texte>
          ) : (
            // Une adresse absente de la carte reste utilisable, mais sans repère.
            <Appui
              accessibilityRole="button"
              onPress={() => choisir({ adresse: demande, quartier: ville, ville })}
              style={[styles.ligne, styles.proposition]}>
              <Icone nom="plus" taille={22} couleur={couleurs.gris} />
              <Texte couleur={couleurs.gris} style={{ flex: 1 }} numberOfLines={1}>
                Garder « {demande} »
              </Texte>
            </Appui>
          )}
          <Texte v="petit" style={{ fontSize: 13, marginTop: 6 }}>
            © OpenStreetMap
          </Texte>
        </View>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  ligne: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  choisi: { minHeight: 56, paddingHorizontal: 20, paddingVertical: 12, borderRadius: 28, backgroundColor: couleurs.lilas },
  proposition: { minHeight: 56, paddingVertical: 8, borderBottomWidth: 1, borderBottomColor: couleurs.trait },
});
