# Petit Roi — apprendre les échecs dès 8 ans

PWA statique pour apprendre les échecs aux enfants : leçons courtes, échiquiers interactifs, exercices corrigés et progression locale. Fonctionne hors ligne et se déploie sur GitHub Pages.

## État actuel : 11 chapitres

Le découpage complet et les objectifs pédagogiques sont dans **[PLAN.md](PLAN.md)**, avec les compléments issus de Lichess (chapitres 10 et 11 et ajouts aux chapitres 1, 3 et 4 intégrés). État actuel : **11 chapitres, 70 leçons, 293 exercices**, tous illustrés par un échiquier et validés par `chess.js`. Les idées d’apprentissage et de visualisation à reprendre plus tard (Duolingo, Chessflare, Lichess, répétition espacée) sont rassemblées dans **[IDEES.md](IDEES.md)**.

- **Chapitre 1 — Le plateau et les pièces** (10 leçons, 34 exercices)
- **Chapitre 2 — Les règles spéciales** (5 leçons, 18 exercices)
- **Chapitre 3 — Échec, défense et tactiques de base** (11 leçons, 42 exercices)
- **Chapitre 4 — Reconnaître les mats** (8 leçons, 56 exercices : les 33 positions vérifiées du catalogue, 13 mats nommés, la méthode Roi + Fou + Cavalier et 5 mats de pièces difficiles à solution unique)
- **Chapitre 5 — Fabriquer et générer un mat** (4 leçons, 16 exercices)
- **Chapitre 6 — Trouver le mat en 1** (5 leçons, 20 exercices, solution unique vérifiée)
- **Chapitre 7 — Stratégie et plan de jeu** (6 leçons, 22 exercices)
- **Chapitre 8 — Fins de partie** (5 leçons, 20 exercices)
- **Chapitre 9 — Jouer, analyser et progresser** (5 leçons, 20 exercices)
- **Chapitre 10 — Tactiques avancées** (6 leçons, 24 exercices)
- **Chapitre 11 — Finales de pions et de tours** (5 leçons, 21 exercices)

Autres fonctionnalités :

- **Défis aléatoires** (`#/defis`) : générateur de positions « mat ou pas mat ? » et « trouve le mat en 1 » à partir de motifs vérifiés et de symétries légales ; solutions uniques contrôlées par `chess.js`.
- Trois types d'exercices : QCM, déplacement d'une pièce sur l'échiquier, clic sur une case.
- Annotations pédagogiques Chessground : flèches pour les coups résolus, cercles pour les cases et annotations explicites sur certains QCM, décrites aussi pour les lecteurs d'écran.
- **Révisions** (`#/revisions`) : les exercices ratés sont enregistrés par profil et reviennent selon une boîte de Leitner locale (1, 3, 7, 14 jours), puis sont maîtrisés après plusieurs réussites.
- **Avis sur une leçon** : un lien préremplit une issue GitHub avec la leçon, l’exercice en cours et la version, sans aucune donnée personnelle.
- **Profils locaux** : plusieurs enfants sur le même appareil, chacun avec son avatar et sa progression séparée.
- Étoiles par leçon (3 si aucune erreur, 2 pour une erreur, 1 sinon) et progression sauvegardée dans le navigateur.
- PWA installable et hors ligne, avec un bouton « Mettre à jour l’application » dans la page Aide et à propos.

## Démarrer

```bash
npm install
npm run dev       # développement, http://localhost:5173/glowing-spoon/
npm test          # validation du contenu et des règles avec chess.js
npm run build     # vérifie TypeScript puis produit dist/
npm run preview   # sert dist/, http://localhost:4173/glowing-spoon/
```

## Profils et avatars

- Au premier lancement, l'application demande de créer un profil : prénom ou pseudo, puis avatar.
- Un profil = un nom, un avatar et sa propre progression. Les profils sont stockés uniquement dans le navigateur (`localStorage`, clé `petit-roi-profiles-v1`) ; aucun compte, aucun serveur.
- Le bouton en haut à droite (avatar + prénom) ouvre la liste des profils : changer de profil, en créer un autre, modifier le nom ou l'avatar, supprimer un profil.
- L'ancienne progression unique (`petit-roi-progress-v1`) est migrée automatiquement vers un profil « Joueur 1 » si elle existe.
- **Avatars** : 6 pièces (pion, cavalier, fou, tour, dame, roi) × 8 palettes de couleurs × 4 fonds (uni, ronds, diagonales, échiquier), soit 192 combinaisons, plus un bouton « Générer un avatar » aléatoire. Les SVG sont dessinés par `src/components/Avatar.tsx` : aucune image externe, aucun droit tiers, tout est libre de droit sous la licence GPL-3.0-or-later du projet.
- Limite : les profils restent sur cet appareil et ce navigateur ; effacer les données du site les supprime. L'export/import de profil n'est pas encore implémenté.

## Mise à jour de l'application

L'identifiant `commit <sha>` est injecté au moment du build par `vite.config.ts` : `GITHUB_SHA` sur GitHub Actions, sinon le hash court du dépôt local. Le service worker est enregistré manuellement avec `updateViaCache: 'none'` et un nouveau build change son precache.

- Dans **Aide et à propos** (`#/aide`), le bouton **« Mettre à jour l’application »** force `registration.update()`, attend le nouveau service worker puis recharge la page. Sans nouvelle version, la page est simplement rechargée. Un message « Mise à jour en cours… » s’affiche, ou « Mise à jour impossible. Vérifie ta connexion. » en cas d’échec.
- Comme GitHub Pages met parfois quelques minutes à publier, ce bouton sert à récupérer immédiatement la dernière version une fois le déploiement terminé.

## Déploiement sur GitHub Pages

1. Dans le dépôt GitHub `elarif/glowing-spoon`, va dans **Settings → Pages** et choisis **Source : GitHub Actions**.
2. Pousse sur `main`. Le workflow `.github/workflows/deploy.yml` installe, teste, construit et publie `dist/` sur GitHub Pages.
3. L'application sera servie sur `https://elarif.github.io/glowing-spoon/`.

Le chemin de base `/glowing-spoon/` est défini dans `vite.config.ts` (`base`, `start_url`, `scope` et `navigateFallback`). Si le dépôt est renommé, mets ces quatre valeurs à jour.

## Structure

```text
src/
  main.tsx              point d'entrée, importe Chessground et les styles
  App.tsx               routage par hash (#/, #/chapitre/1, #/lecon/1-1), en-tête et progression
  router.ts             analyse des routes
  styles.css            styles de l'application
  content/
    types.ts            schéma Leçon / Chapitre / Exercice
    chapter1.ts … chapter11.ts  les 11 chapitres
    mateTemplates.ts    les 33 positions vérifiées pour le générateur
    mateInOneBank.ts    banque de puzzles de mat en 1 (symétries)
    index.ts            liste des chapitres et navigation entre leçons
  avatars.ts            pièces, palettes, fonds et générateur d'avatars
  components/
    Board.tsx           enveloppe Chessground (lecture, déplacement, clic sur case)
    Avatar.tsx          rendu SVG des avatars
    ProfilesView.tsx    création, choix, modification et suppression des profils
    DefisView.tsx       défis aléatoires (mat en 1, mat ou pas)
    HomeView.tsx        accueil, chapitres, progression
    ChapterView.tsx     liste des leçons d'un chapitre
    ExerciseCard.tsx    carte d’exercice réutilisable (QCM, déplacement, case)
    LessonView.tsx      leçon, reprise, étoiles et fin de leçon
    ReviewView.tsx      révision des exercices ratés
    HelpView.tsx        aide, infos parents et mise à jour de l’application
  lib/chess.ts          aides chess.js : coups légaux, application d'un coup UCI, échec/mat/pat
  lib/annotations.ts    flèches et cercles pédagogiques après résolution
  lib/feedback.ts       lien prérempli vers une issue GitHub d’avis de leçon
  lib/generator.ts      générateur « mat ou pas » et « mat en 1 » par symétries légales
  state/progress.ts     étoiles par leçon (fonctions de base)
  state/lessonDraft.ts  brouillon de reprise d’une leçon en cours
  state/reviews.ts      boîte de Leitner et révisions dues
  state/profiles.ts     profils locaux et progression par profil
tests/content.test.ts   vérifie les FEN, les réponses et les règles
tests/plan-coverage.test.ts   vérifie la couverture des 11 chapitres et les solutions
tests/profiles.test.ts  profils, progression et avatars
tests/generator.test.ts générateur et symétries
tests/reviews.test.ts   boîte de Leitner et persistance des révisions
tests/feedback.test.ts  lien d’avis de leçon
public/                 icônes et favicon
```

## Ajouter une leçon ou un exercice

Tout le contenu est dans `src/content/chapter1.ts` à `src/content/chapter11.ts`. Un exercice est l'un des trois types :

- `qcm` : `options` et `answer` (index de la bonne réponse), avec un `fen` facultatif pour afficher un échiquier.
- `move` : `fen`, `answers` (coups UCI acceptés, par exemple `e2e4`, `e1g1`, `b7b8q`), `from` facultatif pour n'autoriser qu'une pièce, `promotion` facultatif.
- `square` : `fen` et `answers` (cases à cliquer).

Chaque exercice a un `prompt`, un `explanation` et éventuellement un `hint`. `npm test` vérifie que chaque FEN est valide, que chaque réponse est légale et que les positions d'échec/mat/pat sont bien classées. Les exercices de déplacement utilisent les coups légaux calculés par `chess.js` : une réponse UCI doit être un coup légal dans la position.

## Pile technique

- Vite 8, TypeScript, Preact 11
- Chessground 9.2.1 pour les échiquiers, chess.js 1.4 pour les règles
- vite-plugin-pwa (Workbox) pour le manifest et le service worker
- Vitest pour les tests

## Licence et attribution

Code de l'application : **GPL-3.0-or-later** (voir `LICENSE`), car le projet utilise Chessground 9.2.1 (Lichess, GPL-3.0-or-later). Les pièces cburnett sont de Colin M.L. Burnett. Le dépôt public doit rester sous licence GPL compatible.

## Prochaines étapes

- Importer une banque de puzzles Lichess CC0 filtrée au build (thèmes `mateIn1`, `backRankMate`, etc.) pour compléter le générateur local.
- Export/import de profils et éventuellement mode deux joueurs local.
- Tests visuels Firefox/mobile et audit d'accessibilité.
