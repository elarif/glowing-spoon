# Idées d’apprentissage et de visualisation à reprendre

Document de veille pour **Petit Roi** : PWA statique, hors ligne, enfants à partir de 8 ans, progression locale par profil, sans compte ni serveur. À lire avec [PLAN.md](PLAN.md). Dernière mise à jour : 28 décembre 2026.

Principe directeur : reprendre les mécaniques qui servent la compréhension des échecs et l’envie de rejouer, sans importer les dark patterns des applications grand public (pression de la série, cœurs payants, compétition entre enfants, surcharge de récompenses).

## 1. Duolingo

### Ce qui marche et mérite d’être repris

- **Parcours en chemin** : une seule prochaine étape évidente, avec des nœuds de leçon, des checkpoints de chapitre et des nœuds de révision.
- **Micro-leçons** : 2 à 4 minutes, une seule notion, 3 à 4 exercices courts, correction immédiate.
- **Exercices variés** : QCM, déplacement, clic sur une case, correction d’erreur, remise en ordre, répétition d’un même motif sous des formes différentes.
- **Série quotidienne** : une flamme ou un calendrier simple, avec objectif quotidien ou hebdomadaire et possibilité de gel de série.
- **Révision espacée / pratique** : les notions ratées reviennent à intervalles croissants ; les compétences acquises peuvent être rejouées en mode « maîtrise » ou « légendaire ».
- **Récompenses proportionnées** : XP, étoiles, badges de compétence, déblocage de personnalisation (avatar, palettes, fonds), plutôt que des récompenses sans lien avec l’apprentissage.
- **Rappels doux** : notification locale facultative pour l’objectif du jour, sans culpabilisation.

### À éviter ou à adapter pour des enfants de 8 ans

- **Cœurs / vies payants** : à ne pas reprendre ; l’erreur doit rester un moment d’apprentissage.
- **Ligues et classements compétitifs** : à éviter entre enfants ; éventuellement un défi famille ou classe plus tard, sur choix des parents.
- **Série anxiogène** : préférer une série avec gel hebdomadaire, ou un objectif de semaines actives plutôt qu’un compteur qui punit une pause.
- **Sur-gamification** : chaque récompense doit récompenser une compétence échiquéenne réelle (trouver un mat, défendre une pièce, gagner une finale), pas le simple clic.

## 2. Chessflare

Sources consultées : [chessflare.com/fr](https://chessflare.com/fr) et [la page des cours](https://chessflare.com/fr/cours-echecs-gratuits).

### Fonctionnalités observées

- **Cours et études** : leçons interactives, parcours d’ouvertures et de milieux de jeu.
- **Révision espacée** : « chaque coup revient à temps », les notions reviennent à intervalles calculés.
- **Corriger mes erreurs** : les positions ratées ou les coups où l’évaluation a chuté deviennent des exercices à rejouer, avec indice.
- **Puzzle des points faibles** : cibler les thèmes de puzzles que le joueur rate le plus.
- **Woodpecker** : rejouer la même série de positions de plus en plus vite pour automatiser la reconnaissance.
- **Bilan de partie** : analyse Stockfish, coups clés expliqués, identification du moment où la partie a basculé.
- **Entraîneur d’ouvertures**, **éditeur PGN** et **répertoire en arbre** : plutôt orientés joueurs adultes ou compétiteurs.
- **Coach IA** et **statistiques** : priorités d’entraînement, erreurs récurrentes, progression dans le temps.
- **Jeu** : bots avec styles de jeu, parties en ligne via Lichess.

### Ce qui est transposable dans Petit Roi

- **File de révision locale des erreurs** : chaque exercice raté est enregistré par profil, puis reproposé plus tard sous une forme proche ; c’est la version la plus utile et la plus fidèle à l’esprit hors ligne de Petit Roi.
- **Boîte de Leitner simplifiée** : au lieu d’un algorithme complexe, ranger chaque exercice dans une boîte (à revoir dans 1 jour, 3 jours, 7 jours, 14 jours) et faire remonter les erreurs.
- **Série éclair (Woodpecker)** : rejouer une série de mats en 1 ou de motifs connus avec un temps de plus en plus court, sans classement public.
- **Points faibles par thème** : taguer les exercices par compétence (fourchette, clouage, mat du couloir, finale, etc.) et proposer les thèmes les moins réussis.
- **Visualisation pédagogique** : flèches et cercles Chessground pour montrer le coup, la menace, la pièce clouée ou les cases de fuite ; le mode d’annotation est déjà en place dans les exercices résolus et certains QCM.
- **Défi du jour** : un exercice court tiré des erreurs ou des thèmes faibles, sans compte ni serveur.

### À garder pour plus tard ou hors périmètre

- Analyse Stockfish et bilan de partie complet : nécessite d’abord un mode de jeu complet et un moteur, ce qui alourdit une PWA enfant.
- Entraîneur d’ouvertures, répertoire en arbre et éditeur PGN : utiles aux adultes, loin du parcours « comprendre les règles et les premiers mats ».
- Bots, parties en ligne et coach IA cloud : nécessitent des comptes, du réseau et des choix de modération ; à évaluer après le cœur pédagogique.
- Statistiques multi-parties et synchronisation cloud : à remplacer par des statistiques locales simples par profil.

## 3. Autres sources et principes utiles

- **Lichess Learn / Practice / Puzzle themes** (déjà synthétisé dans [PLAN.md](PLAN.md)) : coordinate trainer, exercices multi-coups contre un ordinateur simple, banque de puzzles CC0, thèmes de puzzles à intégrer progressivement.
- **Répétition espacée façon Anki** : la version « boîte de Leitner » suffit pour un enfant ; inutile d’exposer des intervalles compliqués dans l’interface.
- **Feedback immédiat** : l’erreur déclenche un indice, puis une explication courte « Pourquoi ? » ; les annotations du plateau renforcent le lien entre le coup et le motif.
- **Progression visible** : un seul « prochain défi » nommé, un avancement par chapitre et par compétence, sans exposer 70 leçons comme une montagne intimidante.

## 4. Backlog priorisé

| Priorité | Idée | Source | Valeur | Effort | Compatibilité hors ligne |
|---|---|---|---|---|---|
| 1 | File d’erreurs + boîte de Leitner par profil | Duolingo, Chessflare, Anki | Très forte : les erreurs deviennent des exercices | Moyen | Oui, localStorage par profil |
| 2 | Série éclair sur les mats et motifs connus | Chessflare Woodpecker | Forte : automatise la reconnaissance | Faible à moyen | Oui |
| 3 | Défi du jour et série douce / objectif hebdomadaire | Duolingo | Forte : rythme et régularité | Faible | Oui, tirage local |
| 4 | Points faibles par thème / chapitre | Chessflare | Forte : entraînement ciblé | Moyen | Oui, tags dans le contenu |
| 5 | Rejeu visuel d’une séquence / surbrillances étape par étape | Chessflare, Lichess | Moyenne à forte : compréhension du plan | Moyen | Oui, annotations Chessground déjà posées |
| 6 | Exercices multi-coups contre un bot local | Lichess Practice, Chessflare | Forte pour les finales | Élevé | Oui si bot local simple ; sinon plus tard |
| 7 | Coordinate trainer | Lichess | Moyenne : fluidité de lecture de l’échiquier | Faible à moyen | Oui |
| 8 | Import de puzzles Lichess CC0 au build | Lichess | Moyenne : complète les thèmes | Moyen | Oui, contenu statique |
| 9 | Bilan de partie, analyse Stockfish, ouvertures | Chessflare | Faible pour le public enfant actuel | Très élevé | Difficile sans moteur / mode de jeu complet |

État au 28 décembre 2026 : la file d’erreurs avec boîte de Leitner est implémentée (`#/revisions`), ainsi qu’un lien d’avis GitHub prérempli par leçon. Les autres idées restent à piocher dans ce backlog.

## 5. Checklist avant d’ajouter une mécanique

- [ ] Elle aide à comprendre ou mémoriser un motif échiquéen, pas seulement à cliquer.
- [ ] Elle fonctionne hors ligne, sans compte, avec les données locales du profil.
- [ ] Elle n’ajoute pas de pression inutile (série, classement, cœurs payants).
- [ ] Elle reste lisible sur mobile 320–390 px et accessible au clavier / lecteur d’écran.
- [ ] Elle ne bloque pas l’enfant qui rate : indice, explication, reprise possible.
- [ ] Elle est testable dans `npm test` et ne fait pas exploser la taille de la PWA.
