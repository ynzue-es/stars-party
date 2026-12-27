/** Les articles du blog, du plus récent au plus ancien. Pour en écrire un : ajouter une entrée en haut de la liste. */
import type { NomIllustration } from "@/components/illustration";

export type Article = {
  slug: string;
  titre: string;
  /** 155 caractères au plus. */
  description: string;
  date: string;
  dessin: NomIllustration;
  /** Un dessin `-jaune` va sur du violet, les autres sur du jaune ou du lilas. */
  fond: "bg-violet" | "bg-jaune" | "bg-lilas";
  /** La page de l’app qui prolonge l’article. */
  suite: { href: string; texte: string };
  sections: { titre: string; texte: string[]; liste?: string[] }[];
};

export const ARTICLES: Article[] = [
  {
    slug: "qui-ramene-quoi-soiree",
    titre: "Qui ramène quoi ? La liste pour une soirée chez toi",
    description: "Glaçons, gobelets, enceinte : la liste de ce qu’il faut pour une soirée à la maison, et comment la répartir entre les invités.",
    date: "2026-12-27",
    dessin: "maison",
    fond: "bg-lilas",
    suite: { href: "/fonctionnalites/organiser-une-soiree", texte: "Voir comment l’app répartit la liste" },
    sections: [
      {
        titre: "« Ramenez ce que vous voulez » ne marche pas",
        texte: [
          "Tout le monde pense aux chips, personne ne pense aux glaçons. Ce n’est pas de la mauvaise volonté : sans liste, chacun choisit le plus simple.",
          "Une liste courte, avec un prénom en face de chaque ligne, règle le problème.",
        ],
      },
      {
        titre: "Ce qu’on oublie presque toujours",
        texte: ["Commence par là, le reste viendra tout seul."],
        liste: ["Des glaçons, et de la place au congélateur", "Des gobelets et un marqueur pour écrire les prénoms", "Du sans alcool, et de l’eau en quantité", "Des sacs poubelle", "Un chargeur et une enceinte", "De quoi manger qui tient au ventre"],
      },
      {
        titre: "Donne les lignes lourdes à ceux qui habitent près",
        texte: [
          "Les glaçons et les boissons se transportent mal en métro. Demande-les à ceux qui viennent en voiture ou qui habitent à côté.",
          "Ceux qui arrivent tard ou de loin prennent ce qui n’est pas urgent : le dessert, les jeux, la guirlande.",
        ],
      },
      {
        titre: "Garde deux choses pour toi",
        texte: ["Celui qui reçoit a déjà le ménage et le rangement. Garde les basiques qui doivent être là dès le début, et laisse le reste aux autres."],
      },
      {
        titre: "Pense au retour",
        texte: ["Note le dernier métro, repère qui ne boit pas, et prévois un coin où dormir. C’est plus facile à décider à 20 h qu’à 3 h du matin."],
      },
    ],
  },
  {
    slug: "repas-entre-amis-partager",
    titre: "Repas entre amis : partager la cuisine et la note",
    description: "Qui fait l’entrée, qui paie les courses, qui ne mange pas de noix : comment organiser un repas à plusieurs sans tout porter seul.",
    date: "2026-12-27",
    dessin: "table",
    fond: "bg-jaune",
    suite: { href: "/fonctionnalites/organiser-un-repas", texte: "Voir comment l’app organise un repas" },
    sections: [
      {
        titre: "Choisis un plat qui se partage",
        texte: ["Raclette, tacos, couscous, pizzas maison : les plats où chacun apporte un morceau sont les plus simples à répartir, et les moins stressants à servir."],
      },
      {
        titre: "Demande les allergies avant les courses",
        texte: [
          "Pose la question à tout le monde en même temps, dès l’invitation. Une allergie apprise à table, c’est quelqu’un qui ne mange pas.",
          "Demande aussi les régimes. Un plat végétarien prévu dès le départ profite souvent à toute la table.",
        ],
      },
      {
        titre: "Répartis par moment, pas par prix",
        texte: ["Entrée, plat, dessert, boissons, pain : cinq lignes suffisent pour huit personnes. À deux sur le plat, ça va plus vite."],
      },
      {
        titre: "Partage les courses simplement",
        texte: ["Une personne achète, garde le ticket, et on divise par le nombre de présents. Dis-le avant le repas, pas après : personne n’aime les surprises au dessert."],
        liste: ["80 € de courses à huit : 10 € chacun", "Celui qui a apporté le vin compte sa bouteille dans le total", "Celui qui reçoit ne paie pas plus parce que c’est chez lui"],
      },
    ],
  },
  {
    slug: "cadeau-commun-sans-gene",
    titre: "Cadeau commun : réunir l’argent sans gêner personne",
    description: "Combien demander, quand le faire et comment relancer : organiser un cadeau commun pour un anniversaire sans mettre personne mal à l’aise.",
    date: "2026-12-27",
    dessin: "gateau-jaune",
    fond: "bg-violet",
    suite: { href: "/fonctionnalites/organiser-une-soiree", texte: "Voir le cadeau commun dans l’app" },
    sections: [
      {
        titre: "Choisis le cadeau d’abord",
        texte: ["« Une platine à 150 € » donne plus envie que « une cagnotte pour Inès ». Quand on sait ce qu’on offre, on sait pourquoi on participe."],
      },
      {
        titre: "Donne un objectif, pas un montant par personne",
        texte: ["Tout le monde n’a pas le même budget. Annonce le total et laisse chacun mettre ce qu’il veut. Le compte se fait très bien avec des montants différents."],
      },
      {
        titre: "Commence deux semaines avant",
        texte: ["C’est le temps qu’il faut pour réunir, commander et recevoir. Fixe une date de fin quelques jours avant la fête."],
      },
      {
        titre: "Relance tout le monde à la fois",
        texte: ["« On est à 75 € sur 150 €, on ferme jeudi » dans le groupe suffit. Pas de message privé, pas de liste de ceux qui n’ont rien mis."],
      },
      {
        titre: "Et si l’objectif n’est pas atteint ?",
        texte: ["Prends la version d’en dessous, ou complète avec une carte signée par tous. Personne ne se souvient du prix, tout le monde se souvient du moment."],
      },
    ],
  },
];

export const article = (slug: string) => ARTICLES.find((a) => a.slug === slug);

export const dateFr = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
