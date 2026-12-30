import { couleurs } from './theme';

const { violet, violetFonce, mauve, lilas, encre, jaune, jauneFonce, jauneClair, blanc } = couleurs;
/** Le gris des enceintes et des vêtements dans les illustrations. */
const ardoise = '#4A4453';

/** Étoile effilée à facettes : une moitié claire, une moitié foncée. */
const etoile = (x: number, y: number, r: number, clair: string, fonce: string) => {
  const c = r * 0.17;
  const facette = (a: string, b: string, d: string) => `M${x} ${y}L${a}L${b}L${d}Z`;
  const [h, d, b, g] = [`${x} ${y - r}`, `${x + r} ${y}`, `${x} ${y + r}`, `${x - r} ${y}`];
  const [hd, bd, bg, hg] = [`${x + c} ${y - c}`, `${x + c} ${y + c}`, `${x - c} ${y + c}`, `${x - c} ${y - c}`];
  return (
    `<path d="${facette(hg, h, hd)}${facette(hd, d, bd)}${facette(bd, b, bg)}${facette(bg, g, hg)}" fill="${clair}"/>` +
    `<path d="M${x} ${y}V${y - r}L${hd}ZM${x} ${y}H${x + r}L${bd}ZM${x} ${y}V${y + r}L${bg}ZM${x} ${y}H${x - r}L${hg}Z" fill="${fonce}"/>`
  );
};

/** Trait de détail. Toujours fin : c'est lui qui rapproche ces dessins des illustrations. */
const trait = (d: string, couleur: string = encre, epaisseur = 1.8) =>
  `<path d="${d}" fill="none" stroke="${couleur}" stroke-width="${epaisseur}" stroke-linecap="round" stroke-linejoin="round"/>`;

const note = (x: number, y: number) =>
  `<ellipse cx="${x}" cy="${y}" rx="3.600" ry="2.700" transform="rotate(-20 ${x} ${y})" fill="${encre}"/>` +
  `<ellipse cx="${x + 12}" cy="${y - 3}" rx="3.600" ry="2.700" transform="rotate(-20 ${x + 12} ${y - 3})" fill="${encre}"/>` +
  trait(`M${x + 3.2} ${y - 1}V${y - 16}L${x + 15.2} ${y - 19}V${y - 4}M${x + 3.2} ${y - 12}L${x + 15.2} ${y - 15}`);

/**
 * Les catégories de l'accueil, accordées aux illustrations Storyset : des aplats sans contour, une ombre
 * d'un côté, des détails au trait fin. Dessinées sur une grille de 100.
 */
export const DESSINS = {
  pourtoi:
    etoile(43, 56, 40, '#A94DFF', violetFonce) +
    etoile(81, 21, 17, jaune, jauneFonce) +
    etoile(80, 86, 9, mauve, '#B98AF0') +
    trait('M14 22V30M10 26H18') +
    '<circle cx="60" cy="10" r="1.900" fill="' + encre + '"/>',
  soiree:
    trait('M33 62C31 72 39 78 46 97M71 57C72 72 58 80 50 97M52 47C53 66 49 76 48 97', encre, 1.5) +
    `<path d="M52 4C63 4 70 12 70 23C70 35 60 45 52 45S34 35 34 23C34 12 41 4 52 4ZM49 49L52 44L55 49Z" fill="${mauve}"/>` +
    `<path d="M72 14C84 14 91 23 91 34C91 46 81 55 72 55S54 46 54 34C54 23 61 14 72 14ZM69 59L72 54L75 59Z" fill="${jaune}"/>` +
    `<path d="M72 14C84 14 91 23 91 34C91 46 81 55 72 55C82 47 86 28 72 14Z" fill="${jauneFonce}"/>` +
    `<path d="M31 16C44 16 52 26 52 38C52 51 41 61 31 61S10 51 10 38C10 26 18 16 31 16ZM28 65.500L31 60L34 65.500Z" fill="${violet}"/>` +
    `<path d="M31 16C44 16 52 26 52 38C52 51 41 61 31 61C43 52 47 31 31 16Z" fill="${violetFonce}"/>` +
    trait('M17 36C17.500 29 21 24.500 26 23', blanc) +
    trait('M60 31C60.500 26 63 22.500 67 21', blanc) +
    trait('M10 76L15 79M20 88L22 83M80 72L84 68M78 86H83', violet),
  repas:
    trait('M36 20C32 15 40 12 36 6M50 16C46 11 54 8 50 2M64 20C60 15 68 12 64 6', mauve, 2) +
    `<circle cx="50" cy="30" r="4.500" fill="${encre}"/>` +
    `<path d="M14 74C14 50 30 35 50 35S86 50 86 74Z" fill="${jaune}"/><path d="M50 35C70 35 86 50 86 74H70C71 56 64 42 50 35Z" fill="${jauneFonce}"/>` +
    trait('M22 66C24 54 31 46 40 42.500', blanc, 2) +
    `<path d="M6 74H94C93 80 88 83 82 83H18C12 83 7 80 6 74Z" fill="${violet}"/><path d="M60 74H94C93 80 88 83 82 83H56Z" fill="${violetFonce}"/>` +
    trait('M10 77.500H50', mauve, 1.4) +
    trait('M26 91H74', encre),
  boite:
    `<path d="M30 60L2 96H26ZM70 60L98 96H74Z" fill="${lilas}"/><path d="M44 66L34 98H66L56 66Z" fill="${jauneClair}"/>` +
    trait('M50 2V15') +
    `<rect x="45.500" y="13" width="9" height="5" rx="1" fill="${encre}"/><circle cx="50" cy="48" r="31" fill="${violet}"/>` +
    `<path d="M50 17A31 31 0 0 1 50 79C72 66 72 32 50 17Z" fill="${violetFonce}"/>` +
    `<path d="M29 37.500H37.500L36.500 48H27.500ZM50 27H60L62.500 37.500H50Z" fill="${mauve}"/><path d="M37.500 48H50V58.500H38.500ZM62.500 58.500H71L65 69H58.500Z" fill="${jaune}"/><path d="M41 27H50V37.500H38.500Z" fill="${lilas}"/>` +
    trait('M27 27H73M21 37.500H79M19 48H81M21 58.500H79M27 69H73M50 17V79M50 17C32 30 32 66 50 79C68 66 68 30 50 17M50 17C16 32 16 64 50 79C84 64 84 32 50 17', lilas, 1.2) +
    etoile(80, 18, 10, jaune, jauneFonce) +
    etoile(17, 24, 6, mauve, '#B98AF0'),
  pleinair:
    `<circle cx="60" cy="34" r="19" fill="${jaune}"/><path d="M60 15A19 19 0 0 1 60 53C72 45 72 24 60 15Z" fill="${jauneFonce}"/>` +
    trait('M60 4V9M81 13L77.500 16.500M90 34H85M39 13L42.500 16.500M30 34H35M81 55L77.500 51.500', jauneFonce, 2) +
    `<path d="M34 90C44 60 80 52 95 90Z" fill="${mauve}"/><path d="M3 90C10 70 40 62 66 90Z" fill="${lilas}"/>` +
    `<path d="M25 32C36 42 39 58 25 76C11 58 14 42 25 32Z" fill="${violet}"/><path d="M25 32C36 42 39 58 25 76Z" fill="${violetFonce}"/>` +
    trait('M25 44V90M25 58L31 51M25 66L32.500 59M25 58L19 51M25 66L17.500 59', lilas, 1.3) +
    trait('M25 76V90', encre) +
    `<path d="M80 52C87 59 88 68 80 79C72 68 73 59 80 52Z" fill="${violet}"/>` +
    trait('M80 60V88M80 69L84 65M80 69L76 65', encre, 1.4) +
    trait('M4 90H96', encre),
  apero:
    trait('M62 40L76 6L86 9', violet, 2.6) +
    `<circle cx="24" cy="29" r="14" fill="${jauneFonce}"/><circle cx="24" cy="29" r="11" fill="${jauneClair}"/>` +
    trait('M24 19V39M14 29H34M17 22L31 36M31 22L17 36', jauneFonce, 1.3) +
    `<path d="M14 30H82L48 66Z" fill="${lilas}"/><path d="M22.500 39H73.500L48 66Z" fill="${violet}"/><path d="M52 39H73.500L48 66Z" fill="${violetFonce}"/>` +
    `<circle cx="42" cy="46" r="4" fill="${jaune}"/><circle cx="51" cy="44" r="4" fill="${jaune}"/>` +
    trait('M34 49L62 40', encre, 1.4) +
    trait('M14 30H82L48 66ZM48 66V91M32 92H64') +
    trait('M21 33L30 42.500', blanc) +
    etoile(84, 66, 8, mauve, '#B98AF0'),
  appart:
    `<rect x="66" y="16" width="9" height="20" fill="${ardoise}"/><path d="M18 44L50 17L82 44V90H18Z" fill="${lilas}"/><path d="M50 17L82 44V90H50Z" fill="${mauve}"/>` +
    `<path d="M50 9L93 45L89 50L50 18L11 50L7 45Z" fill="${violet}"/><path d="M50 9L93 45L89 50L50 18Z" fill="${violetFonce}"/>` +
    `<rect x="26" y="54" width="17" height="17" rx="1" fill="${jaune}"/><path d="M57 90V60A8.500 8.500 0 0 1 74 60V90Z" fill="${violet}"/><circle cx="50" cy="36" r="6" fill="${jaune}"/>` +
    trait('M34.500 54V71M26 62.500H43M24 73H45M50 30V42M44 36H56', encre, 1.4) +
    trait('M61 62V84M65.500 60V84', mauve, 1.2) +
    `<circle cx="70" cy="74" r="1.600" fill="${jaune}"/>` +
    trait('M8 90H92') +
    trait('M87 90V74M87 82C92 80 94 76 93 71C88 73 86 77 87 82M87 86C82 85 79 81 79 76C84 77 87 81 87 86', violetFonce, 1.4),
  karaoke:
    trait('M22 84C22 98 56 100 60 87S76 76 84 84', encre, 1.6) +
    `<g transform="rotate(38 50 46)"><path d="M41 46H59L55.500 94H44.500Z" fill="${ardoise}"/><path d="M50 46H59L55.500 94H50Z" fill="${encre}"/>` +
    `<circle cx="50" cy="23" r="19" fill="${violet}"/><path d="M50 4A19 19 0 0 1 50 42C62 34 62 12 50 4Z" fill="${violetFonce}"/>` +
    trait('M35 12H65M31 20H69M32 29H68M37 37H63M50 4V42M41 6C36 16 36 30 41 40M59 6C64 16 64 30 59 40', mauve, 1.2) +
    `<rect x="36" y="40" width="28" height="7" rx="2" fill="${jaune}"/><path d="M50 40H62A2 2 0 0 1 64 42V45A2 2 0 0 1 62 47H50Z" fill="${jauneFonce}"/><rect x="47.500" y="55" width="5" height="9" rx="2.500" fill="${mauve}"/></g>` +
    note(16, 34) +
    etoile(88, 60, 8, jaune, jauneFonce),
  concert:
    `<rect x="22" y="12" width="48" height="80" rx="3" fill="${ardoise}"/><path d="M58 12H67A3 3 0 0 1 70 15V89A3 3 0 0 1 67 92H58Z" fill="${encre}"/>` +
    `<circle cx="44" cy="30" r="10" fill="${encre}"/><circle cx="44" cy="30" r="7" fill="${jaune}"/><circle cx="44" cy="30" r="2.600" fill="${encre}"/>` +
    `<circle cx="44" cy="65" r="19" fill="${encre}"/><circle cx="44" cy="65" r="15.500" fill="${violet}"/><path d="M44 49.500A15.500 15.500 0 0 1 44 80.500C54 74 54 56 44 49.500Z" fill="${violetFonce}"/><circle cx="44" cy="65" r="5.500" fill="${lilas}"/>` +
    '<circle cx="44" cy="65" r="10.500" fill="none" stroke="' + mauve + '" stroke-width="1.200"/>' +
    trait('M26.500 16.500H27M26.500 87.500H27M61 16.500H61.500M61 87.500H61.500', mauve, 2.2) +
    trait('M13 50C9 58 9 70 13 78M6 45C0 56 0 72 6 83', mauve) +
    trait('M14 93H80') +
    note(78, 34),
} as const;

export type NomDessin = keyof typeof DESSINS;
