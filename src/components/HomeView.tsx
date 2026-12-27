import { chapters } from '../content';
import { allLessons } from '../content';
import type { Progress } from '../state/progress';
import { totalStars } from '../state/progress';

interface HomeViewProps {
  progress: Progress;
}

export function HomeView({ progress }: HomeViewProps) {
  const lessons = allLessons();
  const firstIncomplete = lessons.find((x) => !progress.lessons[x.lesson.id]?.done) ?? lessons[0];
  const doneLessons = lessons.filter((x) => progress.lessons[x.lesson.id]?.done).length;
  const stars = totalStars(progress);

  return (
    <section class="home">
      <div class="hero">
        <div class="hero-text">
          <p class="eyebrow">Échecs dès 8 ans</p>
          <h1>Apprendre les échecs pas à pas</h1>
          <p class="lead">
            Découvre les pièces, les règles spéciales et les mats de base avec des exercices courts et des échiquiers interactifs.
          </p>
          <div class="actions">
            <a class="btn primary" href={`#/lecon/${firstIncomplete.lesson.id}`}>
              {doneLessons === 0 ? 'Commencer' : doneLessons < lessons.length ? 'Continuer' : 'Revoir une leçon'}
            </a>
            {doneLessons > 0 && <span class="hero-stat">{doneLessons} / {lessons.length} leçons · {stars} étoiles</span>}
          </div>
        </div>
        <div class="hero-art" aria-hidden="true">
          <svg viewBox="0 0 120 120" width="150" height="150">
            <rect width="120" height="120" rx="26" fill="#2f6f57" />
            <rect x="24" y="82" width="72" height="14" rx="5" fill="#f7f3e9" />
            <path d="M28 78 34 40l17 15 9-24 9 24 17-15 6 38z" fill="#f7f3e9" />
            <circle cx="34" cy="38" r="7" fill="#f0c04a" />
            <circle cx="60" cy="28" r="8" fill="#f0c04a" />
            <circle cx="86" cy="38" r="7" fill="#f0c04a" />
          </svg>
        </div>
      </div>

      <h2 class="section-title">Les chapitres</h2>
      <div class="chapter-grid">
        {chapters.map((chapter) => {
          const total = chapter.lessons.length;
          const done = chapter.lessons.filter((l) => progress.lessons[l.id]?.done).length;
          const pct = Math.round((done / total) * 100);
          const chapterStars = chapter.lessons.reduce((n, l) => n + (progress.lessons[l.id]?.stars ?? 0), 0);
          return (
            <a class="chapter-card card" href={`#/chapitre/${chapter.number}`} key={chapter.id}>
              <div class="chapter-number">{chapter.number}</div>
              <div class="chapter-body">
                <h3>{chapter.title}</h3>
                <p>{chapter.subtitle}</p>
                <div class="progress" aria-hidden="true"><div class="progress-fill" style={{ width: `${pct}%` }} /></div>
                <div class="chapter-meta">
                  <span>{done} / {total} leçons</span>
                  <span>{chapterStars > 0 ? `★ ${chapterStars}` : `${total} leçons`}</span>
                </div>
              </div>
            </a>
          );
        })}
        <div class="chapter-card card soon" aria-label="Chapitre à venir">
          <div class="chapter-number">3</div>
          <div class="chapter-body">
            <h3>Les tactiques</h3>
            <p>Fourchettes, clouages et mats en un coup. Bientôt disponible.</p>
            <span class="pill">À venir</span>
          </div>
        </div>
      </div>

      <div class="method card">
        <h2>Comment ça marche ?</h2>
        <ol class="steps">
          <li><b>Lis une courte leçon</b> avec un échiquier.</li>
          <li><b>Réponds aux exercices</b> : choisis une réponse, déplace une pièce ou clique sur une case.</li>
          <li><b>Gagne des étoiles</b> : trois étoiles si tu réussis sans erreur.</li>
        </ol>
      </div>
    </section>
  );
}
