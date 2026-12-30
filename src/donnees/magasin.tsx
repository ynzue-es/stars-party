import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, use, useEffect, useState, type ReactNode } from 'react';
import { AppState } from 'react-native';

import { VILLES, type Ville } from '@/constants/themes';

import { memeJour } from './calculs';
import { creerDemo } from './demo';
import { effacerPhotos } from './photos';
import type { Dispo, Endroit, Etat, Evenement, Lieu, Message, Moi, Note, PhotoPerso, Pot, SorteDePot } from './types';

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
  lieux: [],
  sorties: [],
  conversations: [],
  notes: [],
  favoris: [],
};

const nouvelId = () => `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;

/** Position proche du centre, pour un groupe qui n'a pas dit où il allait. */
function autourDe(ville: string) {
  const centre = VILLES[ville as Ville];
  const ecart = () => (Math.random() - 0.5) * 0.02;
  return { latitude: centre.latitude + ecart(), longitude: centre.longitude + ecart() };
}

type NouvelEvenement = Omit<Evenement, 'id' | 'hote' | 'inscrits'>;
type NouvelleDispo = Pick<Dispo, 'groupe' | 'envie' | 'jour' | 'mot'> & { ou: Lieu | null };

export const estLieu = (e: Endroit | null): e is Lieu => Boolean(e?.lieu);

/** Fait connaître un lieu à l'app, une seule fois. */
const avecLieu = (lieux: Lieu[], { lieu, adresse, quartier, ville, latitude, longitude }: Lieu): Lieu[] =>
  lieux.some((l) => l.lieu.id === lieu.id)
    ? lieux
    : [...lieux, { lieu, adresse, quartier, ville, latitude, longitude }];

function useDonnees() {
  const [etat, setEtat] = useState<Etat>(VIDE);
  const [pret, setPret] = useState(false);
  const [maintenant, setMaintenant] = useState(() => Date.now());

  // En revenant dans l'app, « ce soir » et les événements terminés doivent être à jour.
  useEffect(() => {
    const ecoute = AppState.addEventListener('change', (s) => s === 'active' && setMaintenant(Date.now()));
    return () => ecoute.remove();
  }, []);

  useEffect(() => {
    AsyncStorage.getItem(CLE)
      .then((texte) => {
        if (!texte) return;
        const lu = { ...VIDE, ...(JSON.parse(texte) as Partial<Etat>) };
        // Données d'avant les lieux : on ajoute ceux de la démo sans toucher au reste.
        const { lieux, sorties } = lu.moi && !lu.lieux.length ? creerDemo(lu.moi) : lu;
        setEtat({ ...lu, lieux, sorties });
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
    maintenant,
    /**
     * ponytail: tout est sur le téléphone, donc seule l'heure change : les événements terminés s'en vont.
     * L'appel au serveur viendra ici, à la place de l'attente.
     */
    async rafraichir() {
      await new Promise((suite) => setTimeout(suite, 700));
      setMaintenant(Date.now());
    },

    demarrer: (profil: Omit<Moi, 'id'>) => setEtat(creerDemo({ ...profil, id: 'moi' })),
    toutEffacer() {
      effacerPhotos();
      setEtat(VIDE);
    },
    changerPhoto: (photo: PhotoPerso) => setEtat((s) => (s.moi ? { ...s, moi: { ...s.moi, photo } } : s)),

    ajouterLieu: (lieu: Lieu) => setEtat((s) => ({ ...s, lieux: avecLieu(s.lieux, lieu) })),
    /** Annonce qu'on va dans ce lieu ce jour-là, ou qu'on n'y va plus. */
    basculerSortie: (lieu: string, jour: string) =>
      setEtat((s) => {
        const autres = s.sorties.filter((x) => x.lieu !== lieu || x.personne !== 'moi' || !memeJour(x.jour, jour));
        return {
          ...s,
          sorties: autres.length < s.sorties.length ? autres : [...autres, { lieu, personne: 'moi', jour }],
        };
      }),

    creerEvenement(nouveau: NouvelEvenement) {
      const id = nouvelId();
      setEtat((s) => {
        if (!s.moi) return s;
        const evenement: Evenement = { ...nouveau, id, hote: 'moi', inscrits: [] };
        return {
          ...s,
          evenements: [...s.evenements, evenement],
          // Un événement privé ou à l'adresse cachée ne doit pas faire apparaître son lieu.
          lieux: !nouveau.prive && nouveau.adresseVisible && estLieu(nouveau) ? avecLieu(s.lieux, nouveau) : s.lieux,
        };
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

    /** L'hôte ajoute un besoin, à prendre. Un invité ajoute ce qu'il ramène lui-même. */
    ajouterApport: (id: string, nom: string) =>
      surEvenement(id, (e) => ({
        ...e,
        apports: [...(e.apports ?? []), { id: nouvelId(), nom, par: e.hote === 'moi' ? undefined : 'moi' }],
      })),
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
    publierDispo: ({ ou, ...nouvelle }: NouvelleDispo) =>
      setEtat((s) => {
        if (!s.moi) return s;
        const centre = autourDe(s.moi.ville);
        const dispo: Dispo = {
          ...nouvelle,
          id: nouvelId(),
          quartier: ou?.lieu.nom ?? s.moi.ville,
          lieu: ou?.lieu.id,
          latitude: ou?.latitude ?? centre.latitude,
          longitude: ou?.longitude ?? centre.longitude,
        };
        return { ...s, lieux: ou ? avecLieu(s.lieux, ou) : s.lieux, dispos: [dispo, ...s.dispos.filter((d) => d.groupe !== nouvelle.groupe)] };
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

/** L'heure de référence, commune à tous les écrans : elle avance au retour dans l'app ou en tirant vers le bas. */
export const useMaintenant = () => useMagasin().maintenant;
