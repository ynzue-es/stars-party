import { TRACES, type NomIcone } from "@app/icones";

/** Les icônes de l'app, les mêmes dessins : importées, jamais recopiées. Couleur : `currentColor`. */
export function Icone({ nom, taille = 24, className }: { nom: NomIcone; taille?: number; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={taille}
      height={taille}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={`shrink-0 ${className ?? ""}`}
      // Dessins fixes de l'app, aucun texte saisi par quelqu'un.
      dangerouslySetInnerHTML={{ __html: TRACES[nom] }}
    />
  );
}
