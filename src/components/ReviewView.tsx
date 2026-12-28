import { useState } from 'preact/hooks';
import { ExerciseCard } from './ExerciseCard';
import { findExercise } from '../content';
import type { Chapter, Exercise, Lesson } from '../content/types';
import type { Profile } from '../state/profiles';
import { dueReviewIds, nextReviewDueAt } from '../state/reviews';

interface ReviewViewProps {
  profile: Profile;
  onMistake: (lessonId: string, exerciseId: string) => void;
  onSuccess: (exerciseId: string) => void;
}

interface DueItem {
  exerciseId: string;
  chapter: Chapter;
  lesson: Lesson;
  exercise: Exercise;
}

const SESSION_LIMIT = 10;

function buildSession(profile: Profile): { total: number; items: DueItem[] } {
  const valid = dueReviewIds(profile.reviews)
    .map((exerciseId) => {
      const found = findExercise(exerciseId);
      return found ? { exerciseId, ...found } : null;
    })
    .filter((item): item is DueItem => item !== null);
  return { total: valid.length, items: valid.slice(0, SESSION_LIMIT) };
}

function formatDueDate(timestamp: number): string {
  return new Intl.DateTimeFormat('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' }).format(
    new Date(timestamp),
  );
}

export function ReviewView({ profile, onMistake, onSuccess }: ReviewViewProps) {
  const [session] = useState(() => buildSession(profile));
  const [index, setIndex] = useState(0);
  const [finished, setFinished] = useState(false);

  const header = (
    <>
      <div class="lesson-topline">
        <div class="breadcrumb"><a href="#/">← Accueil</a></div>
        <a class="help-link" href="#/aide">Comment jouer&nbsp;?</a>
      </div>
      <header class="lesson-head">
        <h1>Révisions</h1>
      </header>
    </>
  );

  if (session.total === 0) {
    const nextDue = nextReviewDueAt(profile.reviews);
    return (
      <section class="lesson review-view">
        {header}
        <div class="review-empty card">
          <h2>Tout est à jour&nbsp;!</h2>
          {nextDue ? (
            <p class="lead">Prochaine révision prévue&nbsp;: {formatDueDate(nextDue)}.</p>
          ) : (
            <p class="lead">
              Tu n’as pas encore d’exercices à revoir. Les erreurs faites dans les leçons apparaîtront ici.
            </p>
          )}
          <div class="actions">
            <a class="btn primary" href="#/">Retour à l’accueil</a>
          </div>
        </div>
      </section>
    );
  }

  if (finished) {
    return (
      <section class="lesson review-view">
        {header}
        <div class="completion card">
          <h1>Révision terminée&nbsp;!</h1>
          <p class="lead">
            Tu as revu {session.items.length} exercice{session.items.length > 1 ? 's' : ''}.
            {session.total > session.items.length
              ? ` Il reste ${session.total - session.items.length} exercice${session.total - session.items.length > 1 ? 's' : ''} pour une prochaine fois.`
              : ''}
          </p>
          <div class="actions completion-primary">
            <a class="btn primary" href="#/">Retour à l’accueil</a>
          </div>
          <div class="completion-secondary">
            <a class="btn" href="#/defis">Défis aléatoires</a>
          </div>
        </div>
      </section>
    );
  }

  const item = session.items[index];
  const remaining = session.total - index;
  const lead =
    session.total > session.items.length && index === 0
      ? `Revois les exercices ratés, à ton rythme. ${session.items.length} premiers sur ${session.total} aujourd’hui.`
      : `Revois les exercices ratés, à ton rythme. ${remaining} exercice${remaining > 1 ? 's' : ''} à revoir.`;

  return (
    <section class="lesson review-view">
      {header}
      <p class="lead">{lead}</p>
      <ExerciseCard
        key={`${item.exerciseId}-${index}`}
        exercise={item.exercise}
        positionLabel={`Révision ${index + 1} / ${session.items.length}`}
        progress={Math.round((index / session.items.length) * 100)}
        nextLabel={index + 1 < session.items.length ? 'Révision suivante' : 'Terminer la révision'}
        onNext={() => {
          if (index + 1 < session.items.length) setIndex(index + 1);
          else setFinished(true);
        }}
        onMistake={(ex) => onMistake(item.lesson.id, ex.id)}
        onSolved={(ex, firstTry) => {
          if (firstTry) onSuccess(ex.id);
        }}
      />
    </section>
  );
}
