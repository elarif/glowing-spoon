import { chapters, allLessons } from '../content';
import { Avatar } from './Avatar';
import type { Profile } from '../state/profiles';
import { totalStars } from '../state/progress';
import { loadLessonDraft } from '../state/lessonDraft';
import { countDueReviews } from '../state/reviews';

interface HomeViewProps {
  profile: Profile;
}

const LEVELS = [
  { label: 'Débutant', from: 1, to: 4 },
  { label: 'Intermédiaire', from: 5, to: 7 },
  { label: 'Avancé', from: 8, to: 11 },
];

const CHAPTER_HOME_COPY: Record<string, { title: string; subtitle: string }> = {
  ch10: { title: 'Pièges et combos', subtitle: 'Des tactiques pour surprendre ton adversaire.' },
  ch11: { title: 'Transformer un pion en dame', subtitle: 'Apprends à gagner tes finales de pions et de tours.' },
};

export function HomeView({ profile }: HomeViewProps) {
  const progress = profile.progress;
  const lessons = allLessons();
  const firstIncomplete = lessons.find((x) => !progress.lessons[x.lesson.id]?.done) ?? lessons[0];
  const doneLessons = lessons.filter((x) => progress.lessons[x.lesson.id]?.done).length;
  const stars = totalStars(progress);
  const dueCount = countDueReviews(profile.reviews);
  const draft = !progress.lessons[firstIncomplete.lesson.id]?.done
    ? loadLessonDraft(profile.id, firstIncomplete.lesson.id)
    : null;
  const resumeStep =
    draft && draft.step > 0 && draft.step < firstIncomplete.lesson.exercises.length ? draft.step : 0;
  const actionVerb = doneLessons === 0 ? 'Commencer' : doneLessons < lessons.length ? 'Reprendre' : 'Revoir';
  const actionLabel = `${actionVerb} : ${firstIncomplete.lesson.title}${
    resumeStep > 0 ? ` · exercice ${resumeStep + 1} / ${firstIncomplete.lesson.exercises.length}` : ''
  }`;

  return (
    <section class="home">
      <div class="hero">
        <div class="hero-text">
          <div class="hero-greeting">
            <Avatar config={profile.avatar} size={64} />
            <div>
              <p class="hero-hello">Bonjour {profile.name}&nbsp;!</p>
              <h1>Apprendre les échecs pas à pas</h1>
            </div>
          </div>
          <p class="lead">
            Découvre les pièces, les règles, les mats, les tactiques et les premiers plans avec des exercices courts et des échiquiers interactifs.
          </p>
          <div class="resume-box">
            <h2>{firstIncomplete.lesson.title}</h2>
            <p class="resume-detail">
              Chapitre {firstIncomplete.chapter.number} · {firstIncomplete.chapter.title}
              {resumeStep > 0 ? ` · exercice ${resumeStep + 1} sur ${firstIncomplete.lesson.exercises.length}` : ''}
            </p>
            <div class="actions">
              <a class="btn primary" href={`#/lecon/${firstIncomplete.lesson.id}`}>{actionLabel}</a>
              <a class="btn" href="#/defis">Défis aléatoires</a>
              {dueCount > 0 && <a class="btn" href="#/revisions">Révisions ({dueCount})</a>}
            </div>
            <p class="hero-stat">
              {doneLessons === 0
                ? 'Prêt pour ta première leçon ?'
                : `${doneLessons} leçon${doneLessons > 1 ? 's' : ''} terminée${doneLessons > 1 ? 's' : ''} · ★ ${stars}`}
            </p>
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

      <details class="chapter-catalog card">
        <summary>Voir tous les chapitres ({chapters.length})</summary>
        <div class="chapter-catalog-body">
          {LEVELS.map((level) => (
            <section class="chapter-level" key={level.label}>
              <h2 class="chapter-level-title">{level.label}</h2>
              <div class="chapter-grid">
                {chapters
                  .filter((chapter) => chapter.number >= level.from && chapter.number <= level.to)
                  .map((chapter) => {
                    const total = chapter.lessons.length;
                    const done = chapter.lessons.filter((l) => progress.lessons[l.id]?.done).length;
                    const pct = Math.round((done / total) * 100);
                    const chapterStars = chapter.lessons.reduce((n, l) => n + (progress.lessons[l.id]?.stars ?? 0), 0);
                    const homeCopy = CHAPTER_HOME_COPY[chapter.id];
                    return (
                      <a class="chapter-card card" href={`#/chapitre/${chapter.number}`} key={chapter.id}>
                        <div class="chapter-number">{chapter.number}</div>
                        <div class="chapter-body">
                          <h3>{homeCopy?.title ?? chapter.title}</h3>
                          <p>{homeCopy?.subtitle ?? chapter.subtitle}</p>
                          <div class="progress" aria-hidden="true"><div class="progress-fill" style={{ width: `${pct}%` }} /></div>
                          <div class="chapter-meta">
                            <span>{done} / {total} leçons</span>
                            {chapterStars > 0 && <span>★ {chapterStars} / {total * 3}</span>}
                          </div>
                        </div>
                      </a>
                    );
                  })}
              </div>
            </section>
          ))}
        </div>
      </details>

      <div class="method card">
        <h2>Comment ça marche&nbsp;?</h2>
        <ol class="steps">
          <li><b>Lis une courte leçon</b> avec un échiquier.</li>
          <li><b>Réponds aux exercices</b> : choisis une réponse, déplace une pièce ou clique sur une case.</li>
          <li><b>Gagne des étoiles</b> : trois étoiles si tu réussis sans erreur.</li>
        </ol>
        <p class="method-link"><a href="#/aide">Voir l’aide et les réponses aux questions des parents</a></p>
      </div>
    </section>
  );
}
