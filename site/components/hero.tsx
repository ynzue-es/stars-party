"use client";

import { useGSAP } from "@gsap/react";
import type { NomIcone } from "@app/icones";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { useRef, useState } from "react";

import { Entete } from "@/components/cadre";
import { Etoile } from "@/components/dessins";
import { Icone } from "@/components/icone";
import { Illustration, type NomIllustration } from "@/components/illustration";
import { Telephone } from "@/components/telephone";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type Ambiance = "soiree" | "repas";

type Ecran = { nom: string; alt: string };

const AMBIANCES: Record<
  Ambiance,
  { choix: string; icone: NomIcone; verbe: string; phrase: string; dessin: NomIllustration; alt: string; /** À gauche, à droite, puis celui qui monte au scroll. */ ecrans: Ecran[] }
> = {
  soiree: {
    choix: "Soirée",
    icone: "ballons",
    verbe: "danse",
    phrase: "Bientôt sur iPhone : organise ta soirée, ou trouve celle des autres.",
    dessin: "danse-jaune",
    alt: "Trois amis dansent devant un DJ",
    ecrans: [
      { nom: "accueil", alt: "L’accueil de l’app, avec un karaoké mis en avant" },
      { nom: "carte", alt: "La carte des soirées et des repas" },
      { nom: "inventaire", alt: "La liste de ce que chacun ramène" },
    ],
  },
  repas: {
    choix: "Repas",
    icone: "couverts",
    verbe: "mange",
    phrase: "Bientôt sur iPhone : invite à ta table, ou trouve celle des autres.",
    dessin: "barbecue",
    alt: "Un barbecue entre amis dans un jardin",
    ecrans: [
      { nom: "fiche", alt: "La page d’une raclette entre amis" },
      { nom: "noter", alt: "La note donnée après un repas" },
      { nom: "options", alt: "Les options d’un repas" },
    ],
  },
};
const ORDRE: Ambiance[] = ["soiree", "repas"];

/** Les pointes de l'étoile du logo, autour de son centre. */
const POINTES = [[0, -47], [11, -11], [47, 0], [11, 11], [0, 47], [-11, 11], [-47, 0], [-11, -11]];

/** L'étoile posée en (x, y), à l'échelle `k`, tournée de `angle` radians. */
const etoile = (x: number, y: number, k: number, angle: number) => {
  const [c, s] = [Math.cos(angle), Math.sin(angle)];
  return `polygon(${POINTES.map(([a, b]) => `${x + k * (a * c - b * s)}px ${y + k * (a * s + b * c)}px`).join(",")})`;
};

/**
 * Le haut de l'accueil, en deux ambiances superposées : soirée en violet, repas en jaune. On passe de l'une à l'autre
 * par une étoile qui grandit jusqu'à couvrir l'écran. L'alternance démarre seule et s'arrête dès qu'on choisit ;
 * avec « réduire les animations », rien ne bouge sans un clic.
 *
 * Au scroll, la page se fige le temps d'une démo : le titre s'efface, les deux téléphones se redressent au centre, un
 * troisième monte entre eux, et le groupe descend au premier plan.
 */
export function Hero() {
  const racine = useRef<HTMLElement>(null);
  const enCours = useRef(false);
  const aChoisi = useRef(false);
  const [active, setActive] = useState<Ambiance>("soiree");

  const passer = (vers: Ambiance, bouton?: HTMLElement) => {
    const boite = racine.current;
    if (!boite || enCours.current || vers === active) return;
    const [entre, sort] = [vers, active].map((a) => boite.querySelector<HTMLElement>(`[data-ambiance=${a}]`)!);
    const { left, top, width, height } = boite.getBoundingClientRect();
    const depart = bouton?.getBoundingClientRect();
    const x = depart ? depart.left - left + depart.width / 2 : width / 2;
    const y = depart ? depart.top - top + depart.height / 2 : height * 0.62;

    const finir = () => {
      entre.style.clipPath = "";
      entre.style.zIndex = "";
      sort.style.visibility = "hidden";
      enCours.current = false;
    };
    setActive(vers);
    entre.style.visibility = "visible";
    entre.style.zIndex = "2";
    // L'ambiance quittée devient inerte : le clavier continue depuis le même bouton, dans la nouvelle.
    if (bouton) requestAnimationFrame(() => entre.querySelector<HTMLElement>(`[data-choix=${vers}]`)?.focus({ preventScroll: true }));
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return finir();

    enCours.current = true;
    // Le creux entre deux branches est à 15 unités du centre : c'est lui qui doit dépasser le coin le plus éloigné.
    const fin = Math.hypot(Math.max(x, width - x), Math.max(y, height - y)) / 15;
    const e = { k: 0, angle: -1.2 };
    entre.style.clipPath = etoile(x, y, 0, 0);
    gsap.to(e, {
      k: fin,
      angle: 0,
      duration: 1.25,
      ease: "power2.in",
      onUpdate: () => { entre.style.clipPath = etoile(x, y, e.k, e.angle); },
      onComplete: finir,
    });
    gsap.fromTo(entre.querySelectorAll(".hero-monte"), { y: 140 }, { y: 0, duration: 1.1, delay: 0.45, stagger: 0.1, ease: "power3.out" });
  };

  useGSAP(
    () => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const boite = racine.current!;
      const minuteur = setInterval(() => {
        const visible = boite.getBoundingClientRect().bottom > window.innerHeight / 2;
        if (aChoisi.current || window.scrollY > 40 || document.hidden || !visible || boite.contains(document.activeElement)) return;
        passer(active === "soiree" ? "repas" : "soiree");
      }, 5500);
      return () => clearInterval(minuteur);
    },
    { scope: racine, dependencies: [active] },
  );

  useGSAP(
    () => {
      gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
        const boite = racine.current!;
        const large = () => window.innerWidth >= 1024;
        /** Où est le centre du téléphone dans le hero, hors animation. */
        const centre = (tel: HTMLElement) => {
          let [x, y] = [tel.offsetWidth / 2, tel.offsetHeight / 2];
          for (let e: HTMLElement | null = tel; e && e !== boite; e = e.offsetParent as HTMLElement | null) {
            x += e.offsetLeft;
            y += e.offsetTop;
          }
          return { x, y };
        };
        const echelle = (_: number, tel: HTMLElement) =>
          Math.min((0.76 * window.innerHeight) / tel.offsetHeight, ((large() ? 0.27 : 0.62) * window.innerWidth) / tel.offsetWidth);
        /** Côte à côte sur grand écran, en éventail derrière celui du milieu sur mobile. */
        const versX = (sens: number) => (i: number, tel: HTMLElement) =>
          boite.offsetWidth / 2 + sens * tel.offsetWidth * echelle(i, tel) * (large() ? 1.12 : 0.42) - centre(tel).x;
        /** Le bas du hero est calé sur le bas de l'écran : on vise un peu au-dessus du milieu, le groupe passe devant. */
        const versY = (_: number, tel: HTMLElement) => boite.offsetHeight - window.innerHeight * 0.56 - centre(tel).y;

        // `pinSpacing` explicite : le parent est en flex, où GSAP ne réserve pas la place tout seul.
        const film = gsap.timeline({
          defaults: { duration: 1, ease: "power1.inOut" },
          scrollTrigger: { trigger: boite, start: "bottom bottom", end: "+=120%", pin: true, pinSpacing: true, scrub: 0.5, invalidateOnRefresh: true },
        });
        film.to(".hero-texte", { autoAlpha: 0, y: -60, duration: 0.5, ease: "none" }, 0).to(".hero-groupe", { yPercent: 38 }, 0);
        [-1, 1, 0].forEach((sens, n) => {
          film.to(`.hero-tel-${n}`, { x: versX(sens), y: versY, scale: echelle, rotation: () => (large() ? 0 : sens * 8) }, sens ? 0 : 0.15);
        });
        film.to({}, { duration: 0.45 });
      });
    },
    { scope: racine },
  );

  return (
    <section ref={racine} className="relative grid min-h-[max(100svh,680px)] overflow-hidden bg-violet">
      <h1 className="sr-only">On sort où ce soir ? Trouve ou organise une soirée ou un repas</h1>
      {ORDRE.map((ambiance, i) => {
        const a = AMBIANCES[ambiance];
        const soiree = ambiance === "soiree";
        return (
          <div
            key={ambiance}
            data-ambiance={ambiance}
            inert={active !== ambiance}
            style={{ visibility: i ? "hidden" : undefined }}
            className={`relative isolate col-start-1 row-start-1 flex min-w-0 flex-col overflow-hidden ${soiree ? "sur-violet bg-violet text-white" : "bg-jaune text-encre"}`}
          >
            <Etoile className={`hero-etoile absolute top-[62%] left-1/2 w-[max(150vw,150svh)] max-w-none -translate-1/2 ${soiree ? "text-violet-fonce" : "text-jaune-fonce"}`} />
            <div className="hero-texte relative">
              <Entete violet={soiree} />
            </div>

            <p aria-hidden className="hero-texte titre relative px-5 pt-5 text-center text-[17.5vw] leading-[0.9] whitespace-nowrap lg:pt-2 lg:text-[min(9.6vw,18svh)]">
              On {a.verbe} <br className="lg:hidden" />où ce soir ?
            </p>

            <div className="relative flex flex-1 flex-col pt-7">
              <div className="hero-texte z-10 mx-auto grid w-full max-w-6xl justify-items-center gap-6 px-6 text-center lg:grid-cols-3 lg:items-center lg:text-left">
                <p className="max-w-[19rem] text-xl leading-snug text-balance lg:justify-self-start">{a.phrase}</p>
                <div role="group" aria-label="Choisir une ambiance" className="flex rounded-full bg-encre p-1.5 max-lg:order-last">
                  {ORDRE.map((o) => (
                    <button
                      key={o}
                      type="button"
                      data-choix={o}
                      aria-pressed={o === ambiance}
                      onClick={(e) => {
                        aChoisi.current = true;
                        passer(o, e.currentTarget);
                      }}
                      className={`flex min-h-12 cursor-pointer items-center gap-2 rounded-full px-5 text-lg font-bold transition ${o !== ambiance ? "text-white" : soiree ? "bg-violet text-white" : "bg-jaune text-encre"}`}
                    >
                      <Icone nom={AMBIANCES[o].icone} taille={22} />
                      {AMBIANCES[o].choix}
                    </button>
                  ))}
                </div>
                <Link
                  href="/fonctionnalites"
                  className={`rounded-full px-8 py-4 text-lg font-extrabold transition lg:justify-self-end ${soiree ? "bg-white text-violet hover:bg-lilas" : "bg-violet text-white hover:bg-violet-fonce"}`}
                >
                  Découvrir l’app
                </Link>
              </div>

              {/* Tout le groupe en grand, un téléphone de chaque côté, un peu derrière. --t : largeur d'un téléphone, --s : largeur du groupe. */}
              <div className="relative mt-8 min-h-[400px] flex-1 [--s:min(116vw,760px)] [--t:min(38vw,230px)] lg:mt-4 lg:min-h-0 lg:[--s:min(62vw,98svh)] lg:[--t:min(16vw,26svh)]">
                {a.ecrans.map((ecran, n) => (
                  <div
                    key={ecran.nom}
                    className={`hero-monte absolute w-(--t) ${["top-0 left-[7vw] lg:top-auto lg:-bottom-10 lg:left-[calc(50%-var(--s)*0.52-var(--t)/2)]", "top-6 right-[7vw] lg:top-auto lg:-bottom-10 lg:right-[calc(50%-var(--s)*0.52-var(--t)/2)]", "top-[calc(100%+2rem)] left-[calc(50%-var(--t)/2)]"][n]}`}
                  >
                    <div className={`hero-tel-${n}`} style={{ transform: `rotate(${[-8, 8, 0][n]}deg)` }}>
                      <Telephone {...ecran} priority={soiree && n < 2} />
                    </div>
                  </div>
                ))}
                {/* Le barbecue remplit tout son cadre : réduit, il a des personnages de la même taille que la soirée. */}
                <div className={`hero-monte absolute bottom-0 left-1/2 -translate-x-1/2 ${soiree ? "w-(--s)" : "w-[calc(var(--s)*0.86)]"}`}>
                  <Illustration nom={a.dessin} alt={a.alt} priority={soiree} className="hero-groupe h-auto w-full" />
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
