import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Board } from './Board';
import { Avatar } from './Avatar';
import type { Chapter, Lesson } from '../content/types';
import type { AvatarConfig } from '../avatars';
import { nextLessonAfter } from '../content';
import { applyUci, legalDests } from '../lib/chess';
import { annotationsForExercise } from '../lib/annotations';
import { clearLessonDraft, loadLessonDraft, saveLessonDraft } from '../state/lessonDraft';

interface LessonViewProps {
  chapter: Chapter;
  lesson: Lesson;
  profileId: string;
  profileName: string;
  profileAvatar: AvatarConfig;
  bestStars?: number;
  onComplete: (stars: number) => void;
}

type Feedback = { kind: 'ok' | 'bad'; text: string } | null;

export function LessonView({
  chapter,
  lesson,
  profileId,
  profileName,
  profileAvatar,
  bestStars = 0,
  onComplete,
}: LessonViewProps) {
  const total = lesson.exercises.length;
  const [initialDraft] = useState(() => loadLessonDraft(profileId, lesson.id));
  const [step, setStep] = useState(() => {
    if (initialDraft && initialDraft.step > 0 && initialDraft.step < total) return initialDraft.step;
    return 0;
  });
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(initialDraft?.mistakes ?? 0);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<number[]>([]);
  const [wrongSquares, setWrongSquares] = useState<string[]>([]);
  const [wrongMoves, setWrongMoves] = useState<string[]>([]);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [boardFen, setBoardFen] = useState<string | undefined>(undefined);
  const [finished, setFinished] = useState(false);
  const [finalStars, setFinalStars] = useState(0);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);

  const exercise = lesson.exercises[step];

  useEffect(() => {
    const ex = lesson.exercises[step];
    if (!ex) return;
    setBoardFen(ex.fen);
    setSolved(false);
    setFeedback(null);
    setHintVisible(false);
    setWrongOptions([]);
    setWrongSquares([]);
    setWrongMoves([]);
    setSelectedSquare(null);
    setResetKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step, lesson.id]);

  useEffect(() => {
    if (finished) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [finished]);

  useEffect(() => {
    if (finished) return;
    saveLessonDraft(profileId, lesson.id, { step, mistakes });
  }, [profileId, lesson.id, step, mistakes, finished]);

  useEffect(() => {
    if (solved) whyRef.current?.scrollIntoView({ block: 'nearest' });
    else if (hintVisible) hintRef.current?.scrollIntoView({ block: 'nearest' });
    else if (feedback) feedbackRef.current?.scrollIntoView({ block: 'nearest' });
  }, [solved, hintVisible, feedback]);

  const moveInfo = useMemo(() => {
    if (!exercise || exercise.kind !== 'move') return null;
    return legalDests(exercise.fen, exercise.from);
  }, [exercise]);

  function wrong(text = 'Ce n’est pas la bonne réponse. Réessaie !') {
    setMistakes((m) => m + 1);
    setHintVisible(true);
    setFeedback({ kind: 'bad', text });
  }

  function good(text = 'Bravo, c’est juste !') {
    setSolved(true);
    setFeedback({ kind: 'ok', text });
  }

  function chooseOption(i: number) {
    if (!exercise || exercise.kind !== 'qcm' || solved) return;
    if (i === exercise.answer) {
      good('Bravo, c’est la bonne réponse !');
    } else {
      setWrongOptions((w) => (w.includes(i) ? w : [...w, i]));
      wrong();
    }
  }

  function onMove(orig: string, dest: string) {
    if (!exercise || exercise.kind !== 'move' || solved) return;
    const base = orig + dest;
    const promotion = exercise.promotion ?? 'q';
    const answer = exercise.answers.find(
      (a) => a === base || (a.startsWith(base) && a.length === 5 && a[4] === promotion),
    );
    if (!answer) {
      if (!wrongMoves.includes(base)) {
        setWrongMoves((w) => [...w, base]);
        wrong('Ce n’est pas le coup demandé. Réessaie !');
      }
      setBoardFen(exercise.fen);
      setResetKey((k) => k + 1);
      return;
    }
    try {
      const result = applyUci(exercise.fen, answer);
      setBoardFen(result.fen);
      good(`Bravo ! ${result.san}`);
    } catch {
      wrong('Ce coup n’est pas possible ici. Réessaie !');
      setBoardFen(exercise.fen);
      setResetKey((k) => k + 1);
    }
  }

  function onSquare(sq: string) {
    if (!exercise || exercise.kind !== 'square' || solved) return;
    setSelectedSquare(sq);
    if (exercise.answers.includes(sq)) {
      good('Bravo, c’est la bonne case !');
    } else if (!wrongSquares.includes(sq)) {
      setWrongSquares((w) => [...w, sq]);
      wrong('Ce n’est pas la bonne case. Réessaie !');
    }
  }

  function goNext() {
    if (!solved) return;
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
    setSolved(false);
    setFeedback(null);
    setHintVisible(false);
    setWrongOptions([]);
    setWrongSquares([]);
    setWrongMoves([]);
    setSelectedSquare(null);
    setBoardFen(lesson.exercises[0]?.fen);
    setFinished(false);
    setFinalStars(0);
    setResetKey((k) => k + 1);
  }

  const nextLesson = nextLessonAfter(lesson.id);
  const chapterHref = `#/chapitre/${chapter.number}`;
  const recordStars = Math.max(bestStars, finalStars);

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
            {nextLesson && <a class="btn" href="#/">Accueil</a>}
          </div>
        </div>
      </section>
    );
  }

  if (!exercise) return null;
  const progress = Math.round(((step + (solved ? 1 : 0)) / total) * 100);
  const hasBoard = Boolean(exercise.fen);
  const annotations = annotationsForExercise(exercise, solved);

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

      {step === 0 && !solved ? (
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

      <div class="exercise card">
        <div class="exercise-top">
          {step > 0 && (
            <button type="button" class="btn btn-quiet prev-btn" onClick={goPrev}>← Précédent</button>
          )}
          <span class="pill">Exercice {step + 1} / {total}</span>
          <div class="progress" aria-hidden="true"><div class="progress-fill" style={{ width: `${progress}%` }} /></div>
        </div>
        <h2>{exercise.prompt}</h2>
        <p class="consigne">
          {exercise.kind === 'move' ? 'Déplace la pièce sur l’échiquier.' : exercise.kind === 'square' ? 'Clique sur la case de ton choix.' : 'Choisis la bonne réponse.'}
        </p>

        <div class={hasBoard ? 'exercise-layout' : 'exercise-layout no-board'}>
          {hasBoard && exercise.fen && (
            <div class="board-wrap">
              <Board
                fen={boardFen ?? exercise.fen}
                orientation={exercise.orientation ?? 'white'}
                coords={exercise.coords ?? true}
                highlight={exercise.highlight}
                annotations={annotations}
                mode={exercise.kind === 'move' ? (solved ? 'view' : 'move') : exercise.kind === 'square' ? (solved ? 'view' : 'square') : 'view'}
                movableColor={moveInfo?.color ?? 'white'}
                dests={moveInfo?.dests}
                resetKey={resetKey}
                selectedSquare={selectedSquare}
                onMove={onMove}
                onSquare={onSquare}
              />
            </div>
          )}

          <div class="answer-zone">
            {exercise.kind === 'qcm' && (
              <div class="options">
                {exercise.options.map((opt, i) => {
                  const isWrong = wrongOptions.includes(i);
                  const isGood = solved && i === exercise.answer;
                  return (
                    <button
                      type="button"
                      key={i}
                      class={`option${isGood ? ' good' : ''}${isWrong ? ' bad' : ''}`}
                      disabled={solved || isWrong}
                      onClick={() => chooseOption(i)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            )}

            {exercise.kind === 'move' && !solved && (
              <p class="tip">Touche la pièce, puis la case d’arrivée. Tu peux aussi la faire glisser.</p>
            )}

            {exercise.kind === 'square' && !solved && (
              <p class="tip">Clique directement sur l’échiquier.</p>
            )}

            {feedback && (
              <div ref={feedbackRef} class={`feedback ${feedback.kind}`} aria-live="polite">
                {feedback.text}
              </div>
            )}

            {!solved && hintVisible && exercise.hint && (
              <p ref={hintRef} class="hint">Indice : {exercise.hint}</p>
            )}

            {solved && (
              <div ref={whyRef} class="why" aria-live="polite">
                <strong>Pourquoi&nbsp;?</strong>
                <p>{exercise.explanation}</p>
                <button type="button" class="btn primary" onClick={goNext}>
                  {step + 1 < total ? 'Exercice suivant' : 'Terminer la leçon'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
