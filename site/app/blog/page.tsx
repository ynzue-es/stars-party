import type { Metadata } from "next";

import { Entete, Pied } from "@/components/cadre";
import { CarteArticle } from "@/components/carte-article";
import { ARTICLES } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Des idées simples pour organiser une soirée, un repas entre amis ou un cadeau commun.",
  alternates: { canonical: "/blog" },
};

export default function Blog() {
  return (
    <>
      <Entete />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 pt-10 pb-24">
        <h1 className="titre text-6xl sm:text-8xl">Le blog</h1>
        <p className="mt-5 max-w-xl text-xl text-gris">Des idées simples pour recevoir, partager et sortir.</p>
        <ul className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLES.map((a) => (
            <li key={a.slug}><CarteArticle article={a} /></li>
          ))}
        </ul>
      </main>
      <Pied />
    </>
  );
}
