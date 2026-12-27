"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { type CSSProperties, useRef } from "react";

import { Telephone } from "@/components/telephone";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Une étape de la visite : un écran de l'app, et ce qu'il fait. */
export type Etape = { titre: string; texte: string; nom: string; alt: string; href: string };

/**
 * La visite de l'app au fil du scroll, sur téléphone comme sur ordinateur : la scène reste collée à l'écran, le
 * téléphone change d'écran et le texte suit, avec un aimant sur chaque étape. La scène tient par `position: sticky`
 * et non par l'épingle de GSAP, qui saute sur mobile quand la barre d'adresse se replie. Avec « réduire les
 * animations », les étapes s'empilent simplement.
 */
export function Visite({ etapes }: { etapes: Etape[] }) {
  const racine = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      // Les polices changent la hauteur des textes au-dessus : on remesure une fois qu'elles sont là.
      document.fonts.ready.then(() => ScrollTrigger.refresh());
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const ecrans = gsap.utils.toArray<HTMLElement>(".visite-ecran");
        const textes = gsap.utils.toArray<HTMLElement>(".visite-texte");
        const points = gsap.utils.toArray<HTMLElement>(".visite-point");
        gsap.set([...ecrans.slice(1), ...textes.slice(1)], { autoAlpha: 0 });
        gsap.set(textes.slice(1), { y: 40 });
        gsap.set(ecrans.slice(1), { yPercent: 12, scale: 0.96 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut", duration: 1 },
          scrollTrigger: {
            trigger: ".visite-piste",
            start: "top top",
            end: "bottom bottom",
            scrub: 0.6,
            // Sans inertie : un geste vif s'arrête à l'étape la plus proche, au lieu d'être projeté plusieurs étapes plus loin.
            snap: { snapTo: "labels", inertia: false, duration: { min: 0.2, max: 0.6 }, ease: "power1.inOut" },
          },
        });
        tl.addLabel("e0");
        for (let i = 1; i < etapes.length; i++) {
          tl.to(textes[i - 1], { autoAlpha: 0, y: -40 }, `e${i - 1}+=0.2`)
            .to(ecrans[i - 1], { autoAlpha: 0, yPercent: -8, scale: 0.96 }, "<")
            .to(ecrans[i], { autoAlpha: 1, yPercent: 0, scale: 1 }, "<0.15")
            .to(textes[i], { autoAlpha: 1, y: 0 }, "<0.1")
            .to(points[i], { scaleX: 1 }, "<")
            .addLabel(`e${i}`, "+=0.2");
        }
        // Le téléphone tourne doucement sur toute la visite, comme tenu en main.
        const large = window.innerWidth >= 1024; // sur téléphone, moins d'amplitude : la barre d'avancée est juste au-dessus
        gsap.fromTo(".visite-telephone", { rotate: large ? -4 : -2, y: large ? 20 : 8 }, {
          rotate: large ? 4 : 2, y: large ? -20 : 8, ease: "none",
          scrollTrigger: { trigger: ".visite-piste", start: "top top", end: "bottom bottom", scrub: true },
        });
      });
    },
    { scope: racine },
  );

  return (
    <div ref={racine}>
      {/* La piste donne la longueur du scroll : un écran, plus 100 % (70 % sur téléphone) par étape suivante. */}
      <div
        className="visite-piste h-[calc(100svh+var(--n)*70svh)] motion-reduce:hidden lg:h-[calc(100svh+var(--n)*100svh)]"
        style={{ "--n": etapes.length - 1 } as CSSProperties}
      >
        <div className="sticky top-0 h-svh overflow-hidden lg:flex lg:items-center">
          <div className="mx-auto grid w-full max-w-6xl gap-4 px-6 pt-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-16 lg:pt-0">
            <div>
              <div className="relative h-52 lg:h-80">
                {etapes.map((e, i) => (
                  <div key={e.titre} className="visite-texte absolute inset-0 lg:flex lg:flex-col lg:justify-center">
                    <h3 className="titre text-4xl lg:text-6xl"><span className="text-violet">{i + 1}.</span> {e.titre}</h3>
                    <p className="mt-3 max-w-md text-lg leading-snug text-gris lg:mt-6 lg:text-xl lg:leading-normal">{e.texte}</p>
                    <Link href={e.href} className="mt-2 inline-block self-start py-2 font-bold text-violet underline-offset-4 hover:underline lg:mt-5">
                      Voir en détail
                    </Link>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-2 lg:mt-8" aria-hidden>
                {etapes.map((e, i) => (
                  <span key={e.titre} className="h-1.5 flex-1 overflow-hidden rounded-full bg-lilas lg:w-10 lg:flex-none">
                    <span
                      className="visite-point block h-full origin-left rounded-full bg-violet"
                      style={{ transform: i ? "scaleX(0)" : undefined }}
                    />
                  </span>
                ))}
              </div>
            </div>
            <div className="visite-telephone relative mx-auto mt-4 aspect-[720/1530] w-[min(68vw,300px)] lg:mt-0 lg:w-[min(330px,39svh)]">
              {etapes.map((e) => (
                <div key={e.nom} className="visite-ecran absolute inset-x-0 top-0">
                  <Telephone nom={e.nom} alt={e.alt} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sans animation : les étapes l'une sous l'autre. */}
      <ol className="mx-auto grid max-w-md gap-20 px-6 py-20 not-motion-reduce:hidden">
        {etapes.map((e, i) => (
          <li key={e.titre}>
            <h3 className="titre text-4xl"><span className="text-violet">{i + 1}.</span> {e.titre}</h3>
            <p className="mt-4 text-lg text-gris">{e.texte}</p>
            <Telephone nom={e.nom} alt={e.alt} className="mx-auto mt-8 w-64" />
            <Link href={e.href} className="mt-6 inline-block py-2 font-bold text-violet">Voir en détail</Link>
          </li>
        ))}
      </ol>
    </div>
  );
}
