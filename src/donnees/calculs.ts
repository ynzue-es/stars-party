import type { Bilan, Etat, Evenement, Pot, Theme, TypeEvenement } from './types';

/** Un événement est considéré comme terminé six heures après son début. */
const DUREE = 6 * 60 * 60 * 1000;
/** En dessous, une seule bonne note suffirait à être premier. */
export const MINIMUM_CLASSEMENT = 5;

export const estPasse = (e: Evenement, maintenant: number) => new Date(e.date).getTime() + DUREE < maintenant;
export const participe = (e: Evenement, personne: string) => e.hote === personne || e.inscrits.includes(personne);
/** L'hôte occupe aussi une place. */
export const presents = (e: Evenement) => e.inscrits.length + 1;
export const restantes = (e: Evenement) => Math.max(0, e.places - presents(e));
export const total = (pot: Pot) => pot.dons.reduce((somme, don) => somme + don.montant, 0);

/** Les événements que l'on a le droit de voir : publics, ou privés si on y est. */
export function visibles(etat: Etat, maintenant: number) {
  const moi = etat.moi?.id ?? '';
  return etat.evenements
    .filter((e) => !estPasse(e, maintenant) && (!e.prive || participe(e, moi)))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export type Filtre = 'pourtoi' | TypeEvenement | Theme;

/** Un événement privé n'est vu que par ses inscrits : la question ne se pose que pour un événement public. */
export const voitAdresse = (e: Evenement, personne: string) => Boolean(e.adresseVisible) || participe(e, personne);

/** Le lieu tel que cette personne a le droit de le voir. */
export const ou = (e: Evenement, personne: string) =>
  voitAdresse(e, personne) ? (e.lieu?.nom ?? (e.adresse || e.quartier)) : e.quartier;

/** Position sur la carte. Sans droit à l'adresse, elle est arrondie à environ 500 m. */
export function position(e: Evenement, personne: string) {
  if (e.latitude === undefined || e.longitude === undefined) return null;
  if (voitAdresse(e, personne)) return { latitude: e.latitude, longitude: e.longitude };
  const arrondir = (n: number) => Math.round(n * 200) / 200;
  return { latitude: arrondir(e.latitude), longitude: arrondir(e.longitude) };
}

export const memeJour = (a: string | number, b: string | number) =>
  new Date(a).toDateString() === new Date(b).toDateString();

/**
 * Qui sera dans ce lieu ce jour-là : annonces perso, groupes dispo et événements publics, sans doublon.
 * Un événement privé, ou dont l'adresse est cachée, ne compte jamais : il trahirait où il se passe.
 */
export function attendus(etat: Etat, lieu: string, date: string | number) {
  const groupes = etat.dispos.filter((d) => d.lieu === lieu && memeJour(d.jour, date)).map((d) => d.groupe);
  return [
    ...new Set([
      ...etat.sorties.filter((s) => s.lieu === lieu && memeJour(s.jour, date)).map((s) => s.personne),
      ...etat.groupes.filter((g) => groupes.includes(g.id)).flatMap((g) => g.membres),
      ...etat.evenements
        .filter((e) => e.lieu?.id === lieu && !e.prive && e.adresseVisible && memeJour(e.date, date))
        .flatMap((e) => [e.hote, ...e.inscrits]),
    ]),
  ];
}

/**
 * ponytail: seuils fixes, faute de connaître la capacité des lieux. À régler quand il y aura du monde.
 */
export const affluence = (n: number) =>
  n >= 8 ? 'Ça va être plein' : n >= 4 ? 'Ça se remplit' : n > 0 ? 'Ça commence' : 'Personne pour l’instant';

/** Les lieux où des gens vont ce jour-là, les plus remplis d'abord. */
export const lieuxDuJour = (etat: Etat, date: string | number) =>
  etat.lieux
    .map((l) => ({ ...l, monde: attendus(etat, l.lieu.id, date) }))
    .filter((l) => l.monde.length > 0)
    .sort((a, b) => b.monde.length - a.monde.length);

const simplifier = (texte: string) => texte.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().trim();

export function filtrer(evenements: Evenement[], filtre: Filtre, recherche: string, envies: Theme[]) {
  const mots = simplifier(recherche);
  const trouves = evenements.filter(
    (e) =>
      (filtre === 'pourtoi' || e.type === filtre || e.theme === filtre) &&
      (!mots || simplifier(`${e.titre} ${e.quartier} ${e.ville} ${e.adresseVisible ? ou(e, '') : ''}`).includes(mots)),
  );
  // « Pour toi » remonte les envies choisies à l'inscription, sans rien cacher.
  if (filtre !== 'pourtoi') return trouves;
  return [...trouves.filter((e) => envies.includes(e.theme)), ...trouves.filter((e) => !envies.includes(e.theme))];
}

const tousLesHotes = (etat: Etat) => (etat.moi ? [...etat.personnes, etat.moi] : etat.personnes);

/** Bilan d'un hôte : son passé, plus les événements terminés et les notes présents dans l'app. */
export function bilan(etat: Etat, personne: string, maintenant: number, type?: TypeEvenement): Bilan {
  const passe = tousLesHotes(etat).find((p) => p.id === personne)?.bilan;
  const types: TypeEvenement[] = type ? [type] : ['soiree', 'repas'];
  const resultat = { evenements: 0, notes: 0, somme: 0 };
  for (const t of types) {
    const notes = etat.notes.filter((n) => n.hote === personne && n.type === t);
    const termines = etat.evenements.filter((e) => e.hote === personne && e.type === t && estPasse(e, maintenant));
    resultat.evenements += (passe?.[t].evenements ?? 0) + termines.length;
    resultat.notes += (passe?.[t].notes ?? 0) + notes.length;
    resultat.somme += (passe?.[t].somme ?? 0) + notes.reduce((somme, n) => somme + n.etoiles, 0);
  }
  return resultat;
}

export const moyenne = (b: Bilan) => (b.notes ? b.somme / b.notes : 0);

export function classement(etat: Etat, ville: string, maintenant: number, type?: TypeEvenement) {
  return tousLesHotes(etat)
    .filter((p) => p.ville === ville)
    .map((personne) => ({ personne, bilan: bilan(etat, personne.id, maintenant, type) }))
    .filter(({ bilan: b }) => b.evenements >= MINIMUM_CLASSEMENT && b.notes > 0)
    .sort((a, b) => moyenne(b.bilan) - moyenne(a.bilan) || b.bilan.notes - a.bilan.notes);
}

/** Les événements terminés auxquels on est allé et qu'on n'a pas encore notés. */
export function aNoter(etat: Etat, maintenant: number) {
  const moi = etat.moi?.id;
  if (!moi) return [];
  return etat.evenements.filter(
    (e) =>
      e.inscrits.includes(moi) &&
      estPasse(e, maintenant) &&
      !etat.notes.some((n) => n.evenement === e.id && n.par === moi),
  );
}

export const virgule = (n: number) => n.toFixed(1).replace('.', ',');
export const euros = (n: number) => `${Number.isInteger(n) ? n : n.toFixed(2).replace('.', ',')} €`;
export const prix = (e: Evenement) => (e.prix ? euros(e.prix) : 'Gratuit');

export function heure(iso: string) {
  const d = new Date(iso);
  const minutes = d.getMinutes();
  return `${d.getHours()} h${minutes ? ` ${String(minutes).padStart(2, '0')}` : ''}`;
}

export function jour(iso: string, maintenant: number) {
  const minuit = (t: number) => new Date(t).setHours(0, 0, 0, 0);
  const ecart = Math.round((minuit(new Date(iso).getTime()) - minuit(maintenant)) / 86400000);
  if (ecart === 0) return "Aujourd'hui";
  if (ecart === 1) return 'Demain';
  if (ecart === -1) return 'Hier';
  const texte = new Date(iso).toLocaleDateString('fr-FR', { weekday: 'short', day: 'numeric', month: 'short' });
  return texte.charAt(0).toUpperCase() + texte.slice(1);
}

/** Ce message peut circuler : il ne donne l'adresse que si elle est publique. */
const lieuPublic = (e: Evenement) => [...new Set([ou(e, ''), e.ville])].join(', ');

/** Le lien de partage n'existe pas encore : on envoie l'essentiel en texte. */
export const invitation = (e: Evenement, maintenant: number) =>
  `${e.titre}, ${jour(e.date, maintenant).toLowerCase()} à ${heure(e.date)}, ${lieuPublic(e)}. ${prix(e)}. Tu viens ?`;
