import { useEffect, useState } from 'preact/hooks';
import { ExerciseCard } from './ExerciseCard';
import { Avatar } from './Avatar';
import type { Chapter, Lesson } from '../content/types';
import type { AvatarConfig } from '../avatars';
import { nextLessonAfter } from '../content';
import { clearLessonDraft, loadLessonDraft, saveLessonDraft } from '../state/lessonDraft';
import { lessonFeedbackUrl } from '../lib/feedback';

interface LessonViewProps {
  chapter: Chapter;
  lesson: Lesson;
  profileId: string;
  profileName: string;
  profileAvatar: AvatarConfig;
  bestStars?: number;
  onComplete: (stars: number) => void;
  onExerciseMistake?: (exerciseId: string) => void;
  onExerciseSuccess?: (exerciseId: string) => void;
}

export function LessonView({
  chapter,
  lesson,
  profileId,
  profileName,
  profileAvatar,
  bestStars = 0,
  onComplete,
  onExerciseMistake,
  onExerciseSuccess,
}: LessonViewProps) {
  const total = lesson.exercises.length;
  const [initialDraft] = useState(() => loadLessonDraft(profileId, lesson.id));
  const [step, setStep] = useState(() => {
    if (initialDraft && initialDraft.step > 0 && initialDraft.step < total) return initialDraft.step;
    return 0;
  });
  const [mistakes, setMistakes] = useState(initialDraft?.mistakes ?? 0);
  const [stepSolved, setStepSolved] = useState(false);
  const [finished, setFinished] = useState(false);
  const [finalStars, setFinalStars] = useState(0);

  const exercise = lesson.exercises[step];

  useEffect(() => {
    setStepSolved(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step, lesson.id]);

  useEffect(() => {
    if (finished) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [finished]);

  useEffect(() => {
    if (finished) return;
    saveLessonDraft(profileId, lesson.id, { step, mistakes });
  }, [profileId, lesson.id, step, mistakes, finished]);

  function goNext() {
    if (step + 1 < total) {
      setStep((s) => s + 1);
      return;
    }
    const stars = mistakes === 0 ? 3 : mistakes === 1 ? 2 : 1;
    clearLessonDraft(profileId, lesson.id);
    setFinalStars(stars);
    setFinished(true);
    onComplete(stars);
  }

  function goPrev() {
    if (step > 0) setStep((s) => s - 1);
  }

  function restart() {
    clearLessonDraft(profileId, lesson.id);
    setStep(0);
    setMistakes(0);
    setStepSolved(false);
    setFinished(false);
    setFinalStars(0);
  }

  const nextLesson = nextLessonAfter(lesson.id);
  const chapterHref = `#/chapitre/${chapter.number}`;
  const recordStars = Math.max(bestStars, finalStars);
  const feedbackUrl = (exerciseId?: string) =>
    lessonFeedbackUrl({
      lessonId: lesson.id,
      lessonTitle: lesson.title,
      chapterNumber: chapter.number,
      chapterTitle: chapter.title,
      exerciseId,
      commit: __COMMIT__,
    });

  if (finished) {
    const recordNote =
      recordStars > finalStars
        ? `Ton record de ${recordStars} étoiles est conservé.`
        : bestStars > 0
          ? `Record personnel : ${recordStars} étoile${recordStars > 1 ? 's' : ''}.`
          : '';
    return (
      <section class="lesson">
        <div class="breadcrumb">
          <a href={chapterHref} aria-label={`Retour au chapitre ${chapter.number} : ${chapter.title}`}>← Chapitre {chapter.number}</a>
        </div>
        <div class="completion card">
          <div class="completion-avatar">
            <Avatar config={profileAvatar} size={84} />
          </div>
          <p class="completion-name">Bravo, {profileName}&nbsp;!</p>
          <div
            class="big-stars"
            aria-label={`${finalStars} étoiles sur 3 cette fois${recordStars > finalStars ? `, record de ${recordStars} étoiles conservé` : ''}`}
          >
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                class={`star ${i < finalStars ? 'filled' : 'empty'}`}
                style={{ animationDelay: `${i * 90}ms` }}
                aria-hidden="true"
              >
                {i < finalStars ? '★' : '☆'}
              </span>
            ))}
          </div>
          <h1>Leçon terminée&nbsp;!</h1>
          <p class="lead">
            {recordStars > finalStars
              ? `${finalStars} étoile${finalStars > 1 ? 's' : ''} cette fois. ${recordNote}`
              : finalStars === 3
                ? 'Sans aucune erreur, parfait\u00a0!'
                : finalStars === 2
                  ? 'Très bien\u00a0! Encore un petit effort pour les 3 étoiles.'
                  : 'Leçon terminée. Rejoue-la pour gagner plus d’étoiles.'}
          </p>
          <p class="completion-recap">
            <strong>{lesson.title}</strong> · {lesson.summary}
          </p>
          <div class="actions completion-primary">
            {nextLesson ? (
              <a class="btn primary" href={`#/lecon/${nextLesson.lesson.id}`}>
                Leçon suivante : {nextLesson.lesson.title}
              </a>
            ) : (
              <a class="btn primary" href="#/">Retour à l’accueil</a>
            )}
          </div>
          <div class="completion-secondary">
            <button type="button" class="btn" onClick={restart}>Refaire la leçon</button>
            <a class="btn" href={chapterHref}>Retour au chapitre</a>
            <a class="btn" href={feedbackUrl()} target="_blank" rel="noopener noreferrer">Donner mon avis</a>
            {nextLesson && <a class="btn" href="#/">Accueil</a>}
          </div>
        </div>
      </section>
    );
  }

  if (!exercise) return null;
  const progress = Math.round(((step + (stepSolved ? 1 : 0)) / total) * 100);

  return (
    <section class="lesson">
      <div class="lesson-topline">
        <div class="breadcrumb">
          <a href={chapterHref} aria-label={`Retour au chapitre ${chapter.number} : ${chapter.title}`}>← Chapitre {chapter.number}</a>
        </div>
        <a class="help-link" href="#/aide">Comment jouer&nbsp;?</a>
      </div>
      <header class="lesson-head">
        <h1>{lesson.title}</h1>
      </header>

      {step === 0 && !stepSolved ? (
        <div class="intro card">
          {lesson.intro.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      ) : (
        <details class="intro-recap card">
          <summary>Rappel de la leçon</summary>
          <div class="intro-body">
            {lesson.intro.map((line, i) => <p key={i}>{line}</p>)}
          </div>
        </details>
      )}

      <ExerciseCard
        key={`${lesson.id}-${exercise.id}`}
        exercise={exercise}
        positionLabel={`Exercice ${step + 1} / ${total}`}
        progress={progress}
        nextLabel={step + 1 < total ? 'Exercice suivant' : 'Terminer la leçon'}
        onNext={goNext}
        onPrev={step > 0 ? goPrev : undefined}
        onMistake={(ex) => {
          setMistakes((m) => m + 1);
          onExerciseMistake?.(ex.id);
        }}
        onSolved={(ex, firstTry) => {
          setStepSolved(true);
          if (firstTry) onExerciseSuccess?.(ex.id);
        }}
      />
      <p class="lesson-feedback">
        Un problème ou une idée pour cette leçon&nbsp;?{' '}
        <a href={feedbackUrl(exercise.id)} target="_blank" rel="noopener noreferrer">Donne ton avis sur GitHub</a>
      </p>
    </section>
  );
}
