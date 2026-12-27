import { useEffect, useMemo, useState } from 'preact/hooks';
import { Board } from './Board';
import type { Chapter, Lesson } from '../content/types';
import { nextLessonAfter } from '../content';
import { applyUci, legalDests } from '../lib/chess';

interface LessonViewProps {
  chapter: Chapter;
  lesson: Lesson;
  onComplete: (stars: number) => void;
}

type Feedback = { kind: 'ok' | 'bad'; text: string } | null;

function starsText(stars: number): string {
  return '★'.repeat(stars) + '☆'.repeat(3 - stars);
}

export function LessonView({ chapter, lesson, onComplete }: LessonViewProps) {
  const total = lesson.exercises.length;
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<number[]>([]);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [boardFen, setBoardFen] = useState<string | undefined>(undefined);
  const [finished, setFinished] = useState(false);
  const [finalStars, setFinalStars] = useState(0);

  const exercise = lesson.exercises[step];

  useEffect(() => {
    setStep(0);
    setMistakes(0);
    setFinished(false);
    setFinalStars(0);
  }, [lesson.id]);

  useEffect(() => {
    const ex = lesson.exercises[step];
    setBoardFen(ex.fen);
    setSolved(false);
    setFeedback(null);
    setHintVisible(false);
    setWrongOptions([]);
    setSelectedSquare(null);
    setResetKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [step, lesson.id]);

  useEffect(() => {
    if (finished) window.scrollTo({ top: 0, behavior: 'auto' });
  }, [finished]);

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
      wrong('Ce n’est pas le coup demandé. Réessaie !');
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
    } else {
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
    setFinalStars(stars);
    setFinished(true);
    onComplete(stars);
  }

  function restart() {
    setStep(0);
    setMistakes(0);
    setFinished(false);
    setFinalStars(0);
    setResetKey((k) => k + 1);
  }

  const nextLesson = nextLessonAfter(lesson.id);
  const chapterHref = `#/chapitre/${chapter.number}`;

  if (finished) {
    return (
      <section class="lesson">
        <div class="breadcrumb">
          <a href={chapterHref}>← Chapitre {chapter.number} : {chapter.title}</a>
        </div>
        <div class="completion card">
          <div class="big-stars" aria-label={`${finalStars} étoiles sur 3`}>{starsText(finalStars)}</div>
          <h1>Leçon terminée !</h1>
          <p class="lead">
            {finalStars === 3
              ? 'Sans aucune erreur, parfait !'
              : finalStars === 2
                ? 'Très bien ! Encore un petit effort pour les 3 étoiles.'
                : 'Leçon terminée. Rejoue-la pour gagner plus d’étoiles.'}
          </p>
          <div class="actions">
            {nextLesson && (
              <a class="btn primary" href={`#/lecon/${nextLesson.lesson.id}`}>
                Leçon suivante : {nextLesson.lesson.title}
              </a>
            )}
            <button type="button" class="btn" onClick={restart}>Refaire la leçon</button>
            <a class="btn" href={chapterHref}>Retour au chapitre</a>
            <a class="btn" href="#/">Accueil</a>
          </div>
        </div>
      </section>
    );
  }

  if (!exercise) return null;
  const progress = Math.round(((step + (solved ? 1 : 0)) / total) * 100);
  const hasBoard = Boolean(exercise.fen);

  return (
    <section class="lesson">
      <div class="breadcrumb">
        <a href={chapterHref}>← Chapitre {chapter.number} : {chapter.title}</a>
      </div>
      <header class="lesson-head">
        <p class="eyebrow">Leçon {lesson.id} · {lesson.title}</p>
        <h1>{lesson.title}</h1>
      </header>

      {step === 0 && !solved && (
        <div class="intro card">
          {lesson.intro.map((line, i) => <p key={i}>{line}</p>)}
        </div>
      )}

      <div class="exercise card">
        <div class="exercise-top">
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
                coords={exercise.coords ?? false}
                highlight={exercise.highlight}
                mode={exercise.kind === 'move' ? (solved ? 'view' : 'move') : exercise.kind === 'square' ? 'square' : 'view'}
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
              <p class="tip">Astuce : touche la pièce, puis la case d’arrivée. Tu peux aussi la faire glisser.</p>
            )}

            {exercise.kind === 'square' && !solved && (
              <p class="tip">Clique directement sur l’échiquier.</p>
            )}

            {feedback && (
              <div class={`feedback ${feedback.kind}`} aria-live="polite">
                {feedback.text}
              </div>
            )}

            {!solved && hintVisible && exercise.hint && (
              <p class="hint">Indice : {exercise.hint}</p>
            )}

            {solved && (
              <div class="why" aria-live="polite">
                <strong>Pourquoi ?</strong>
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
