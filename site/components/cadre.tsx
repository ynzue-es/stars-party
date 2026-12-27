import Link from "next/link";

import { Logo } from "@/components/dessins";

/** Le menu du haut. `violet` : posé sur l’accueil violet, en blanc. */
export function Entete({ violet }: { violet?: boolean }) {
  return (
    <header className={`relative z-10 ${violet ? "text-white" : "text-encre"}`}>
      <div className="mx-auto flex h-20 max-w-6xl items-center gap-6 px-6 sm:gap-9">
        <Link href="/" className="flex items-center gap-2" aria-label="Stars Party, accueil">
          <Logo className={`size-10 ${violet ? "text-white" : "text-violet"}`} petite={violet ? "var(--color-jaune)" : undefined} />
          <span className="titre hidden text-2xl sm:block">Stars Party</span>
        </Link>
        <nav aria-label="Principale" className="ml-auto flex gap-6 text-lg font-bold sm:gap-9">
          <Link href="/fonctionnalites" className="py-2 underline-offset-4 hover:underline">L’app</Link>
          <Link href="/blog" className="py-2 underline-offset-4 hover:underline">Blog</Link>
        </nav>
      </div>
    </header>
  );
}

export function Pied() {
  return (
    <footer className="sur-violet bg-encre text-white/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-[1fr_auto]">
        <div>
          <div className="flex items-center gap-2 text-white">
            <Logo className="size-9 text-violet" petite="var(--color-jaune)" />
            <span className="titre text-2xl">Stars Party</span>
          </div>
          <p className="mt-4">Bientôt sur iPhone.</p>
        </div>
        <nav aria-label="Pied de page" className="flex gap-7 text-lg text-white">
          <Link href="/fonctionnalites" className="hover:underline">L’app</Link>
          <Link href="/blog" className="hover:underline">Blog</Link>
        </nav>
        <p className="text-sm sm:col-span-2">
          <a href="https://storyset.com/people" className="underline">People illustrations by Storyset</a>. Photos{" "}
          <a href="https://unsplash.com" className="underline">Unsplash</a>.
        </p>
      </div>
    </footer>
  );
}
