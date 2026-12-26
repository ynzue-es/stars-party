import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';

import { VILLES, type Ville } from '@/constants/themes';

import { creerDemo } from './demo';
import type { Dispo, Etat, Evenement, Message, Moi, Note, Pot, SorteDePot } from './types';

/**
 * Toutes les données de l'app, gardées sur le téléphone.
 * ponytail: un seul bloc JSON réécrit à chaque changement. À remplacer par la base de données : les écrans
 * ne connaissent que `useMagasin`, donc seul ce fichier changera.
 */
const CLE = 'starsparty-v2';

const VIDE: Etat = {
  moi: null,
  personnes: [],
  evenements: [],
  groupes: [],
  dispos: [],
  conversations: [],
  notes: [],
  favoris: [],
};

const nouvelId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** Position proche du centre : l'adresse saisie n'est pas encore convertie en coordonnées. */
function autourDe(ville: string) {
  const centre = VILLES[ville as Ville];
  const ecart = () => (Math.random() - 0.5) * 0.02;
  return { latitude: centre.latitude + ecart(), longitude: centre.longitude + ecart() };
}

type NouvelEvenement = Omit<Evenement, 'id' | 'hote' | 'inscrits' | 'ville' | 'latitude' | 'longitude'>;
type NouvelleDispo = Pick<Dispo, 'groupe' | 'envie' | 'jour' | 'quartier' | 'mot'>;

function useDonnees() {
  const [etat, setEtat] = useState<Etat>(VIDE);
  const [pret, setPret] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(CLE)
      .then((texte) => {
        if (texte) setEtat({ ...VIDE, ...(JSON.parse(texte) as Etat) });
      })
      // Données illisibles : on repart de l'accueil plutôt que de bloquer l'app.
      .catch((erreur) => console.warn('Lecture des données impossible', erreur))
      .finally(() => setPret(true));
  }, []);

  useEffect(() => {
    if (!pret) return;
    AsyncStorage.setItem(CLE, JSON.stringify(etat)).catch((erreur) =>
      console.warn('Enregistrement des données impossible', erreur),
    );
  }, [etat, pret]);

  const surEvenement = (id: string, changer: (e: Evenement) => Evenement) =>
    setEtat((s) => ({ ...s, evenements: s.evenements.map((e) => (e.id === id ? changer(e) : e)) }));

  const message = (texte: string, evenement?: string): Message => ({
    id: nouvelId(),
    par: 'moi',
    texte,
    date: new Date().toISOString(),
    evenement,
  });

  return {
    etat,
    pret,

    demarrer: (profil: Omit<Moi, 'id'>) => setEtat(creerDemo({ ...profil, id: 'moi' })),
    toutEffacer: () => setEtat(VIDE),

    creerEvenement(nouveau: NouvelEvenement) {
      const id = nouvelId();
      setEtat((s) => {
        if (!s.moi) return s;
        const ville = s.moi.ville;
        const evenement: Evenement = { ...nouveau, ...autourDe(ville), id, ville, hote: 'moi', inscrits: [] };
        return { ...s, evenements: [...s.evenements, evenement] };
      });
      return id;
    },
    supprimerEvenement: (id: string) =>
      setEtat((s) => ({
        ...s,
        evenements: s.evenements.filter((e) => e.id !== id),
        conversations: s.conversations.filter((c) => c.evenement !== id),
        favoris: s.favoris.filter((f) => f !== id),
      })),
    rejoindre: (id: string) =>
      surEvenement(id, (e) =>
        e.inscrits.includes('moi') || e.inscrits.length + 1 >= e.places
          ? e
          : { ...e, inscrits: [...e.inscrits, 'moi'] },
      ),
    /** En partant, on libère aussi ce qu'on devait apporter. */
    quitter: (id: string) =>
      surEvenement(id, (e) => ({
        ...e,
        inscrits: e.inscrits.filter((p) => p !== 'moi'),
        apports: e.apports?.map((a) => (a.par === 'moi' ? { ...a, par: undefined } : a)),
        regimes: Object.fromEntries(Object.entries(e.regimes ?? {}).filter(([p]) => p !== 'moi')),
      })),
    basculerFavori: (id: string) =>
      setEtat((s) => ({
        ...s,
        favoris: s.favoris.includes(id) ? s.favoris.filter((f) => f !== id) : [...s.favoris, id],
      })),

    ajouterApport: (id: string, nom: string) =>
      surEvenement(id, (e) => ({ ...e, apports: [...(e.apports ?? []), { id: nouvelId(), nom }] })),
    /** Prend un objet libre, ou le rend si c'était le mien. Celui d'un autre ne bouge pas. */
    basculerApport: (id: string, apport: string) =>
      surEvenement(id, (e) => ({
        ...e,
        apports: e.apports?.map((a) =>
          a.id !== apport || (a.par && a.par !== 'moi') ? a : { ...a, par: a.par ? undefined : 'moi' },
        ),
      })),
    direRegime: (id: string, regime: string) =>
      surEvenement(id, (e) => {
        const autres = Object.fromEntries(Object.entries(e.regimes ?? {}).filter(([p]) => p !== 'moi'));
        return { ...e, regimes: regime ? { ...autres, moi: regime } : autres };
      }),
    donner: (id: string, sorte: SorteDePot, montant: number) =>
      surEvenement(id, (e) => {
        const pot = e[sorte];
        if (!pot) return e;
        const suivant: Pot = { ...pot, dons: [...pot.dons, { id: nouvelId(), par: 'moi', montant }] };
        return { ...e, [sorte]: suivant };
      }),
    retirerDon: (id: string, sorte: SorteDePot, don: string) =>
      surEvenement(id, (e) => {
        const pot = e[sorte];
        if (!pot) return e;
        const suivant: Pot = { ...pot, dons: pot.dons.filter((d) => d.id !== don || d.par !== 'moi') };
        return { ...e, [sorte]: suivant };
      }),

    creerGroupe(nom: string, membres: string[]) {
      const groupe = nouvelId();
      const conversation = nouvelId();
      setEtat((s) => ({
        ...s,
        groupes: [...s.groupes, { id: groupe, nom, membres: [...membres, 'moi'] }],
        conversations: [
          ...s.conversations,
          { id: conversation, titre: nom, membres: [...membres, 'moi'], groupe, messages: [], nonLus: 0 },
        ],
      }));
      return conversation;
    },
    /** Un groupe n'a qu'une annonce à la fois : la nouvelle remplace l'ancienne. */
    publierDispo: (nouvelle: NouvelleDispo) =>
      setEtat((s) => {
        if (!s.moi) return s;
        const dispo: Dispo = { ...nouvelle, ...autourDe(s.moi.ville), id: nouvelId() };
        return { ...s, dispos: [dispo, ...s.dispos.filter((d) => d.groupe !== nouvelle.groupe)] };
      }),
    retirerDispo: (id: string) => setEtat((s) => ({ ...s, dispos: s.dispos.filter((d) => d.id !== id) })),

    /** Ouvre la conversation d'un groupe ou d'un événement, en la créant au besoin. */
    ouvrirConversation(sujet: { groupe: string } | { evenement: string }, premierMessage?: string) {
      const cherche = 'groupe' in sujet ? 'groupe' : 'evenement';
      const cible = 'groupe' in sujet ? sujet.groupe : sujet.evenement;
      const existante = etat.conversations.find((c) => c[cherche] === cible);
      if (existante) return existante.id;

      const groupe = etat.groupes.find((g) => g.id === cible);
      const evenement = etat.evenements.find((e) => e.id === cible);
      const titre = groupe?.nom ?? evenement?.titre ?? 'Conversation';
      const presents = groupe?.membres ?? (evenement ? [evenement.hote, ...evenement.inscrits] : []);
      const id = nouvelId();
      setEtat((s) => ({
        ...s,
        conversations: [
          ...s.conversations,
          {
            id,
            titre,
            membres: [...new Set([...presents, 'moi'])],
            [cherche]: cible,
            messages: premierMessage ? [message(premierMessage)] : [],
            nonLus: 0,
          },
        ],
      }));
      return id;
    },
    envoyer: (conversation: string, texte: string, evenement?: string) =>
      setEtat((s) => ({
        ...s,
        conversations: s.conversations.map((c) =>
          c.id === conversation ? { ...c, messages: [...c.messages, message(texte, evenement)] } : c,
        ),
      })),
    marquerLu: (conversation: string) =>
      setEtat((s) =>
        s.conversations.some((c) => c.id === conversation && c.nonLus > 0)
          ? { ...s, conversations: s.conversations.map((c) => (c.id === conversation ? { ...c, nonLus: 0 } : c)) }
          : s,
      ),

    noter: (note: Omit<Note, 'par'>) =>
      setEtat((s) =>
        s.notes.some((n) => n.evenement === note.evenement && n.par === 'moi')
          ? s
          : { ...s, notes: [{ ...note, par: 'moi' }, ...s.notes] },
      ),
  };
}

const Contexte = createContext<ReturnType<typeof useDonnees> | null>(null);

export function Magasin({ children }: { children: ReactNode }) {
  return <Contexte value={useDonnees()}>{children}</Contexte>;
}

export function useMagasin() {
  const magasin = use(Contexte);
  if (!magasin) throw new Error('useMagasin doit être utilisé sous <Magasin>');
  return magasin;
}

/** Prénom à afficher, « Toi » pour l'utilisateur. */
export function prenom(etat: Etat, id: string) {
  if (id === 'moi') return 'Toi';
  return etat.personnes.find((p) => p.id === id)?.prenom ?? 'Quelqu’un';
}

/** L'heure d'ouverture de l'écran : évite de relire l'horloge à chaque rendu. */
export function useMaintenant() {
  const [maintenant] = useState(() => Date.now());
  return maintenant;
}
