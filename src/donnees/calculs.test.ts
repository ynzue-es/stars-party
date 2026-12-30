import assert from 'node:assert/strict';
import { test } from 'node:test';

import { lireTrouvaille } from './adresses.ts';
import { aNoter, attendus, classement, filtrer, ou, position, restantes, visibles } from './calculs.ts';
import type { Etat, Evenement } from './types.ts';

const maintenant = new Date('2027-01-10T12:00:00').getTime();

const evenement = (plus: Partial<Evenement> = {}): Evenement => ({
  id: 'e',
  type: 'soiree',
  theme: 'appart',
  titre: 'Crémaillère',
  photo: 'toast',
  date: '2027-01-12T20:00:00',
  ville: 'Lyon',
  quartier: 'Centre',
  adresse: '',
  latitude: 0,
  longitude: 0,
  hote: 'ines',
  prive: false,
  prix: 0,
  places: 3,
  inscrits: [],
  groupesBienvenus: false,
  ...plus,
});

const etat = (plus: Partial<Etat>): Etat => ({
  moi: { id: 'moi', prenom: 'Tom', ville: 'Lyon', envies: [] },
  personnes: [],
  evenements: [],
  groupes: [],
  dispos: [],
  lieux: [],
  sorties: [],
  conversations: [],
  notes: [],
  favoris: [],
  ...plus,
});

test("un événement privé reste caché tant qu'on n'y est pas", () => {
  const prive = evenement({ prive: true });
  assert.equal(visibles(etat({ evenements: [prive] }), maintenant).length, 0);
  assert.equal(visibles(etat({ evenements: [{ ...prive, inscrits: ['moi'] }] }), maintenant).length, 1);
});

test("l'adresse exacte ne se voit que si elle est publique, ou si on est inscrit", () => {
  const e = evenement({ adresse: '3 rue du Four', latitude: 45.76412, longitude: 4.83571 });
  assert.equal(ou(e, 'moi'), 'Centre');
  assert.deepEqual(position(e, 'moi'), { latitude: 45.765, longitude: 4.835 });
  assert.equal(ou({ ...e, inscrits: ['moi'] }, 'moi'), '3 rue du Four');
  assert.equal(ou({ ...e, adresseVisible: true }, 'moi'), '3 rue du Four');
});

test('un lieu compte chaque personne une fois, et jamais les événements privés ou à adresse cachée', () => {
  const zinc = { id: 'zinc', nom: 'Le Zinc', theme: 'apero' as const };
  const jour = '2027-01-12T21:00:00';
  const base = etat({
    sorties: [
      { lieu: 'zinc', personne: 'a', jour },
      { lieu: 'zinc', personne: 'hier', jour: '2027-01-11T21:00:00' },
    ],
    groupes: [{ id: 'g', nom: 'G', membres: ['a', 'b'] }],
    dispos: [{ id: 'd', groupe: 'g', envie: 'apero', jour, quartier: '', lieu: 'zinc', latitude: 0, longitude: 0, mot: '' }],
  });
  const avec = (plus: Partial<Evenement>) =>
    attendus({ ...base, evenements: [evenement({ lieu: zinc, inscrits: ['c'], ...plus })] }, 'zinc', jour).sort();
  assert.deepEqual(avec({ adresseVisible: true }), ['a', 'b', 'c', 'ines']);
  assert.deepEqual(avec({ adresseVisible: true, prive: true }), ['a', 'b']);
  assert.deepEqual(avec({}), ['a', 'b']);
});

test('une boîte devient un lieu, une maison une simple adresse', () => {
  const p = { osm_type: 'N', osm_id: 1, city: 'Lyon', postcode: '69002', countrycode: 'FR', locality: 'Confluence' };
  const geometry = { coordinates: [4.8, 45.7] as [number, number] };
  const boite = { ...p, osm_key: 'amenity', osm_value: 'nightclub', name: 'Le Club', street: 'Quai Rambaud' };
  const maison = { ...p, osm_key: 'place', osm_value: 'house', housenumber: '12', street: 'Rue Mercière' };
  assert.equal(lireTrouvaille({ properties: boite, geometry })?.lieu?.id, 'N1');
  assert.equal(lireTrouvaille({ properties: maison, geometry })?.adresse, '12 Rue Mercière, 69002 Lyon');
  assert.equal(lireTrouvaille({ properties: maison, geometry })?.lieu, undefined);
  assert.equal(lireTrouvaille({ properties: { ...maison, countrycode: 'BE' }, geometry }), null);
});

test("l'hôte compte dans les places", () => {
  assert.equal(restantes(evenement({ inscrits: ['a'] })), 1);
  assert.equal(restantes(evenement({ inscrits: ['a', 'b', 'c'] })), 0);
});

test('la recherche ignore les accents et la casse', () => {
  assert.equal(filtrer([evenement()], 'pourtoi', 'CREMAILLERE', []).length, 1);
  assert.equal(filtrer([evenement()], 'repas', '', []).length, 0);
});

test('on ne note que ce à quoi on est allé, une seule fois', () => {
  const passe = evenement({ date: '2027-01-08T20:00:00', inscrits: ['moi'] });
  const note = { evenement: 'e', hote: 'ines', type: 'soiree' as const, par: 'moi', etoiles: 5, tops: [], mot: '' };
  assert.equal(aNoter(etat({ evenements: [passe] }), maintenant).length, 1);
  assert.equal(aNoter(etat({ evenements: [{ ...passe, inscrits: [] }] }), maintenant).length, 0);
  assert.equal(aNoter(etat({ evenements: [passe], notes: [note] }), maintenant).length, 0);
});

test('le classement demande cinq événements et trie par moyenne', () => {
  const vide = { evenements: 0, notes: 0, somme: 0 };
  const hote = (id: string, evenements: number, notes: number, somme: number) => ({
    id,
    prenom: id,
    ville: 'Lyon',
    bilan: { soiree: { evenements, notes, somme }, repas: vide },
  });
  const personnes = [hote('b', 6, 10, 40), hote('a', 5, 10, 48), hote('neuf', 1, 1, 5)];
  const ordre = classement(etat({ personnes }), 'Lyon', maintenant).map((ligne) => ligne.personne.id);
  assert.deepEqual(ordre, ['a', 'b']);
});
