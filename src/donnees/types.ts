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

/** Une photo prise dans la photothèque, copiée dans le dossier de l'app. */
export type PhotoPerso = { fichier: string };
export type Photo = NomPhoto | PhotoPerso;

export type Moi = Personne & { envies: Theme[]; photo?: PhotoPerso };

/** Une adresse, et l'établissement qui s'y trouve s'il y en a un. */
export type Endroit = {
  /** Même identifiant pour tout le monde : c'est ce qui permet de compter qui va au même endroit. */
  lieu?: { id: string; nom: string; theme: Theme };
  adresse: string;
  /** Déduit de l'adresse : ce qu'on montre quand elle n'est pas publique. */
  quartier: string;
  ville: string;
  /** Absentes si l'adresse a été écrite à la main. */
  latitude?: number;
  longitude?: number;
};

/** Un bar, une boîte, un parc… où des gens ont annoncé qu'ils allaient. */
export type Lieu = Endroit & { lieu: NonNullable<Endroit['lieu']> };

/** Quelqu'un qui annonce publiquement aller dans un lieu, un jour donné. */
export type Sortie = { lieu: string; personne: string; jour: string };

export type Apport = { id: string; nom: string; icone?: NomIcone; par?: string };
export type Don = { id: string; par: string; montant: number };
export type Pot = { nom: string; objectif?: number; dons: Don[] };

/** Les trois façons de compter l'argent autour d'un événement. L'app n'encaisse rien. */
export type SorteDePot = 'cadeau' | 'cagnotte' | 'courses';

export type Evenement = Endroit & {
  id: string;
  type: TypeEvenement;
  theme: Theme;
  titre: string;
  photo: Photo;
  /** Date ISO. */
  date: string;
  /** Sur un événement public, l'adresse exacte est montrée à tous. Sinon, seulement aux inscrits. */
  adresseVisible?: boolean;
  /** Étage, code… Toujours réservé aux inscrits. */
  acces?: string;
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
  /** Où le groupe compte aller, s'il a choisi. */
  lieu?: string;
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
  lieux: Lieu[];
  sorties: Sortie[];
  conversations: Conversation[];
  notes: Note[];
  favoris: string[];
};
