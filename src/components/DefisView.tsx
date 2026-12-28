import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { Board } from './Board';
import { applyUci, legalDests } from '../lib/chess';
import { generateMateInOne, generateMateOrNot, type MateInOnePuzzle, type MateOrNotPuzzle } from '../lib/generator';

function DefiMatEnUn() {
  const [puzzle, setPuzzle] = useState<MateInOnePuzzle>(() => generateMateInOne());
  const [boardFen, setBoardFen] = useState(puzzle.fen);
  const [solved, setSolved] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [hint, setHint] = useState(false);
  const [message, setMessage] = useState<{ kind: 'ok' | 'bad' | 'info'; text: string } | null>(null);
  const [score, setScore] = useState({ found: 0, played: 0 });
  const messageRef = useRef<HTMLDivElement>(null);

  const moveInfo = useMemo(() => legalDests(puzzle.fen), [puzzle.fen]);

  useEffect(() => {
    if (message) messageRef.current?.scrollIntoView({ block: 'nearest' });
  }, [message]);

  function nextPuzzle() {
    const p = generateMateInOne();
    setPuzzle(p);
    setBoardFen(p.fen);
    setSolved(false);
    setHint(false);
    setMessage(null);
    setResetKey((k) => k + 1);
  }

  function onMove(orig: string, dest: string) {
    if (solved) return;
    if (orig + dest === puzzle.solution.slice(0, 4)) {
      try {
        const result = applyUci(puzzle.fen, puzzle.solution);
        setBoardFen(result.fen);
        setSolved(true);
        setScore((s) => ({ found: s.found + 1, played: s.played + 1 }));
        setMessage({ kind: 'ok', text: `Bravo ! Ton coup donne échec et mat. Motif : ${puzzle.label}.` });
        return;
      } catch {
        // retombe sur le message d'erreur
      }
    }
    setScore((s) => ({ ...s, played: s.played + 1 }));
    setMessage({ kind: 'bad', text: 'Ce n’est pas le bon coup. Réessaie !' });
    setBoardFen(puzzle.fen);
    setResetKey((k) => k + 1);
  }

  return (
    <div class="defi card">
      <div class="defi-entete">
        <h2>Trouve le mat en 1</h2>
        <span class="pill">Score : {score.found} / {score.played}</span>
      </div>
      <p class="consigne">Déplace une pièce sur l’échiquier pour donner échec et mat en un seul coup.</p>
      <div class="defi-corps">
        <Board
          fen={boardFen}
          mode={solved ? 'view' : 'move'}
          movableColor={moveInfo.color}
          dests={moveInfo.dests}
          resetKey={resetKey}
          highlight={hint && !solved ? [puzzle.from] : undefined}
          annotations={solved ? [{ from: puzzle.from, to: puzzle.to, color: 'green' }] : undefined}
          onMove={onMove}
        />
        <div class="defi-zone">
          {!solved && (
            <p class="tip">Touche la pièce, puis la case d’arrivée.</p>
          )}
          {message && (
            <div ref={messageRef} class={`feedback ${message.kind}`} aria-live="polite">
              {message.text}
            </div>
          )}
          <div class="defi-actions">
            {!solved && (
              <button
                type="button"
                class="btn"
                onClick={() => {
                  setHint(true);
                  setMessage({ kind: 'info', text: `Indice : le coup part de la case ${puzzle.from}.` });
                }}
              >
                Indice
              </button>
            )}
            <button
              type="button"
              class={solved ? 'btn primary' : 'btn btn-quiet'}
              onClick={nextPuzzle}
            >
              {solved ? 'Défi suivant' : 'Passer'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function DefiMatOuPas() {
  const [puzzle, setPuzzle] = useState<MateOrNotPuzzle>(() => generateMateOrNot());
  const [answer, setAnswer] = useState<boolean | null>(null);
  const [score, setScore] = useState({ found: 0, played: 0 });
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (answer !== null) feedbackRef.current?.scrollIntoView({ block: 'nearest' });
  }, [answer]);

  function nextPuzzle() {
    setPuzzle(generateMateOrNot());
    setAnswer(null);
  }

  function respond(saysMate: boolean) {
    if (answer !== null) return;
    setAnswer(saysMate);
    setScore((s) => ({ found: s.found + (saysMate === puzzle.isMate ? 1 : 0), played: s.played + 1 }));
  }

  const correct = answer !== null && answer === puzzle.isMate;

  return (
    <div class="defi card defi-matoupas">
      <div class="defi-entete">
        <h2>Mat ou pas mat&nbsp;?</h2>
        <span class="pill">Score : {score.found} / {score.played}</span>
      </div>
      <p class="consigne">Observe la position : le roi au trait est-il échec et mat&nbsp;?</p>
      <div class="defi-corps">
        <Board fen={puzzle.fen} mode="view" />
        <div class="defi-zone">
          <div class="defi-actions defi-choices">
            <button type="button" class="btn defi-choice" disabled={answer !== null} onClick={() => respond(true)}>
              OUI, c’est mat
            </button>
            <button type="button" class="btn defi-choice" disabled={answer !== null} onClick={() => respond(false)}>
              NON, ce n’est pas mat
            </button>
          </div>
          {answer !== null && (
            <div ref={feedbackRef}>
              <div class={`feedback ${correct ? 'ok' : 'bad'}`} aria-live="polite">
                {correct ? (puzzle.isMate ? 'Bravo, c’est bien un mat.' : 'Bravo, ce n’est pas un mat.') : puzzle.isMate ? 'Non, c’était bien un mat.' : 'Non, ce n’était pas un mat.'}
              </div>
              <p class="defi-revelation"><strong>{puzzle.label}</strong> — {puzzle.idee}</p>
              <div class="defi-actions">
                <button type="button" class="btn primary" onClick={nextPuzzle}>Défi suivant</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function DefisView() {
  const [mode, setMode] = useState<'mat1' | 'matoupas'>('mat1');
  return (
    <section class="defis-view">
      <header class="profiles-head">
        <h1>Défis aléatoires</h1>
        <p class="lead">
          Des positions nouvelles à chaque fois. Trouve le mat en un coup, ou repère s’il y a un mat.
        </p>
      </header>
      <div class="barre">
        <button type="button" aria-pressed={mode === 'mat1'} onClick={() => setMode('mat1')}>Trouver le mat en 1</button>
        <button type="button" aria-pressed={mode === 'matoupas'} onClick={() => setMode('matoupas')}>Mat ou pas mat&nbsp;?</button>
      </div>
      {mode === 'mat1' ? <DefiMatEnUn /> : <DefiMatOuPas />}
    </section>
  );
}
