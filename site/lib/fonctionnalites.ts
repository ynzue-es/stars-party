/**
 * Les pages qui expliquent l’app, une par grande idée. Chaque bloc pose une explication à côté d’une capture réelle
 * (public/captures, prises sur les données de démonstration).
 */
import type { NomIcone } from "@app/icones";

import type { NomIllustration } from "@/components/illustration";

export type Capture = { nom: string; alt: string };
export type Bloc = { titre: string; texte: string; points?: [NomIcone, string][]; capture: Capture };
export type Fonctionnalite = {
  slug: string;
  icone: NomIcone;
  /** Jaune pour un repas, violet pour le reste, comme dans l’app. */
  teinte: "violet" | "jaune";
  titre: string;
  /** 155 caractères au plus. */
  description: string;
  accroche: string;
  /** En haut de la page. */
  dessin: NomIllustration;
  /** Sur la page qui les présente toutes. */
  capture: Capture;
  blocs: Bloc[];
};

export const FONCTIONNALITES: Fonctionnalite[] = [
  {
    slug: "organiser-une-soiree",
    icone: "ballons",
    teinte: "violet",
    titre: "Organise ta soirée",
    description: "Crée ta soirée dans Stars Party : invités, liste de ce que chacun ramène, cadeau commun et cagnotte, au même endroit.",
    accroche: "Qui vient, qui ramène quoi, qui participe au cadeau. Tout le monde regarde la même page.",
    dessin: "fiesta-jaune",
    capture: { nom: "creer", alt: "Le choix entre une soirée et un repas" },
    blocs: [
      {
        titre: "Fini les six paquets de chips",
        texte: "Tu coches ce qu’il faut, chacun prend une ligne. Ce qui reste libre se voit tout de suite.",
        points: [["plus", "Libre : tu touches, c’est pour toi"], ["ok", "Pris : le prénom s’affiche à côté"], ["panier", "Chacun peut ajouter autre chose"]],
        capture: { nom: "inventaire", alt: "Glaçons, enceinte, softs : qui ramène quoi" },
      },
      {
        titre: "Un cadeau à plusieurs",
        texte: "Tu fixes un objectif, et chacun indique ce qu’il a mis. Les étoiles se remplissent au fur et à mesure.",
        points: [["cadeau", "Un cadeau, avec un objectif"], ["cagnotte", "Une cagnotte, pour le reste"], ["profil", "L’argent se règle entre vous"]],
        capture: { nom: "cadeau", alt: "Le cadeau commun, 75 euros réunis sur 150" },
      },
      {
        titre: "Une conversation par soirée",
        texte: "Les questions restent avec la soirée, pas perdues dans ton groupe de famille.",
        capture: { nom: "messages", alt: "La conversation d’un groupe autour d’une crémaillère" },
      },
    ],
  },
  {
    slug: "organiser-un-repas",
    icone: "couverts",
    teinte: "jaune",
    titre: "Invite à ta table",
    description: "Organise un repas entre amis : qui prépare quoi, allergies et régimes, couverts à table et partage des courses.",
    accroche: "Raclette, tacos ou grande tablée : chacun prépare quelque chose, et personne ne paie tout.",
    dessin: "barbecue",
    capture: { nom: "fiche", alt: "La fiche d’une raclette entre amis" },
    blocs: [
      {
        titre: "Tu n’actives que ce qui sert",
        texte: "Un dîner à quatre n’a pas besoin des mêmes réglages qu’une tablée de vingt.",
        points: [["couverts", "Qui prépare quoi, de l’entrée au dessert"], ["attention", "Allergies et régimes de chacun"], ["ticket", "Partage des courses, par personne"], ["cadenas", "Sur invitation, ou ouvert à tous"]],
        capture: { nom: "options", alt: "Les options d’un repas" },
      },
      {
        titre: "Ta place est gardée",
        texte: "Une fois inscrit, tu vois l’adresse exacte et ce qu’il reste à préparer.",
        capture: { nom: "confirme", alt: "À table, ta place est gardée" },
      },
    ],
  },
  {
    slug: "groupes-dispo",
    icone: "groupe",
    teinte: "violet",
    titre: "Ton groupe est dispo",
    description: "Rien de prévu ce soir ? Indiquez que votre groupe est dispo sur Stars Party, un autre groupe vous rejoint.",
    accroche: "Pas de soirée prévue, juste envie de sortir. Vous le dites, un autre groupe vous suit.",
    dessin: "groupes-jaune",
    capture: { nom: "groupes", alt: "Un groupe dispo qui cherche du monde pour danser" },
    blocs: [
      {
        titre: "Trois choix, et c’est en ligne",
        texte: "Qui sort, pour faire quoi, et quand. Rien d’autre à préparer.",
        points: [["groupe", "Ton groupe"], ["boule", "Boîte, apéro, karaoké, concert"], ["date", "Ce soir, demain ou après-demain"]],
        capture: { nom: "dispo", alt: "Le formulaire pour dire que son groupe est dispo" },
      },
      {
        titre: "Visibles sur la carte",
        texte: "Les groupes dispo apparaissent à côté des soirées et des repas du quartier.",
        capture: { nom: "carte", alt: "La carte avec les groupes dispo" },
      },
    ],
  },
  {
    slug: "trouver-une-soiree",
    icone: "loupe",
    teinte: "violet",
    titre: "Trouve où sortir",
    description: "Trouve une soirée ou un repas près de chez toi avec Stars Party : par envie, sur la carte, et avec les notes des hôtes.",
    accroche: "Par envie ou sur la carte, tu vois d’un coup d’œil ce qui se passe autour de toi.",
    dessin: "verre-jaune",
    capture: { nom: "accueil", alt: "L’accueil de l’app" },
    blocs: [
      {
        titre: "Violet, une soirée. Jaune, un repas.",
        texte: "Le prix est écrit sur la carte. Tu sais où tu vas avant de toucher.",
        capture: { nom: "carte", alt: "La carte de Lyon avec les soirées et les repas" },
      },
      {
        titre: "Tu sais chez qui tu vas",
        texte: "Après chaque événement, les invités donnent leur note et disent ce qui était top.",
        points: [["ok", "Seules les personnes venues peuvent noter"], ["etoile", "De une à cinq étoiles"]],
        capture: { nom: "noter", alt: "La note donnée après un repas" },
      },
      {
        titre: "Un classement par ville",
        texte: "Il faut cinq événements pour y entrer : une seule bonne note ne suffit pas.",
        capture: { nom: "classement", alt: "Le podium des hôtes de Lyon" },
      },
    ],
  },
];

export const fonctionnalite = (slug: string) => FONCTIONNALITES.find((f) => f.slug === slug);
