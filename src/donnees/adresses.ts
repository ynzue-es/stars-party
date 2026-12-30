import type { Endroit, Theme } from './types';

/** Les établissements où l'on peut se donner rendez-vous, et l'ambiance qui leur donne une icône. */
const LIEUX: Record<string, Theme> = {
  nightclub: 'boite',
  bar: 'apero',
  pub: 'apero',
  biergarten: 'apero',
  restaurant: 'table',
  cafe: 'table',
  fast_food: 'table',
  food_court: 'table',
  karaoke_box: 'karaoke',
  music_venue: 'concert',
  concert_hall: 'concert',
  events_venue: 'concert',
  theatre: 'concert',
  arts_centre: 'concert',
  stadium: 'concert',
  dance: 'boite',
  bowling_alley: 'apero',
  park: 'pleinair',
  garden: 'pleinair',
  beach_resort: 'pleinair',
};

type Trouvaille = {
  properties: {
    osm_type: string;
    osm_id: number;
    osm_key: string;
    osm_value: string;
    name?: string;
    housenumber?: string;
    street?: string;
    locality?: string;
    district?: string;
    city?: string;
    postcode?: string;
    countrycode?: string;
  };
  geometry: { coordinates: [number, number] };
};

/** Traduit une réponse de Photon. Rend `null` pour ce qui n'est ni une adresse ni un lieu de sortie. */
export function lireTrouvaille({ properties: p, geometry }: Trouvaille): Endroit | null {
  const theme = p.osm_key === 'amenity' || p.osm_key === 'leisure' ? LIEUX[p.osm_value] : undefined;
  const lieu = theme && p.name ? { id: `${p.osm_type}${p.osm_id}`, nom: p.name, theme } : undefined;
  const rue = p.street ?? (p.osm_key === 'highway' ? p.name : undefined);
  // Un commerce quelconque n'est pas une adresse : l'afficher par sa seule rue serait incompréhensible.
  const autre = !lieu && p.name && p.osm_key !== 'highway';
  if (p.countrycode !== 'FR' || !p.city || autre || (!lieu && !rue)) return null;
  const [longitude, latitude] = geometry.coordinates;
  return {
    lieu,
    adresse: [[p.housenumber, rue].filter(Boolean).join(' '), [p.postcode, p.city].filter(Boolean).join(' ')]
      .filter(Boolean)
      .join(', '),
    quartier: p.locality ?? p.district ?? p.city,
    ville: p.city,
    latitude,
    longitude,
  };
}

/** À une cinquantaine de kilomètres : au-delà, on n'y sort pas ce soir. */
const proche = (e: Endroit, centre: { latitude: number; longitude: number }) =>
  Math.abs((e.latitude ?? 0) - centre.latitude) < 0.5 && Math.abs((e.longitude ?? 0) - centre.longitude) < 0.7;

/**
 * Cherche une adresse ou un lieu, les plus proches de `centre` d'abord.
 * ponytail: serveur public de Photon (OpenStreetMap), sans clé mais sans garantie. À héberger ou à
 * remplacer quand l'app aura du trafic.
 */
export async function chercherEndroits(
  texte: string,
  centre: { latitude: number; longitude: number },
  lieuxSeulement: boolean,
  signal: AbortSignal,
): Promise<Endroit[]> {
  const url =
    `https://photon.komoot.io/api/?q=${encodeURIComponent(texte)}&limit=15&lang=fr` +
    `&lat=${centre.latitude}&lon=${centre.longitude}&zoom=12&location_bias_scale=0.2` +
    (lieuxSeulement ? '&osm_tag=amenity&osm_tag=leisure' : '');
  const reponse = await fetch(url, { signal });
  if (!reponse.ok) throw new Error(`Photon a répondu ${reponse.status}`);
  const { features } = (await reponse.json()) as { features: Trouvaille[] };
  const vus = new Set<string>();
  return features
    .map(lireTrouvaille)
    .filter((e): e is Endroit => {
      const cle = e ? `${e.lieu?.nom}${e.adresse}` : '';
      if (!e || vus.has(cle) || (lieuxSeulement && !(e.lieu && proche(e, centre)))) return false;
      vus.add(cle);
      return true;
    })
    .slice(0, 5);
}
