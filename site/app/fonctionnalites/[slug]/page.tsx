import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Entete, Pied } from "@/components/cadre";
import { Etoile } from "@/components/dessins";
import { Icone } from "@/components/icone";
import { Illustration } from "@/components/illustration";
import { Telephone } from "@/components/telephone";
import { FONCTIONNALITES, fonctionnalite } from "@/lib/fonctionnalites";

export const dynamicParams = false;

export function generateStaticParams() {
  return FONCTIONNALITES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/fonctionnalites/[slug]">): Promise<Metadata> {
  const f = fonctionnalite((await params).slug);
  if (!f) return {};
  return { title: f.titre, description: f.description, alternates: { canonical: `/fonctionnalites/${f.slug}` } };
}

export default async function Page({ params }: PageProps<"/fonctionnalites/[slug]">) {
  const f = fonctionnalite((await params).slug);
  if (!f) notFound();
  const jaune = f.teinte === "jaune";
  return (
    <>
      <Entete />
      <main className="flex-1">
        <section className="px-3 sm:px-6">
          <div className={`relative mx-auto grid max-w-6xl gap-12 overflow-hidden rounded-[40px] px-7 pt-14 sm:px-14 lg:min-h-[560px] lg:grid-cols-2 ${jaune ? "bg-jaune text-encre" : "bg-violet text-white"}`}>
            <Etoile className={`absolute -top-20 -right-56 w-[720px] ${jaune ? "text-jaune-fonce" : "text-violet-fonce"}`} />
            <div className="relative lg:self-center lg:pb-14">
              <h1 className="titre text-6xl sm:text-7xl">{f.titre}</h1>
              <p className="mt-6 max-w-md text-xl sm:text-2xl">{f.accroche}</p>
            </div>
            <Illustration nom={f.dessin} priority className="relative mx-auto h-72 w-auto max-w-full self-end object-contain object-bottom sm:h-96 lg:h-[460px]" />
          </div>
        </section>

        <div className="mx-auto grid max-w-5xl gap-28 px-6 py-28">
          {f.blocs.map((b, i) => (
            <section key={b.titre} className="grid items-center gap-12 md:grid-cols-2">
              <div className={i % 2 ? "md:order-2" : ""}>
                <h2 className="titre text-4xl sm:text-5xl">{b.titre}</h2>
                <p className="mt-5 text-xl text-gris">{b.texte}</p>
                {b.points ? (
                  <ul className="mt-8 grid gap-5 text-lg font-bold">
                    {b.points.map(([icone, texte]) => (
                      <li key={texte} className="flex items-center gap-4">
                        <span className={`grid size-12 shrink-0 place-items-center rounded-full ${jaune ? "bg-jaune" : "bg-lilas text-violet"}`}>
                          <Icone nom={icone} />
                        </span>
                        <span className="text-encre">{texte}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <Telephone nom={b.capture.nom} alt={b.capture.alt} className="mx-auto w-72" />
            </section>
          ))}
        </div>

        <nav aria-label="Le reste de l’app" className="bg-brume">
          <ul className="mx-auto max-w-5xl divide-y divide-trait px-6 py-12">
            {FONCTIONNALITES.filter((x) => x.slug !== f.slug).map((x) => (
              <li key={x.slug}>
                <Link href={`/fonctionnalites/${x.slug}`} className="titre flex items-center gap-4 py-7 text-3xl transition hover:text-violet">
                  <Icone nom={x.icone} taille={30} />
                  {x.titre}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
      <Pied />
    </>
  );
}
