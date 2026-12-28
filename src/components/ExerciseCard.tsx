import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Board } from './Board';
import type { Exercise } from '../content/types';
import { applyUci, legalDests } from '../lib/chess';
import { annotationsForExercise } from '../lib/annotations';

interface ExerciseCardProps {
  exercise: Exercise;
  positionLabel: string;
  progress: number;
  nextLabel: string;
  onNext: () => void;
  onPrev?: () => void;
  onMistake?: (exercise: Exercise) => void;
  onSolved?: (exercise: Exercise, firstTry: boolean) => void;
}

type Feedback = { kind: 'ok' | 'bad'; text: string } | null;

export function ExerciseCard({
  exercise,
  positionLabel,
  progress,
  nextLabel,
  onNext,
  onPrev,
  onMistake,
  onSolved,
}: ExerciseCardProps) {
  const [solved, setSolved] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [hintVisible, setHintVisible] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<number[]>([]);
  const [wrongSquares, setWrongSquares] = useState<string[]>([]);
  const [wrongMoves, setWrongMoves] = useState<string[]>([]);
  const [selectedSquare, setSelectedSquare] = useState<string | null>(null);
  const [resetKey, setResetKey] = useState(0);
  const [boardFen, setBoardFen] = useState<string | undefined>(exercise.fen);
  const hadMistakeRef = useRef(false);
  const feedbackRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);
  const whyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSolved(false);
    setFeedback(null);
    setHintVisible(false);
    setWrongOptions([]);
    setWrongSquares([]);
    setWrongMoves([]);
    setSelectedSquare(null);
    setBoardFen(exercise.fen);
    setResetKey((k) => k + 1);
    hadMistakeRef.current = false;
  }, [exercise.id]);

  useEffect(() => {
    if (solved) whyRef.current?.scrollIntoView({ block: 'nearest' });
    else if (hintVisible) hintRef.current?.scrollIntoView({ block: 'nearest' });
    else if (feedback) feedbackRef.current?.scrollIntoView({ block: 'nearest' });
  }, [solved, hintVisible, feedback]);

  const moveInfo = useMemo(() => {
    if (exercise.kind !== 'move') return null;
    return legalDests(exercise.fen, exercise.from);
  }, [exercise]);

  function wrong(text = 'Ce n’est pas la bonne réponse. Réessaie !') {
    hadMistakeRef.current = true;
    onMistake?.(exercise);
    setHintVisible(true);
    setFeedback({ kind: 'bad', text });
  }

  function good(text = 'Bravo, c’est juste !') {
    setSolved(true);
    setFeedback({ kind: 'ok', text });
    onSolved?.(exercise, !hadMistakeRef.current);
  }

  function chooseOption(i: number) {
    if (exercise.kind !== 'qcm' || solved) return;
    if (i === exercise.answer) {
      good('Bravo, c’est la bonne réponse !');
    } else {
      setWrongOptions((w) => (w.includes(i) ? w : [...w, i]));
      wrong();
    }
  }

  function onMove(orig: string, dest: string) {
    if (exercise.kind !== 'move' || solved) return;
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
    if (exercise.kind !== 'square' || solved) return;
    setSelectedSquare(sq);
    if (exercise.answers.includes(sq)) {
      good('Bravo, c’est la bonne case !');
    } else if (!wrongSquares.includes(sq)) {
      setWrongSquares((w) => [...w, sq]);
      wrong('Ce n’est pas la bonne case. Réessaie !');
    }
  }

  const hasBoard = Boolean(exercise.fen);
  const annotations = annotationsForExercise(exercise, solved);

  return (
    <div class="exercise card">
      <div class="exercise-top">
        {onPrev && (
          <button type="button" class="btn btn-quiet prev-btn" onClick={onPrev}>← Précédent</button>
        )}
        <span class="pill">{positionLabel}</span>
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
              <button type="button" class="btn primary" onClick={onNext}>
                {nextLabel}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
