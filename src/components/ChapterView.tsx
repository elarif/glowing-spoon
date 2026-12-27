import type { Chapter } from '../content/types';
import type { Progress } from '../state/progress';

interface ChapterViewProps {
  chapter: Chapter;
  progress: Progress;
}

export function ChapterView({ chapter, progress }: ChapterViewProps) {
  const total = chapter.lessons.length;
  const done = chapter.lessons.filter((l) => progress.lessons[l.id]?.done).length;

  return (
    <section class="chapter-view">
      <div class="breadcrumb"><a href="#/">← Accueil</a></div>
      <header class="chapter-head">
        <div class="chapter-number big">{chapter.number}</div>
        <div>
          <p class="eyebrow">Chapitre {chapter.number}</p>
          <h1>{chapter.title}</h1>
          <p class="lead">{chapter.subtitle}</p>
          <p class="chapter-progress">{done} / {total} leçons terminées</p>
        </div>
      </header>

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
