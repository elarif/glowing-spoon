# Plan — Petit Roi, apprentissage des échecs dès 8 ans

## Vision

Application PWA statique (Vite + TypeScript + Preact + Chessground + chess.js), installable et utilisable hors ligne, déployée sur GitHub Pages : https://elarif.github.io/glowing-spoon/.

Public : enfants à partir de 8 ans. Objectif : comprendre les règles, reconnaître les situations (échec, mat, pat), trouver des mats simples, acquérir les premiers réflexes tactiques et stratégiques, puis progresser vers des finales et des tactiques plus avancées.

Chaque leçon dure 3 à 5 minutes : courte introduction, 3 à 4 exercices interactifs (QCM, déplacement sur l'échiquier, clic sur une case), correction immédiate avec explication « Pourquoi ? », étoiles (3 sans erreur, 2 avec une erreur, 1 sinon).

## État actuel

**Fait : 11 chapitres, 70 leçons, 293 exercices**, tous avec un échiquier et validés par `chess.js`.

**À venir** : le module optionnel d'ouvertures et les outils d'entraînement. Les compléments des chapitres 1, 3 et 4 et les chapitres 10 et 11 issus de la comparaison Lichess sont intégrés.

## Progression cible en 11 chapitres

### Chapitre 1 — Le plateau et les pièces (10 leçons, 34 exercices) — fait
1. L'échiquier
2. Le pion
3. Le cavalier
4. Le fou
5. La tour
6. La dame
7. Le roi
8. La valeur des pièces et les captures
9. Installer l'échiquier : placer les pièces, rois et dames sur leur colonne, position de départ
10. Capturer, protéger, combattre : repérer une pièce en prise, protéger ses pièces, échanger sans perdre de matériel

Les leçons 9 et 10 complètent le plan d'après Lichess Learn (installation, capture, protection, combat) et arrivent tôt, avant les fourchettes.

### Chapitre 2 — Les règles spéciales (5 leçons, 18 exercices) — fait
1. Le roque
2. La prise en passant
3. La promotion
4. Échec, mat et pat
5. Les parties nulles et la notation

### Chapitre 3 — Échec, défense et tactiques de base (11 leçons, 42 exercices) — fait
1. Donner échec et reconnaître un échec
2. Les trois défenses : fuir, capturer, bloquer
3. Le clouage et l'enfilade
4. La fourchette et l'attaque double
5. Attaque à la découverte et échec double
6. Pièce en prise, pièce protégée, échange favorable
7. Pièce surchargée (overloaded piece)
8. Coup intermédiaire (zwischenzug)
9. Attaque rayons X (X-ray)
10. Pièce piégée
11. Coup calme (quiet move)

Les leçons 7 à 11 complètent le plan d'après Lichess Practice (tactiques fondamentales et thèmes de puzzles).

### Chapitre 4 — Reconnaître les mats (8 leçons, 56 exercices) — fait
1. Les mats avec peu de pièces : dame et tour — 8 exercices
2. Deux tours, deux fous, fou + cavalier — 7 exercices
3. Mat du couloir et mat étouffé — 5 exercices
4. Les mats classiques : berger, imbécile, Boden, Anastasie, arabe, épaulette, échec double — 7 exercices
5. Pièges : ce n'est pas mat — 6 exercices
6. Autres mats nommés : Balestra, Blind Swine, Corner, Double bishop, Dovetail, Hook, Kill box, Pillsbury, Morphy, Opera, Swallow's tail, Triangle, Vuković — 13 exercices
7. Méthode Roi + Fou + Cavalier : forcer le roi dans le coin de la couleur du fou, rétrécir la boîte et éviter le pat — 5 exercices
8. Mats de pièces difficiles (Piece Checkmates II) : plusieurs pièces, mats en 1 à solution unique — 5 exercices

Les leçons 6 à 8 complètent le plan d'après Lichess Practice Checkmates et les thèmes de puzzles.

### Chapitre 5 — Fabriquer et générer un mat (4 leçons, 16 exercices) — fait
1. Ajouter la pièce manquante — 4 exercices
2. Déplacer une pièce pour créer un mat — 4 exercices
3. Créer un mat avec une contrainte — 4 exercices
4. Réparer une position — 4 exercices

### Chapitre 6 — Trouver le mat en 1 (5 leçons, 20 exercices) — fait
1. Mat en 1 avec la dame — 4 exercices
2. Mat en 1 avec la tour — 4 exercices
3. Mat du couloir et mat étouffé — 4 exercices
4. Deux pièces et sacrifices — 4 exercices
5. Promotion, capture et échec double — 4 exercices

### Chapitre 7 — Stratégie et plan de jeu (6 leçons, 22 exercices) — fait
1. Les trois principes d'ouverture : centre, développement, roque — 4 exercices
2. Bonnes et mauvaises pièces — 4 exercices
3. La structure de pions — 4 exercices
4. Espace, cases fortes et avant-postes — 3 exercices
5. Sécurité du roi et échanges — 4 exercices
6. Trouver un plan : améliorer sa pire pièce — 3 exercices

### Chapitre 8 — Fins de partie (5 leçons, 20 exercices) — fait
1. Roi + dame contre roi : rétrécir la boîte — 4 exercices
2. Roi + dame : forcer le bord et mater — 4 exercices
3. Roi + tour contre roi : opposition et mat au bord — 4 exercices
4. Pions passés, promotion et opposition — 4 exercices
5. Éviter le pat ; deux fous et fou + cavalier — 4 exercices

### Chapitre 9 — Jouer, analyser et progresser (5 leçons, 20 exercices) — fait
1. Bien commencer une partie — 4 exercices
2. Calcul simple : je joue, il répond — 4 exercices
3. Relire sa partie avec trois questions — 4 exercices
4. Pendule, tournoi et fair-play — 4 exercices
5. Repérer ses erreurs et se fixer un objectif — 4 exercices

### Chapitre 10 — Tactiques avancées (6 leçons, 24 exercices) — fait
D'après Lichess Practice « Advanced tactics » et les thèmes de puzzles. Niveau 3, à proposer aux enfants à l'aise avec les bases.
1. Zugzwang — 4 exercices
2. Interférence et dégagement (clearance) — 4 exercices
3. Sacrifice grec — 4 exercices
4. Déviation et attraction — 4 exercices
5. Sous-promotion et desperado — 4 exercices
6. Contre-échec et destruction du défenseur (undermining) — 4 exercices

### Chapitre 11 — Finales de pions et de tours (5 leçons, 21 exercices) — fait
D'après Lichess Practice « Pawn endgames » et « Rook endgames ».
1. Cases clés — 4 exercices
2. Opposition et pion tour en 7e contre dame — 4 exercices
3. Tour derrière le pion passé, couper le roi — 4 exercices
4. Lucena — 4 exercices
5. Philidor, pion tour en 7e et tour passive contre tour, finales pratiques — 5 exercices

### Module optionnel — Mes premières ouvertures (priorité basse, à évaluer)
Pour les enfants qui jouent déjà des parties : Italienne, Espagnole, Sicilienne, Française, Caro-Kann, Dame refusée, avec principes et pièges à éviter. À garder après les principes d'ouverture du chapitre 7.

## Transverse

- **Profils locaux** : plusieurs enfants par appareil, progression séparée par profil, migration de l'ancienne progression.
- **Avatars** : SVG originaux générés localement, 6 pièces × 8 palettes × 4 fonds + générateur aléatoire, libres de droit (GPL-3.0-or-later).
- **PWA** : manifest, service worker Workbox, hors ligne, mise à jour explicite depuis la page Aide et à propos.
- **Échiquiers** : Chessground, toutes les questions illustrées par un échiquier, cases clés surlignables.
- **Défis aléatoires** : générateur « mat ou pas » et « mat en 1 » à partir des motifs vérifiés, avec symétries légales.
- **Données** : contenu statique validé par `chess.js` dans les tests (FEN, légalité des coups, mat/pat, solutions de mat en 1).
- **À venir côté entraînement (d'après Lichess Training)** :
  - exercices multi-coups contre un ordinateur simple, comme Lichess Practice, pour les techniques de finale (Lucena, Philidor, Roi + Fou + Cavalier) ;
  - répétition espacée des erreurs (v1 locale faite : file de révision et boîte de Leitner), difficulté adaptative ;
  - séries, journal et « défi du jour » ;
  - coordinate trainer ;
  - import de la banque de puzzles Lichess CC0 au build pour les thèmes non couverts.

## Comparaison avec Lichess

Analyse faite le 27 décembre 2026 à partir de `lichess.org/learn`, `lichess.org/practice`, `lichess.org/training/themes` et du code source `lichess-org/lila` (`ui/learn/src/stage/list.ts`, `modules/practice/src/main/PracticeSections.scala`).

- **Learn** : 18 étapes en 4 catégories (pièces ; capture, protection, combat, échec, sortie d'échec, mat ; installation, roque, en passant, pat ; valeur, échecs).
- **Practice** : 5 sections et 32 études, 233 chapitres : mats (Piece Checkmates I/II, Checkmate Patterns I à IV, Knight & Bishop Mate), tactiques fondamentales, tactiques avancées, finales de pions, finales de tours.
- **Puzzle themes** : 88 entrées, dont une trentaine de motifs tactiques et 19 mats nommés.

### Déjà couvert
- Déplacement des pièces, valeur, captures, roque, en passant, promotion, échec, mat, pat, nulles.
- Tactiques fondamentales : clouage, enfilade, fourchette, attaque à la découverte, échec double.
- Mats de base et classiques listés au chapitre 4, pièges et mat en 1.

### Manques identifiés et intégrés au plan ci-dessus
- **Priorité haute** : faite — leçons `1-9`, `1-10`, `3-7` à `3-11`, `4-6` à `4-8` intégrées dans les chapitres existants.
- **Priorité moyenne** : faite — chapitres 10 et 11 intégrés.
- **Priorité basse** : module d'ouvertures nommées ; thèmes de puzzles à intégrer progressivement (attaque sur f2/f7, roi exposé, attaque à l'aile roi/dame, sacrifice, pion avancé, coup collinéaire).
- **Outils** : section « À venir côté entraînement » ci-dessus.

## Feuille de route

1. **Lot A — compléments priorité haute** : fait (leçons 1-9, 1-10, 3-7 à 3-11, 4-6 à 4-8 avec exercices vérifiés).
2. **Lot B — tactiques avancées** : fait (chapitre 10, 6 leçons, 24 exercices).
3. **Lot C — finales de pions et de tours** : chapitre 11 fait (5 leçons, 21 exercices à un coup et QCM) ; les exercices multi-coups contre ordinateur restent à faire.
4. **Lot D — entraînement** : répétition espacée v1 faite (file d’erreurs et boîte de Leitner) ; difficulté adaptative, défi du jour, coordinate trainer et import Lichess CC0 restent à faire.
5. **Lot E — optionnel** : module d'ouvertures nommées.

## Vérification

`npm test` vérifie :
- identifiants uniques, FEN valides, échiquier présent pour chaque exercice ;
- réponses QCM dans la liste, coups UCI légaux, cases valides ;
- classement échec/mat/pat du chapitre 2 et des 33 positions du chapitre 4 ;
- solutions de mat en 1 du chapitre 6 : coup légal qui donne échec et mat, solution unique ;
- couverture du plan pour les 11 chapitres actuels (70 leçons, 293 exercices), dont les 13 mats nommés, les 5 mats de pièces difficiles à solution unique et les leçons des chapitres 10 et 11 (`tests/plan-coverage.test.ts`), à étendre à chaque nouveau lot ;
- profils, avatars, route et progression ;
- générateur et symétries.
