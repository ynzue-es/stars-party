import Link from "next/link";

import { Illustration } from "@/components/illustration";
import { type Article, dateFr } from "@/lib/blog";

export function CarteArticle({ article: a }: { article: Article }) {
  return (
    <Link href={`/blog/${a.slug}`} className="group block">
      <div className={`flex aspect-[4/3] items-end justify-center overflow-hidden rounded-[28px] px-6 pt-6 ${a.fond}`}>
        <Illustration nom={a.dessin} className="h-full w-auto max-w-full object-contain object-bottom transition duration-300 group-hover:scale-105" />
      </div>
      <h3 className="titre mt-5 text-2xl leading-tight">{a.titre}</h3>
      <time dateTime={a.date} className="mt-2 block text-gris">{dateFr(a.date)}</time>
    </Link>
  );
}
