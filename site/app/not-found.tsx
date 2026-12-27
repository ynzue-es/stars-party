import Link from "next/link";

import { Entete, Pied } from "@/components/cadre";
import { Illustration } from "@/components/illustration";

export default function Introuvable() {
  return (
    <>
      <Entete />
      <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-24">
        <h1 className="titre text-6xl sm:text-8xl">Mauvaise adresse</h1>
        <p className="mt-5 text-xl text-gris">Cette page n’existe pas, ou elle a déménagé.</p>
        <Link href="/" className="mt-9 inline-block rounded-full bg-violet px-8 py-4 text-lg font-extrabold text-white">Revenir à l’accueil</Link>
        <Illustration nom="joie" className="mt-14 w-72" />
      </main>
      <Pied />
    </>
  );
}
