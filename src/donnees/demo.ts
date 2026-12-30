import { VILLES, type Ville } from '@/constants/themes';

import type { Etat, Evenement, Lieu, Moi, Personne } from './types';

/** Date ISO dans `jours` jours, à l'heure donnée. Les événements de démo restent ainsi toujours à venir. */
function dans(jours: number, heures: number, minutes = 0) {
  const d = new Date();
  d.setDate(d.getDate() + jours);
  d.setHours(heures, minutes, 0, 0);
  return d.toISOString();
}

const rien = { evenements: 0, notes: 0, somme: 0 };

/**
 * Le contenu de départ, placé dans la ville choisie à l'inscription.
 * Il remplace la base de données en attendant qu'elle existe.
 */
export function creerDemo(moi: Moi): Etat {
  const ville = moi.ville;
  const centre = VILLES[ville as Ville];
  const lieu = (quartier: string, adresse: string, nord: number, est: number) => ({
    ville,
    quartier,
    adresse,
    latitude: centre.latitude + nord,
    longitude: centre.longitude + est,
  });

  const personne = (id: string, prenom: string, soiree = rien, repas = rien): Personne => ({
    id,
    prenom,
    ville,
    bilan: { soiree, repas },
  });

  // Lieux inventés : annoncer du monde dans un vrai bar serait mentir.
  const zinc: Lieu = {
    ...lieu('Vieux quartier', '17 rue du Zinc', 0.006, 0.0),
    lieu: { id: 'demo-zinc', nom: 'Le Petit Zinc', theme: 'apero' },
  };
  const tunnel: Lieu = {
    ...lieu('Quartier des quais', '40 quai du Port', 0.009, -0.007),
    lieu: { id: 'demo-tunnel', nom: 'Le Tunnel', theme: 'boite' },
  };
  const parc: Lieu = {
    ...lieu('Côté parc', 'Entrée nord du parc', 0.013, 0.011),
    lieu: { id: 'demo-parc', nom: 'Le grand parc', theme: 'pleinair' },
  };
  const sortie = (l: Lieu, jours: number, ...qui: string[]) =>
    qui.map((personne) => ({ lieu: l.lieu.id, personne, jour: dans(jours, 21) }));

  const base = { prive: false, prix: 0, groupesBienvenus: false } satisfies Partial<Evenement>;

  return {
    moi,
    personnes: [
      personne('ines', 'Inès', { evenements: 8, notes: 36, somme: 177 }, { evenements: 3, notes: 12, somme: 58 }),
      personne('lea', 'Léa', { evenements: 2, notes: 8, somme: 37 }, { evenements: 7, notes: 30, somme: 145 }),
      personne('sam', 'Sam', { evenements: 9, notes: 40, somme: 188 }),
      personne('mehdi', 'Mehdi', rien, { evenements: 9, notes: 41, somme: 191 }),
      personne('zoe', 'Zoé', { evenements: 6, notes: 22, somme: 101 }),
      personne('jade', 'Jade', rien, { evenements: 5, notes: 18, somme: 81 }),
      personne('karim', 'Karim', { evenements: 2, notes: 9, somme: 43 }),
      personne('noe', 'Noé'),
      personne('alice', 'Alice'),
      personne('oscar', 'Oscar'),
      personne('emma', 'Emma'),
    ],
    evenements: [
      {
        ...base,
        ...lieu('Centre-ville', '12 rue des Fêtes', 0.004, 0.006),
        id: 'confettis',
        type: 'soiree',
        theme: 'boite',
        titre: 'Minuit sous confettis',
        photo: 'confettis',
        date: dans(5, 22),
        hote: 'sam',
        prix: 25,
        places: 80,
        inscrits: ['karim', 'zoe', 'emma', 'oscar', 'alice'],
        groupesBienvenus: true,
      },
      {
        ...base,
        ...lieu('Vieux quartier', '3 place du Marché, 2e étage', -0.006, -0.008),
        id: 'cremaillere',
        type: 'soiree',
        theme: 'appart',
        titre: 'Crémaillère chez Inès',
        photo: 'toast',
        date: dans(2, 20),
        hote: 'ines',
        prix: 5,
        places: 20,
        inscrits: ['karim', 'lea', 'sam', 'noe'],
        apports: [
          { id: 'a1', nom: 'Glaçons', icone: 'glacons' },
          { id: 'a2', nom: 'Enceinte', icone: 'enceinte', par: 'karim' },
          { id: 'a3', nom: 'Softs', icone: 'softs' },
          { id: 'a4', nom: 'Gobelets', icone: 'gobelets', par: 'lea' },
          { id: 'a5', nom: 'Pizzas', icone: 'pizzas' },
        ],
        cadeau: {
          nom: 'Une platine vinyle',
          objectif: 150,
          dons: [
            { id: 'd1', par: 'sam', montant: 30 },
            { id: 'd2', par: 'lea', montant: 25 },
            { id: 'd3', par: 'karim', montant: 20 },
          ],
        },
        groupesBienvenus: true,
      },
      {
        ...base,
        ...lieu('Près de la gare', '8 rue du Four', -0.009, 0.007),
        id: 'raclette',
        type: 'repas',
        theme: 'table',
        titre: 'Raclette chez Léa',
        photo: 'diner',
        date: dans(3, 19, 30),
        hote: 'lea',
        places: 8,
        inscrits: ['sam', 'karim', 'alice', 'emma'],
        apports: [
          { id: 'b1', nom: 'Fromage', icone: 'pizzas', par: 'lea' },
          { id: 'b2', nom: 'Charcuterie', icone: 'couverts', par: 'sam' },
          { id: 'b3', nom: 'Dessert', icone: 'gateau' },
          { id: 'b4', nom: 'Boissons', icone: 'softs' },
        ],
        regimes: { alice: 'Végétarien', emma: 'Sans noix' },
        courses: { nom: 'Les courses', dons: [{ id: 'd4', par: 'lea', montant: 48 }] },
      },
      {
        ...base,
        ...tunnel,
        adresseVisible: true,
        id: 'tunnel',
        type: 'soiree',
        theme: 'boite',
        titre: 'Tunnel rose',
        photo: 'club',
        date: dans(6, 23, 30),
        hote: 'zoe',
        prix: 12,
        places: 120,
        inscrits: ['oscar', 'emma'],
        groupesBienvenus: true,
      },
      {
        ...base,
        ...lieu('Centre-ville', '5 rue des Voix', 0.001, -0.012),
        id: 'karaoke',
        type: 'soiree',
        theme: 'karaoke',
        titre: 'Karaoké chez Sam',
        photo: 'scene',
        date: dans(4, 21),
        hote: 'sam',
        places: 15,
        inscrits: ['karim', 'ines'],
        apports: [
          { id: 'c1', nom: 'Micros', icone: 'micro', par: 'sam' },
          { id: 'c2', nom: 'Softs', icone: 'softs' },
          { id: 'c3', nom: 'Guirlande', icone: 'guirlande' },
        ],
      },
      {
        ...base,
        ...parc,
        adresseVisible: true,
        id: 'jardin',
        type: 'soiree',
        theme: 'pleinair',
        titre: 'Guirlandes et grillades',
        photo: 'terrasse',
        date: dans(8, 17),
        hote: 'zoe',
        places: 30,
        inscrits: ['noe', 'jade'],
        apports: [
          { id: 'f1', nom: 'Chaises', icone: 'chaises' },
          { id: 'f2', nom: 'Jeux', icone: 'jeux', par: 'noe' },
        ],
        groupesBienvenus: true,
      },
      {
        ...base,
        ...lieu('Halles', '1 allée des Halles', -0.003, 0.014),
        id: 'tablee',
        type: 'repas',
        theme: 'table',
        titre: 'Grande tablée du marché',
        photo: 'tablee',
        date: dans(9, 12, 30),
        hote: 'mehdi',
        prix: 15,
        places: 24,
        inscrits: ['jade', 'alice', 'noe', 'oscar'],
        regimes: { jade: 'Sans gluten' },
      },
      {
        ...base,
        ...zinc,
        adresseVisible: true,
        id: 'apero',
        type: 'soiree',
        theme: 'apero',
        titre: 'Apéro des voisins',
        photo: 'bar',
        date: dans(1, 18, 30),
        hote: 'ines',
        places: 12,
        inscrits: ['lea', 'emma'],
        apports: [{ id: 'g1', nom: 'De quoi grignoter' }],
      },
      {
        ...base,
        ...lieu('Quartier des quais', '22 quai du Port', 0.011, -0.002),
        id: 'concert',
        type: 'soiree',
        theme: 'concert',
        titre: 'Release party',
        photo: 'concert',
        date: dans(12, 21),
        hote: 'karim',
        prix: 8,
        places: 60,
        inscrits: ['sam'],
        groupesBienvenus: true,
      },
      {
        ...base,
        ...lieu('Côté parc', '9 avenue du Parc', 0.012, 0.008),
        id: 'burgers',
        type: 'repas',
        theme: 'table',
        titre: 'Burgers maison',
        photo: 'cuisine',
        date: dans(-2, 19),
        hote: 'jade',
        places: 8,
        inscrits: ['moi', 'mehdi', 'alice', 'noe'],
      },
    ],
    groupes: [
      { id: 'bande', nom: 'La bande à Léa', membres: ['lea', 'karim', 'sam', 'moi'] },
      { id: 'coloc', nom: 'Coloc du sixième', membres: ['mehdi', 'jade', 'alice', 'noe'] },
      { id: 'levetard', nom: 'Les lève-tard', membres: ['zoe', 'oscar', 'emma'] },
    ],
    dispos: [
      {
        id: 'dispo1',
        groupe: 'coloc',
        envie: 'apero',
        jour: dans(0, 23, 59),
        quartier: zinc.lieu.nom,
        lieu: zinc.lieu.id,
        latitude: centre.latitude + 0.006,
        longitude: centre.longitude,
        mot: 'Un bar, puis on voit.',
      },
      {
        id: 'dispo2',
        groupe: 'levetard',
        envie: 'boite',
        jour: dans(1, 23, 59),
        quartier: tunnel.lieu.nom,
        lieu: tunnel.lieu.id,
        latitude: centre.latitude + 0.009,
        longitude: centre.longitude - 0.007,
        mot: 'On cherche du monde pour danser.',
      },
    ],
    lieux: [zinc, tunnel, parc],
    sorties: [
      ...sortie(zinc, 0, 'ines', 'karim', 'sam', 'lea'),
      ...sortie(tunnel, 0, 'zoe', 'oscar', 'emma', 'sam'),
      ...sortie(parc, 0, 'noe', 'jade'),
      ...sortie(tunnel, 1, 'karim', 'ines', 'alice'),
    ],
    conversations: [
      {
        id: 'conv-bande',
        titre: 'La bande à Léa',
        membres: ['lea', 'karim', 'sam', 'moi'],
        groupe: 'bande',
        nonLus: 2,
        messages: [
          { id: 'm1', par: 'lea', texte: 'On fait quoi cette semaine ?', date: dans(-1, 20, 41) },
          {
            id: 'm2',
            par: 'karim',
            texte: "Il y a la soirée d'Inès, non ?",
            date: dans(-1, 20, 44),
            evenement: 'cremaillere',
          },
          { id: 'm3', par: 'karim', texte: "Je ramène l'enceinte.", date: dans(-1, 20, 45) },
        ],
      },
    ],
    notes: [
      {
        evenement: 'passe1',
        hote: 'ines',
        type: 'soiree',
        par: 'karim',
        etoiles: 5,
        tops: ["L'accueil"],
        mot: 'Accueil parfait, on reviendra.',
      },
      {
        evenement: 'passe1',
        hote: 'ines',
        type: 'soiree',
        par: 'zoe',
        etoiles: 4,
        tops: ['La musique'],
        mot: 'Playlist au top, un peu serré.',
      },
      {
        evenement: 'passe2',
        hote: 'lea',
        type: 'repas',
        par: 'sam',
        etoiles: 5,
        tops: ['Le repas'],
        mot: 'La meilleure tarte de la ville.',
      },
      {
        evenement: 'passe3',
        hote: 'sam',
        type: 'soiree',
        par: 'ines',
        etoiles: 5,
        tops: ["L'ambiance"],
        mot: 'On a chanté jusque tard.',
      },
    ],
    favoris: [],
  };
}
