import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { allExercises, chapters, findLesson, nextLessonAfter } from '../src/content';
import { applyUci, describePosition, describeSquare, legalDests, positionInfo, sanToUci, squareFromPoint, turnColorFromFen } from '../src/lib/chess';
import { parseHash } from '../src/router';
import { annotationsForExercise } from '../src/lib/annotations';
import { loadProgress, recordLesson, totalStars } from '../src/state/progress';

const files = 'abcdefgh';

function squareOk(sq: string): boolean {
  return /^[a-h][1-8]$/.test(sq);
}

describe('contenu des chapitres', () => {
  it('a des identifiants uniques', () => {
    const lessonIds = chapters.flatMap((c) => c.lessons.map((l) => l.id));
    const exIds = allExercises().map((e) => e.id);
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
    expect(new Set(exIds).size).toBe(exIds.length);
  });

  it('a des FEN valides et des réponses cohérentes', () => {
    for (const ex of allExercises()) {
      expect(ex.prompt.length, ex.id).toBeGreaterThan(3);
      expect(ex.explanation.length, ex.id).toBeGreaterThan(10);
      expect(ex.fen, `${ex.id} doit avoir un échiquier`).toBeTruthy();
      expect(() => new Chess(ex.fen!), `${ex.id} FEN`).not.toThrow();
      for (const sq of ex.highlight ?? []) expect(squareOk(sq), `${ex.id} highlight ${sq}`).toBe(true);
      for (const a of ex.annotations ?? []) {
        expect(squareOk(a.from), `${ex.id} annotation from ${a.from}`).toBe(true);
        if (a.to) expect(squareOk(a.to), `${ex.id} annotation to ${a.to}`).toBe(true);
        expect(['green', 'red', 'blue', 'yellow']).toContain(a.color ?? 'green');
      }
      if (ex.kind === 'qcm') {
        expect(ex.options.length, ex.id).toBeGreaterThanOrEqual(2);
        expect(ex.answer, ex.id).toBeGreaterThanOrEqual(0);
        expect(ex.answer, ex.id).toBeLessThan(ex.options.length);
        expect(new Set(ex.options).size, ex.id).toBe(ex.options.length);
      } else if (ex.kind === 'square') {
        expect(ex.fen, ex.id).toBeTruthy();
        expect(ex.answers.length, ex.id).toBeGreaterThan(0);
        for (const sq of ex.answers) expect(squareOk(sq), `${ex.id} ${sq}`).toBe(true);
      } else {
        expect(ex.fen, ex.id).toBeTruthy();
        expect(ex.answers.length, ex.id).toBeGreaterThan(0);
        for (const uci of ex.answers) {
          const game = new Chess(ex.fen);
          const from = uci.slice(0, 2);
          const to = uci.slice(2, 4);
          const promotion = uci.length > 4 ? uci[4] : undefined;
          if (ex.from) expect(from, ex.id).toBe(ex.from);
          expect(() => game.move({ from, to, promotion }), `${ex.id} ${uci}`).not.toThrow();
        }
      }
    }
  });

  it('les positions de 2-4 correspondent à leur classement', () => {
    const l = findLesson('2-4')!;
    const [checkEx, mateEx, staleEx] = l.lesson.exercises;
    if (checkEx.kind !== 'qcm' || mateEx.kind !== 'qcm' || staleEx.kind !== 'qcm') throw new Error('types');
    expect(positionInfo(checkEx.fen!)).toEqual({ check: true, mate: false, stalemate: false });
    expect(checkEx.options[checkEx.answer]).toContain('échec');
    expect(positionInfo(mateEx.fen!)).toEqual({ check: true, mate: true, stalemate: false });
    expect(mateEx.options[mateEx.answer]).toBe('Échec et mat');
    expect(positionInfo(staleEx.fen!)).toEqual({ check: false, mate: false, stalemate: true });
    expect(staleEx.options[staleEx.answer]).toBe('Pat');
  });

  it('le roque, la prise en passant et la promotion sont légaux', () => {
    const shortCastle = findLesson('2-1')!.lesson.exercises[0];
    const longCastle = findLesson('2-1')!.lesson.exercises[1];
    const enPassant = findLesson('2-2')!.lesson.exercises[0];
    const promotion = findLesson('2-3')!.lesson.exercises[0];
    if (shortCastle.kind !== 'move' || longCastle.kind !== 'move' || enPassant.kind !== 'move' || promotion.kind !== 'move') throw new Error('types');
    expect(sanToUci(shortCastle.fen, 'O-O')).toBe('e1g1');
    expect(sanToUci(longCastle.fen, 'O-O-O')).toBe('e1c1');
    const ep = new Chess(enPassant.fen).moves({ verbose: true }).find((m) => m.from === 'e5' && m.to === 'd6');
    expect(ep?.flags).toContain('e');
    const promo = new Chess(promotion.fen).moves({ verbose: true }).find((m) => m.from === 'b7' && m.to === 'b8' && m.promotion === 'q');
    expect(promo?.san).toBe('b8=Q+');
  });

  it('enchaîne les leçons correctement', () => {
    expect(nextLessonAfter('1-1')?.lesson.id).toBe('1-2');
    expect(nextLessonAfter('2-5')?.lesson.id).toBe('3-1');
    expect(nextLessonAfter('9-5')?.lesson.id).toBe('10-1');
    expect(nextLessonAfter('10-6')?.lesson.id).toBe('11-1');
    expect(nextLessonAfter('11-5')).toBeUndefined();
  });
});

describe('outils chess.js', () => {
  it('filtre les destinations depuis une case', () => {
    const { color, dests } = legalDests('4k3/8/8/8/8/8/8/4K1N1 w - - 0 1', 'g1');
    expect(color).toBe('white');
    expect(dests.get('g1')?.sort()).toEqual(['e2', 'f3', 'h3']);
    expect(dests.size).toBe(1);
  });

  it('déduit le camp au trait depuis la FEN', () => {
    expect(turnColorFromFen('4k3/8/8/8/8/8/8/4K1N1 w - - 0 1')).toBe('white');
    expect(turnColorFromFen('rnbqkbnr/pppp1ppp/8/4p3/6P1/5P2/PPPPP2P/RNBQKBNR b KQkq - 0 2')).toBe('black');
  });

  it('retrouve la case cliquée à partir du rectangle live, même après scroll', () => {
    const rect = { left: 100, top: 200, width: 320, height: 320 };
    expect(squareFromPoint(rect, 100 + 4.5 * 40, 200 + 4.5 * 40, 'white')).toBe('e4');
    const scrolled = { ...rect, top: 480 };
    expect(squareFromPoint(scrolled, 100 + 4.5 * 40, 480 + 4.5 * 40, 'white')).toBe('e4');
    expect(squareFromPoint(rect, 100 + 6.5 * 40, 200 + 0.5 * 40, 'black')).toBe('b1');
    expect(squareFromPoint(rect, 99, 200)).toBeNull();
  });

  it('décrit les cases et la position pour les lecteurs d’écran', () => {
    const fen = '4k3/8/8/8/8/8/4P3/4K3 w - - 0 1';
    expect(describeSquare(fen, 'e2')).toBe('Case e2, pion blanc.');
    expect(describeSquare(fen, 'e4')).toBe('Case e4, vide.');
    expect(describePosition(fen)).toContain('Trait aux Blancs');
    expect(describePosition(fen)).toContain('roi e1');
    expect(describePosition(fen)).toContain('roi e8');
  });

  it('génère les annotations des exercices résolus', () => {
    const moveEx = allExercises().find((e) => e.id === '1-2-e1')!;
    expect(annotationsForExercise(moveEx, false)).toEqual([]);
    expect(annotationsForExercise(moveEx, true)).toEqual([{ from: 'e2', to: 'e4', color: 'green' }]);
    const squareEx = allExercises().find((e) => e.id === '1-1-e1')!;
    expect(annotationsForExercise(squareEx, true)).toEqual([{ from: 'e4', color: 'green' }]);
    const qcmEx = allExercises().find((e) => e.id === '1-10-e4')!;
    expect(annotationsForExercise(qcmEx, true)).toEqual([{ from: 'c4', to: 'f7', color: 'green' }]);
  });

  it('applique un coup UCI', () => {
    const r = applyUci('4k3/8/8/8/8/8/8/4K1N1 w - - 0 1', 'g1f3');
    expect(r.san).toBe('Nf3');
    expect(r.fen).toContain('5N2');
  });
});

describe('progression et routage', () => {
  it('garde la meilleure étoile', () => {
    let p = loadProgress();
    p = recordLesson(p, '1-1', 2);
    expect(p.lessons['1-1']).toEqual({ done: true, stars: 2 });
    p = recordLesson(p, '1-1', 1);
    expect(p.lessons['1-1'].stars).toBe(2);
    expect(totalStars(p)).toBe(2);
  });

  it('analyse les routes hash', () => {
    expect(parseHash('')).toEqual({ name: 'home' });
    expect(parseHash('#/')).toEqual({ name: 'home' });
    expect(parseHash('#/chapitre/2')).toEqual({ name: 'chapter', chapterId: '2' });
    expect(parseHash('#/lecon/1-3')).toEqual({ name: 'lesson', lessonId: '1-3' });
    expect(parseHash('#/profils')).toEqual({ name: 'profiles' });
    expect(parseHash('#/defis')).toEqual({ name: 'defis' });
    expect(parseHash('#/aide')).toEqual({ name: 'help' });
    expect(parseHash('#/revisions')).toEqual({ name: 'reviews' });
  });
});
