import type { Metadata } from "next";
import Link from "next/link";

import { Entete, Pied } from "@/components/cadre";
import { Icone } from "@/components/icone";
import { Telephone } from "@/components/telephone";
import { FONCTIONNALITES } from "@/lib/fonctionnalites";

export const metadata: Metadata = {
  title: "L’app",
  description: "Tout ce que fait Stars Party : organiser une soirée ou un repas, trouver où sortir et rejoindre d’autres groupes.",
  alternates: { canonical: "/fonctionnalites" },
};

export default function Fonctionnalites() {
  return (
    <>
      <Entete />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-10 pb-24">
        <h1 className="titre text-6xl sm:text-8xl">L’app</h1>
        <p className="mt-5 max-w-xl text-xl text-gris">Quatre façons de l’utiliser, avec les vrais écrans.</p>
        <ul className="mt-14 grid gap-5 md:grid-cols-2">
          {FONCTIONNALITES.map((f) => (
            <li key={f.slug}>
              <Link
                href={`/fonctionnalites/${f.slug}`}
                className={`group flex h-[440px] flex-col overflow-hidden rounded-[40px] px-8 pt-9 sm:px-10 ${f.teinte === "jaune" ? "bg-jaune" : "bg-lilas"}`}
              >
                <h2 className="titre flex items-center gap-3 text-4xl">
                  <Icone nom={f.icone} taille={34} />
                  {f.titre}
                </h2>
                <Telephone nom={f.capture.nom} alt={f.capture.alt} className="mx-auto mt-9 w-60 transition duration-300 group-hover:-translate-y-3" />
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <Pied />
    </>
  );
}
