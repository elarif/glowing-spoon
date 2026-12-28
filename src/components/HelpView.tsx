interface HelpViewProps {
  commit: string;
  updating: boolean;
  updateMessage: string | null;
  onUpdate: () => void;
}

export function HelpView({ commit, updating, updateMessage, onUpdate }: HelpViewProps) {
  return (
    <section class="help-view">
      <header class="profiles-head">
        <h1>Aide et à propos</h1>
        <p class="lead">Comment jouer, installer l’application et comprendre la progression.</p>
      </header>

      <div class="help-grid">
        <article class="card help-card">
          <h2>Comment jouer&nbsp;?</h2>
          <ul>
            <li><strong>Déplacer une pièce :</strong> touche la pièce puis la case d’arrivée, ou fais-la glisser.</li>
            <li><strong>Répondre à un QCM :</strong> touche la bonne réponse parmi les choix proposés.</li>
            <li><strong>Cliquer sur une case :</strong> touche directement la case demandée sur l’échiquier.</li>
            <li><strong>Au clavier :</strong> tabule jusqu’à l’échiquier, déplace-toi avec les flèches, puis appuie sur Entrée ou Espace pour choisir une case ou une pièce.</li>
          </ul>
          <p class="help-note">
            Dans les corrections, les coups sont écrits avec les initiales internationales&nbsp;: K roi, Q dame, R tour, B fou, N cavalier.
          </p>
        </article>

        <article class="card help-card">
          <h2>Les étoiles et la progression</h2>
          <ul>
            <li>Trois étoiles si tu réussis la leçon sans aucune erreur.</li>
            <li>Deux étoiles avec une erreur, une étoile avec plusieurs erreurs.</li>
            <li>Ton meilleur score est conservé quand tu rejoues une leçon.</li>
            <li>Si tu quittes une leçon en cours, tu la reprends à l’exercice où tu t’étais arrêté.</li>
            <li>Si tu rates un exercice, il est ajouté aux <a href="#/revisions">révisions</a> et revient plus tard, puis de moins en moins souvent quand tu le réussis.</li>
          </ul>
        </article>

        <article class="card help-card">
          <h2>Les profils</h2>
          <p>
            Chaque enfant crée son profil avec son avatar. Les profils, les étoiles et la progression restent sur cet appareil et ce navigateur&nbsp;:
            aucun compte, aucun serveur, aucune donnée envoyée.
          </p>
        </article>

        <article class="card help-card">
          <h2>Hors ligne et installation</h2>
          <p>
            Petit Roi fonctionne hors ligne une fois chargé. Pour l’installer sur un téléphone ou une tablette, ouvre le menu du navigateur puis choisis
            « Installer l’application » ou « Ajouter à l’écran d’accueil ».
          </p>
        </article>

        <article class="card help-card">
          <h2>Pour les parents</h2>
          <p>
            Les leçons durent quelques minutes et suivent une progression d’environ 2 à 5 exercices par leçon. Les erreurs déclenchent un indice
            et une explication adaptée. La difficulté augmente chapitre après chapitre, des pièces et des règles de base jusqu’aux tactiques et aux finales.
          </p>
        </article>

        <article class="card help-card">
          <h2>À propos et mise à jour</h2>
          <p>
            Petit Roi est une application web installable (PWA) publiée sous licence GPL-3.0-or-later. Échiquiers&nbsp;: Chessground (Lichess, GPL-3.0-or-later),
            pièces cburnett.
          </p>
          <p class="help-note">
            Version&nbsp;: commit {commit} · <a href="https://github.com/elarif/glowing-spoon">code source</a>
          </p>
          <div class="actions">
            <button type="button" class="btn primary" disabled={updating} onClick={onUpdate}>
              {updating ? 'Mise à jour en cours…' : 'Mettre à jour l’application'}
            </button>
          </div>
          {updateMessage && <p class="version-status" role="status">{updateMessage}</p>}
        </article>
      </div>

      <p class="help-back"><a href="#/">← Retour à Petit Roi</a></p>
    </section>
  );
}
