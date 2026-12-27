import type { NomIcone } from "@app/icones";
import type { Metadata } from "next";
import Link from "next/link";

import { Pied } from "@/components/cadre";
import { CarteArticle } from "@/components/carte-article";
import { Etoile } from "@/components/dessins";
import { Hero } from "@/components/hero";
import { Icone } from "@/components/icone";
import { Illustration } from "@/components/illustration";
import { Telephone } from "@/components/telephone";
import { type Etape, Visite } from "@/components/visite";
import { ARTICLES } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const SOIREE: [NomIcone, string][] = [
  ["panier", "Qui ramène quoi"],
  ["cadeau", "Cadeau commun"],
  ["cagnotte", "Cagnotte"],
  ["groupe", "Groupes bienvenus"],
];

const REPAS: [NomIcone, string][] = [
  ["couverts", "Qui prépare quoi"],
  ["attention", "Allergies et régimes"],
  ["ticket", "Partage des courses"],
  ["chaises", "Couverts à table"],
];

const TROUVER: [NomIcone, string][] = [
  ["etoile", "Par envie : karaoké, boîte, apéro, raclette"],
  ["lieu", "Sur la carte, avec le prix affiché"],
  ["ok", "Avec la note de chaque hôte"],
];

/** Une soirée du début à la fin, en vrais écrans de l’app. Chaque étape renvoie à sa page. */
const VISITE: Etape[] = [
  { titre: "Tu crées l’événement", texte: "Soirée ou repas, privé ou public. Un nom, une date, un quartier, et c’est en ligne.", nom: "creer", alt: "Le choix entre une soirée et un repas", href: "/fonctionnalites/organiser-une-soiree" },
  { titre: "Chacun ramène un truc", texte: "Les invités touchent le plus : c’est pour eux. Tout le monde voit ce qu’il manque.", nom: "inventaire", alt: "La liste de ce que chacun ramène", href: "/fonctionnalites/organiser-une-soiree" },
  { titre: "Le cadeau se remplit", texte: "Qui a mis combien, et ce qu’il reste à réunir. L’argent se règle entre vous.", nom: "cadeau", alt: "Le cadeau commun, 75 euros réunis sur 150", href: "/fonctionnalites/organiser-une-soiree" },
  { titre: "Vous en parlez au même endroit", texte: "La conversation reste avec la soirée, avec ton groupe ou tous les invités.", nom: "messages", alt: "La conversation d’un groupe autour d’une crémaillère", href: "/fonctionnalites/organiser-une-soiree" },
  { titre: "Le lendemain, on note", texte: "Les invités donnent leurs étoiles. Les meilleurs hôtes montent dans le classement de la ville.", nom: "classement", alt: "Le classement des hôtes de Lyon", href: "/fonctionnalites/trouver-une-soiree" },
];

const QUESTIONS = [
  ["L’app sort quand ?", "Elle est en construction, et arrive d’abord sur iPhone. Android suivra. Les écrans que tu vois ici viennent de la vraie app, avec des soirées d’exemple."],
  ["Qui voit mon adresse ?", "Seulement les inscrits. Les autres voient le quartier, jamais la rue."],
  ["Je peux garder ma soirée entre amis ?", "Oui. Tu coches « Sur invitation », et seuls tes invités la voient."],
  ["L’argent passe par l’app ?", "Non. L’app note qui a mis combien pour le cadeau, la cagnotte ou les courses. Le règlement se fait entre vous."],
] as const;

export default function Accueil() {
  const donnees = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "Organization", "@id": `${SITE_URL}/#organisation`, name: "Stars Party", url: SITE_URL, logo: `${SITE_URL}/icon.png` },
      { "@type": "FAQPage", mainEntity: QUESTIONS.map(([q, r]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: r } })) },
    ],
  };
  return (
    <>
      <script
        type="application/ld+json"
        // Données fixes écrites ici, sans aucun texte saisi par quelqu’un.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }}
      />
      <Hero />

      <main className="flex-1">
        <section aria-labelledby="comment">
          <div className="mx-auto max-w-6xl px-6 pt-24 sm:pt-32">
            <h2 id="comment" className="titre text-5xl sm:text-7xl">Comment ça marche</h2>
          </div>
          <Visite etapes={VISITE} />
        </section>

        <section className="sur-violet relative overflow-hidden bg-violet text-white">
          <Etoile className="absolute -bottom-72 -left-60 w-[900px] text-violet-fonce" />
          <div className="relative mx-auto grid max-w-6xl gap-14 px-6 pt-20 lg:h-[680px] lg:grid-cols-2 lg:pt-0">
            <div className="lg:self-center">
              <h2 className="titre text-5xl sm:text-7xl">Trouve celle des autres</h2>
              <ul className="mt-9 grid gap-5 text-xl font-bold">
                {TROUVER.map(([icone, texte]) => (
                  <li key={texte} className="flex items-center gap-4"><Icone nom={icone} taille={30} className="text-jaune" />{texte}</li>
                ))}
              </ul>
              <Link href="/fonctionnalites/trouver-une-soiree" className="mt-10 inline-block rounded-full bg-white px-8 py-4 text-lg font-extrabold text-violet transition hover:bg-lilas">
                Voir où sortir
              </Link>
            </div>
            {/* Coupés par le bas de la section. */}
            <div className="relative mx-auto h-[440px] w-full max-w-[520px] sm:h-[560px] lg:h-full">
              <Telephone nom="carte" alt="La carte de Lyon avec les prix des soirées et des repas" className="absolute top-20 right-0 w-[52%] rotate-6 lg:top-40" />
              <Telephone nom="accueil" alt="L’accueil de l’app, avec un karaoké mis en avant" className="absolute top-0 left-0 w-[56%] -rotate-3 lg:top-20" />
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-6 py-24 sm:py-32">
          <h2 className="titre text-5xl sm:text-7xl">Tu organises quoi ?</h2>
          <div className="mt-12 grid gap-5 lg:grid-cols-2">
            <Choix titre="Une soirée" lignes={SOIREE} href="/fonctionnalites/organiser-une-soiree" className="sur-violet bg-violet text-white">
              <Illustration nom="fiesta-jaune" className="w-full" />
            </Choix>
            <Choix titre="Un repas" lignes={REPAS} href="/fonctionnalites/organiser-un-repas" className="bg-jaune text-encre">
              <Illustration nom="table" className="mx-auto w-[86%]" />
            </Choix>
          </div>
        </section>

        <section className="px-3 pb-24 sm:px-6 sm:pb-32">
          <div className="mx-auto grid max-w-6xl items-end gap-8 overflow-hidden rounded-[40px] bg-lilas px-7 pt-14 sm:px-14 lg:grid-cols-2">
            <div className="lg:self-center lg:pb-14">
              <h2 className="titre text-5xl sm:text-6xl">Rien de prévu ? Ton groupe est dispo.</h2>
              <p className="mt-6 max-w-md text-xl text-gris">
                Dites que vous sortez ce soir. Un autre groupe répond « On vous suit », et la conversation s’ouvre.
              </p>
              <Link href="/fonctionnalites/groupes-dispo" className="mt-8 inline-block rounded-full bg-violet px-8 py-4 text-lg font-extrabold text-white transition hover:bg-violet-fonce">
                Voir les groupes dispo
              </Link>
            </div>
            <div className="relative flex items-end justify-center">
              <Illustration nom="groupes" className="relative z-10 -mr-14 w-[68%] max-w-sm" />
              <div className="h-[340px] w-[46%] max-w-56 sm:h-[430px]">
                <Telephone nom="dispo" alt="Dire que son groupe est dispo : qui, pour faire quoi, et quand" className="rotate-3" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-6xl gap-10 px-6 pb-24 sm:pb-32 lg:grid-cols-[1fr_1.5fr]">
          <div className="flex items-end justify-between gap-6 lg:flex-col lg:items-start">
            <h2 className="titre text-5xl">Tes questions</h2>
            <Illustration nom="joie" className="w-36 sm:w-52 lg:w-80" />
          </div>
          <div className="self-start divide-y divide-trait border-y border-trait">
            {QUESTIONS.map(([q, r]) => (
              <details key={q} className="group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-6 text-xl font-bold [&::-webkit-details-marker]:hidden">
                  {q}
                  <Icone nom="plus" className="text-violet transition group-open:rotate-45" />
                </summary>
                <p className="max-w-xl pb-7 text-lg text-gris">{r}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="bg-brume">
          <div className="mx-auto max-w-6xl px-6 py-24">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="titre text-5xl">Le blog</h2>
              <Link href="/blog" className="py-2 text-lg font-bold text-violet underline-offset-4 hover:underline">Tous les articles</Link>
            </div>
            <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
              {ARTICLES.slice(0, 3).map((a) => (
                <li key={a.slug}><CarteArticle article={a} /></li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Pied />
    </>
  );
}

function Choix({ titre, lignes, href, className, children }: { titre: string; lignes: [NomIcone, string][]; href: string; className: string; children: React.ReactNode }) {
  return (
    <Link href={href} className={`group flex h-full flex-col overflow-hidden rounded-[40px] p-7 sm:p-12 ${className}`}>
      <div className="mb-10 flex flex-1 items-end transition duration-300 group-hover:-translate-y-2">{children}</div>
      <h3 className="titre text-5xl sm:text-6xl">{titre}</h3>
      <ul className="mt-7 grid gap-x-6 gap-y-4 text-lg font-bold sm:grid-cols-2">
        {lignes.map(([icone, nom]) => (
          <li key={nom} className="flex items-center gap-3"><Icone nom={icone} taille={26} />{nom}</li>
        ))}
      </ul>
    </Link>
  );
}
