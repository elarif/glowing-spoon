import type { Chapter } from '../content/types';
import type { Progress } from '../state/progress';

interface ChapterViewProps {
  chapter: Chapter;
  progress: Progress;
}

export function ChapterView({ chapter, progress }: ChapterViewProps) {
  const total = chapter.lessons.length;
  const done = chapter.lessons.filter((l) => progress.lessons[l.id]?.done).length;
  const pct = Math.round((done / total) * 100);
  const nextLesson = chapter.lessons.find((l) => !progress.lessons[l.id]?.done) ?? chapter.lessons[0];
  const startLabel = done === 0 ? 'Commencer' : done === total ? 'Revoir' : 'Continuer';

  return (
    <section class="chapter-view">
      <div class="breadcrumb"><a href="#/">← Accueil</a></div>
      <header class="chapter-head">
        <div class="chapter-number big">{chapter.number}</div>
        <div class="chapter-head-text">
          <p class="eyebrow">Chapitre {chapter.number}</p>
          <h1>{chapter.title}</h1>
          <p class="lead">{chapter.subtitle}</p>
          <div class="progress" aria-hidden="true"><div class="progress-fill" style={{ width: `${pct}%` }} /></div>
          <p class="chapter-progress">{done} / {total} leçons terminées</p>
        </div>
      </header>

      <div class="chapter-start">
        <a class="btn primary" href={`#/lecon/${nextLesson.id}`}>{startLabel} : {nextLesson.title}</a>
      </div>

      <div class="lesson-list">
        {chapter.lessons.map((lesson, i) => {
          const lp = progress.lessons[lesson.id];
          const stars = lp?.done ? '★'.repeat(lp.stars) + '☆'.repeat(3 - lp.stars) : '';
          return (
            <a class="lesson-row card" href={`#/lecon/${lesson.id}`} key={lesson.id}>
              <span class="lesson-index">{i + 1}</span>
              <div class="lesson-row-body">
                <h2>{lesson.title}</h2>
                <p>{lesson.summary}</p>
                <span class="lesson-count">{lesson.exercises.length} exercices</span>
              </div>
              <div class="lesson-status">
                {lp?.done ? <span class="stars" aria-label={`${lp.stars} étoiles sur 3`}>{stars}</span> : <span class="pill">À faire</span>}
              </div>
            </a>
          );
        })}
      </div>
    </section>
  );
}
