import type { NomIcone } from '@/components/icone';
import type { NomPhoto } from '@/constants/images';

export type TypeEvenement = 'soiree' | 'repas';
export type Theme = 'appart' | 'boite' | 'karaoke' | 'apero' | 'pleinair' | 'concert' | 'table';

/** Ce qu'un hôte a organisé avant les événements présents dans l'app. */
export type Bilan = { evenements: number; notes: number; somme: number };

export type Personne = {
  id: string;
  prenom: string;
  ville: string;
  bilan?: Record<TypeEvenement, Bilan>;
};

export type Moi = Personne & { envies: Theme[] };

export type Apport = { id: string; nom: string; icone?: NomIcone; par?: string };
export type Don = { id: string; par: string; montant: number };
export type Pot = { nom: string; objectif?: number; dons: Don[] };

/** Les trois façons de compter l'argent autour d'un événement. L'app n'encaisse rien. */
export type SorteDePot = 'cadeau' | 'cagnotte' | 'courses';

export type Evenement = {
  id: string;
  type: TypeEvenement;
  theme: Theme;
  titre: string;
  photo: NomPhoto;
  /** Date ISO. */
  date: string;
  ville: string;
  /** Visible par tous. */
  quartier: string;
  /** Visible seulement par l'hôte et les inscrits. */
  adresse: string;
  latitude: number;
  longitude: number;
  hote: string;
  prive: boolean;
  prix: number;
  places: number;
  inscrits: string[];
  apports?: Apport[];
  /** Régimes et allergies, par personne. */
  regimes?: Record<string, string>;
  groupesBienvenus: boolean;
} & Partial<Record<SorteDePot, Pot>>;

export type Groupe = { id: string; nom: string; membres: string[] };

/** Un groupe qui annonce qu'il sort, sans événement organisé. */
export type Dispo = {
  id: string;
  groupe: string;
  envie: Theme;
  /** Date ISO. */
  jour: string;
  quartier: string;
  latitude: number;
  longitude: number;
  mot: string;
};

export type Message = { id: string; par: string; texte: string; date: string; evenement?: string };

export type Conversation = {
  id: string;
  titre: string;
  membres: string[];
  groupe?: string;
  evenement?: string;
  messages: Message[];
  nonLus: number;
};

export type Note = {
  evenement: string;
  hote: string;
  type: TypeEvenement;
  par: string;
  etoiles: number;
  tops: string[];
  mot: string;
};

export type Etat = {
  moi: Moi | null;
  personnes: Personne[];
  evenements: Evenement[];
  groupes: Groupe[];
  dispos: Dispo[];
  conversations: Conversation[];
  notes: Note[];
  favoris: string[];
};
