import assert from 'node:assert/strict';
import { test } from 'node:test';

import { aNoter, classement, filtrer, restantes, visibles } from './calculs.ts';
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
