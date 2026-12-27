# Plan — Petit Roi, apprentissage des échecs dès 8 ans

## Vision

Application PWA statique (Vite + TypeScript + Preact + Chessground + chess.js), installable et utilisable hors ligne, déployée sur GitHub Pages : https://elarif.github.io/glowing-spoon/.

Public : enfants à partir de 8 ans. Objectif : comprendre les règles, reconnaître les situations (échec, mat, pat), trouver des mats simples, puis acquérir les premiers réflexes tactiques et stratégiques.

Chaque leçon dure 3 à 5 minutes : courte introduction, 3 à 4 exercices interactifs (QCM, déplacement sur l'échiquier, clic sur une case), correction immédiate avec explication « Pourquoi ? », étoiles (3 sans erreur, 2 avec une erreur, 1 sinon).

## Progression en 9 chapitres

### Chapitre 1 — Le plateau et les pièces (8 leçons, 26 exercices) — fait
1. L'échiquier
2. Le pion
3. Le cavalier
4. Le fou
5. La tour
6. La dame
7. Le roi
8. La valeur des pièces et les captures

### Chapitre 2 — Les règles spéciales (5 leçons, 18 exercices) — fait
1. Le roque
2. La prise en passant
3. La promotion
4. Échec, mat et pat
5. Les parties nulles et la notation

### Chapitre 3 — Échec, défense et tactiques de base (6 leçons, 22 exercices) — fait
1. Donner échec et reconnaître un échec — 4 exercices
2. Les trois défenses : fuir, capturer, bloquer — 4 exercices
3. Le clouage et l'enfilade — 4 exercices
4. La fourchette et l'attaque double — 4 exercices
5. Attaque à la découverte et échec double — 3 exercices
6. Pièce en prise, pièce protégée, échange favorable — 3 exercices

### Chapitre 4 — Reconnaître les mats (5 leçons, 33 exercices) — fait
Utilise les 33 positions vérifiées du catalogue `../echecs-enfants/positions.json` (27 mats + 6 pièges), une position par exercice.
1. Les mats avec peu de pièces : dame et tour — 8 exercices
2. Deux tours, deux fous, fou + cavalier — 7 exercices
3. Mat du couloir et mat étouffé — 5 exercices
4. Les mats classiques : berger, imbécile, Boden, Anastasie, arabe, épaulette, échec double — 7 exercices
5. Pièges : ce n'est pas mat (fuite, capture, blocage, pat) — 6 exercices

### Chapitre 5 — Fabriquer et générer un mat (4 leçons, 16 exercices) — fait
1. Ajouter la pièce manquante — 4 exercices
2. Déplacer une pièce pour créer un mat — 4 exercices
3. Créer un mat avec une contrainte — 4 exercices
4. Réparer une position — 4 exercices

### Chapitre 6 — Trouver le mat en 1 (5 leçons, 20 exercices) — fait
Tous les exercices sont des coups à jouer sur l'échiquier, avec une solution unique de mat en 1.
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

**Total : 9 chapitres, 49 leçons, 197 exercices, tous validés par les tests.**

## Transverse

- **Profils locaux** : plusieurs enfants par appareil, progression séparée par profil, migration de l'ancienne progression.
- **Avatars** : SVG originaux générés localement, 6 pièces × 8 palettes × 4 fonds + générateur aléatoire, libres de droit (GPL-3.0-or-later).
- **PWA** : manifest, service worker Workbox, hors ligne, mise à jour par double-clic sur le commit en pied de page.
- **Échiquiers** : Chessground, toutes les questions illustrées par un échiquier ; cases clés surlignables.
- **Données** : contenu statique validé par `chess.js` dans les tests (FEN, légalité des coups, mat/pat, solutions de mat en 1).
- **Défis aléatoires** : générateur de positions « mat ou pas » et « mat en 1 » (motifs vérifiés, symétries légales, solutions uniques vérifiées par chess.js).
- **À venir** : banque de puzzles Lichess CC0 importée au build, export/import de profils, mode deux joueurs.

## Vérification

`npm test` vérifie :
- identifiants uniques, FEN valides, échiquier présent pour chaque exercice ;
- réponses QCM dans la liste, coups UCI légaux, cases valides ;
- classement échec/mat/pat des positions du chapitre 2 ;
- solutions de mat en 1 du chapitre 6 : coup légal qui donne un échec et mat, solution unique ;
- profils, avatars, route et progression.

## Comparaison avec Lichess et compléments à prévoir

Analyse faite le 27 décembre 2026 à partir de `lichess.org/learn`, `lichess.org/practice`, `lichess.org/training/themes` et du code source `lichess-org/lila` (`ui/learn/src/stage/list.ts`, `modules/practice/src/main/PracticeSections.scala`).

Lichess Learn comporte 18 étapes en 4 catégories : pièces (tour, fou, dame, roi, cavalier, pion), fondamentaux (capture, protection, combat, échec, sortie d'échec, mat), intermédiaire (installation, roque, en passant, pat), avancé (valeur, échecs). Lichess Practice comporte 5 sections et 32 études (233 chapitres) : mats (Piece Checkmates I/II, Checkmate Patterns I à IV, Knight & Bishop Mate), tactiques fondamentales, tactiques avancées, finales de pions, finales de tours. Les thèmes de puzzles incluent une trentaine de motifs tactiques et 19 mats nommés.

### Déjà couvert
- Déplacement des pièces, valeur, captures, roque, en passant, promotion, échec, mat, pat, nulles.
- Tactiques fondamentales : clouage, enfilade, fourchette, attaque à la découverte, échec double.
- Mats de base : dame, tour, deux tours, deux fous, fou + cavalier, couloir, étouffé, Boden, Anastasie, arabe, épaulette, échec double.
- Mat en 1, défis aléatoires, profils et progression.

### Manques identifiés, par priorité
1. **Priorité haute — fondamentaux et tactiques de base**
   - Ajouter tôt « Installer l'échiquier » et « Capturer, protéger, combattre » (Lichess Learn : setup, capture, protection, combat). Aujourd'hui la protection des pièces arrive en 3-6, après les fourchettes.
   - Compléter le chapitre 3 avec : pièce surchargée (overloaded), coup intermédiaire (zwischenzug), attaque rayons X (X-ray), pièce piégée, coup calme.
   - Compléter le chapitre 4 avec les mats nommés de Lichess manquants : Balestra, Blind Swine, Corner, Double bishop, Dovetail, Hook, Kill box, Pillsbury, Morphy, Opera, Swallow's tail, Triangle, Vuković ; ajouter la méthode Roi + Fou + Cavalier (Knight & Bishop Mate) et des mats de pièces plus difficiles (Piece Checkmates II).
2. **Priorité moyenne — chapitres entiers manquants**
   - **Tactiques avancées** (nouveau chapitre ou niveau 3 du chapitre 3) : zugzwang, interférence, sacrifice grec, déviation, attraction, sous-promotion, desperado, contre-échec, destruction du défenseur, dégagement (clearance).
   - **Finales de tours** (nouveau chapitre ou section du chapitre 8) : tour derrière le pion passé, couper le roi, pion tour en 7e rangée, Lucena, Philidor, finales pratiques.
   - **Finales de pions** : compléter le chapitre 8 avec les cases clés, l'opposition (à renforcer) et le pion tour en 7e contre dame.
   - **Entraînement** : exercices multi-coups contre un ordinateur simple (comme Practice), répétition espacée des erreurs, difficulté adaptative, série/journal, coordinate trainer, import de la banque Lichess CC0 pour les thèmes non couverts.
3. **Priorité basse — élargissement**
   - Ouvertures nommées (Italienne, Espagnole, Sicilienne, Française, Caro-Kann, Dame refusée, etc.) : Lichess les traite par thèmes ; pour 8 ans, garder d'abord les principes, puis proposer un module optionnel.
   - Thèmes de puzzles à intégrer progressivement : attaque sur f2/f7, roi exposé, attaque à l'aile roi/dame, sacrifice, pion avancé, coup collinéaire.
