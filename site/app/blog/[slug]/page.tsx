import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Entete, Pied } from "@/components/cadre";
import { Etoile } from "@/components/dessins";
import { Illustration } from "@/components/illustration";
import { ARTICLES, article, dateFr } from "@/lib/blog";
import { SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return ARTICLES.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const a = article((await params).slug);
  if (!a) return {};
  return {
    title: a.titre,
    description: a.description,
    alternates: { canonical: `/blog/${a.slug}` },
    openGraph: { type: "article", publishedTime: a.date, images: ["/partage.png"] },
  };
}

export default async function PageArticle({ params }: PageProps<"/blog/[slug]">) {
  const a = article((await params).slug);
  if (!a) notFound();
  const donnees = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: a.titre,
    description: a.description,
    datePublished: a.date,
    image: `${SITE_URL}/partage.png`,
    url: `${SITE_URL}/blog/${a.slug}`,
    inLanguage: "fr",
    publisher: { "@type": "Organization", name: "Stars Party", url: SITE_URL },
  };
  return (
    <>
      <Entete />
      <main className="mx-auto w-full max-w-2xl flex-1 px-6 pt-10 pb-24">
        <script
          type="application/ld+json"
          // Texte écrit dans le code, jamais saisi par quelqu’un.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(donnees) }}
        />
        <h1 className="titre text-5xl sm:text-6xl">{a.titre}</h1>
        <time dateTime={a.date} className="mt-5 block text-lg text-gris">{dateFr(a.date)}</time>
        <div className={`mt-10 flex h-72 items-end justify-center rounded-[28px] px-6 pt-8 sm:h-96 ${a.fond}`}>
          <Illustration nom={a.dessin} priority className="h-full w-auto max-w-full object-contain object-bottom" />
        </div>
        {a.sections.map((s) => (
          <section key={s.titre}>
            <h2 className="titre mt-14 text-3xl">{s.titre}</h2>
            {s.texte.map((t) => (
              <p key={t} className="mt-4 text-xl leading-relaxed text-gris">{t}</p>
            ))}
            {s.liste ? (
              <ul className="mt-6 grid gap-4 text-xl">
                {s.liste.map((l) => (
                  <li key={l} className="flex gap-4"><Etoile className="mt-1.5 size-4 shrink-0 text-violet" />{l}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <Link href={a.suite.href} className="mt-16 inline-block rounded-full bg-violet px-8 py-4 text-lg font-extrabold text-white transition hover:bg-violet-fonce">
          {a.suite.texte}
        </Link>
      </main>
      <Pied />
    </>
  );
}
