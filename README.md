<p align="center">
  <img src="docs/banniere.png" alt="Stars Party : trouve ta soirée ou ton repas, ou lance le tien." width="100%">
</p>

<p align="center">
  <b>L'app pour organiser une soirée ou un repas, et trouver avec qui sortir.</b><br>
  iOS d'abord, avec Expo
</p>

> **Où en est le projet :** tous les écrans existent et l'app se parcourt en entier, avec des événements de démonstration. Il n'y a pas encore de serveur : tout reste sur le téléphone, et les autres personnes sont fictives. Les images d'écrans de cette page sont des maquettes.

## L'idée

Organiser une soirée, c'est souvent un groupe de messages où personne ne sait qui ramène quoi. Et quand rien n'est prévu, on reste chez soi alors que d'autres groupes cherchent aussi à sortir.

Stars Party répond aux deux :

- **Tu organises.** Une soirée ou un repas, privé ou public, avec la liste de ce que chacun apporte.
- **Tu cherches.** Les événements autour de toi, par envie ou sur une carte.
- **Ton groupe est dispo.** Pas besoin d'événement : vous dites que vous sortez ce soir, un autre groupe vous rejoint.

## Sortir

<img src="docs/ecrans-sortir.png" alt="Maquettes : bienvenue, accueil, carte et groupes dispo" width="100%">

- **Accueil** : une grande photo à la fois, rangée par thème (soirées, repas, boîtes, karaoké…).
- **Carte** : tous les événements publics et les groupes dispo autour de soi.
- **Groupes dispo** : on indique qui sort, pour faire quoi et quand. Un autre groupe répond « On vous suit » et la conversation s'ouvre.
- **Messages** : à deux, en groupe, ou autour d'un événement.

## Organiser

<img src="docs/ecrans-organiser.png" alt="Maquettes : choix soirée ou repas, création d'un repas, fiche d'un repas et classement" width="100%">

La première question est toujours la même : **une soirée ou un repas ?** Les options changent ensuite, et on n'active que ce qui sert.

| | Soirée | Repas |
|---|---|---|
| Sur invitation ou public | oui | oui |
| Ce que chacun apporte | Inventaire : glaçons, enceinte, gobelets | Qui prépare quoi : plat, dessert, boissons |
| Places | Nombre d'invités | Couverts à table |
| Argent | Prix d'entrée, cagnotte | Partage des courses |
| En plus | Cadeau commun, ouverture aux groupes dispo | Allergies et régimes |

### Noter et classer

Le lendemain, les invités donnent de une à cinq étoiles et disent ce qui était top. Les hôtes les mieux notés montent dans le classement de leur ville.

- Seules les personnes venues peuvent noter.
- On entre dans le classement à partir de cinq événements, pour qu'une seule bonne note ne suffise pas.

## La direction artistique

Vif, simple, reconnaissable à son étoile.

| Couleur | Code | Usage |
|---|---|---|
| Violet | `#8F1FFF` | Action principale, logo, onglet actif |
| Encre | `#1C1C1E` | Texte, bouton secondaire |
| Jaune | `#FFC52E` | Les repas et les étoiles des notes, avec du texte encre |
| Mauve | `#CFA8FF` | Accents et reflets |
| Lilas | `#EEE2FF` | Fond des illustrations |
| Brume | `#F5F2F9` | Champs et cartes |

- **Violet pour une soirée, jaune pour un repas** : sur la carte, les prix, les fiches et la confirmation. Les boutons restent violets.
- **L'étoile** à quatre branches est partout : logo, notes, jauge du cadeau. En grand, elle est coupée par le bord de l'écran.
- **La police** est Urbanist, en 500, 700 et 800.
- **Les dessins maison** : la coupe pour les soirées, la cloche pour les repas, le trophée pour le classement.
- **La barre d'onglets** est celle du système, en Liquid Glass sur iPhone, teintée en violet.
- **Les photos** montrent les événements. **Les illustrations** accompagnent l'arrivée et les écrans vides.
- **Un écran, une idée** : fond blanc, une action violette, peu de cadres. Dans le doute, on enlève.
- **Les icônes aident à lire** : elles remplacent des mots. Une bande sépare chaque partie d'un écran.

Les couleurs, polices et arrondis vivent dans [`src/constants/theme.ts`](src/constants/theme.ts).

## Lancer le projet

Il faut Node.js 22 ou plus récent.

```bash
npm install
npm start
```

Puis `i` pour ouvrir l'app dans le simulateur iPhone, ou scanne le code affiché avec un vrai iPhone (app Expo Go).

L'iPhone passe en premier : chaque écran y est conçu et testé avant le reste. Android suivra avec le même code.

| Commande | Rôle |
|---|---|
| `npm run typecheck` | Vérifie les types |
| `npm run lint` | Vérifie le style du code |
| `npm test` | Vérifie les calculs : places, notes, classement, filtres |

Technique : Expo SDK 58, Expo Router, React Native, TypeScript et `react-native-svg` pour les dessins.

```text
src/
  app/            Les écrans : un fichier, une adresse
    (tabs)/       Explorer, Carte, Créer, Messages, Profil
    nouveau/      La création d'une soirée ou d'un repas
    evenement/    La fiche d'un événement
    groupes/      Groupes dispo et création de groupe
  components/     Écran type, sections, boutons, icônes, dessins
  constants/      Couleurs, thèmes, villes et images
  donnees/        Types, calculs, démonstration et stockage local
assets/           Icônes de l'app, photos et illustrations
site/             Le site et le blog, en Next.js (voir site/README.md)
docs/             Images de ce README
```

## La suite

- [x] **Socle** : navigation, thème, logo, choix soirée ou repas
- [x] **Tous les écrans, en local** : arrivée, accueil, carte, création, fiche, argent, messages, groupes dispo, notes, classement
- [ ] **Le serveur** : comptes, connexion et événements partagés entre téléphones
- [ ] **En direct** : messages, invitations et notifications
- [ ] **Les lieux** : placer un événement à partir de son adresse
- [ ] **Android** : vérifier chaque écran

### Encore à décider

- **Le serveur** : base de données, comptes et messages en direct.
- **Le paiement** : encaisser une entrée ou une cagnotte demande un prestataire agréé.
- **La sécurité** : âge minimum, signalement, blocage et adresse exacte cachée jusqu'à l'acceptation. À régler avant d'ouvrir les événements publics et les groupes dispo.

## Crédits

- [People illustrations by Storyset](https://storyset.com/people), recolorées
- Photos : [Unsplash](https://unsplash.com)
- Police : [Urbanist](https://fonts.google.com/specimen/Urbanist)
