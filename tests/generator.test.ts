import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { MATE_TEMPLATES } from '../src/content/mateTemplates';
import { MATE_IN_ONE_BANK } from '../src/content/mateInOneBank';
import { generateMateInOne, generateMateOrNot, mulberry32, transformFen } from '../src/lib/generator';

function matingMoves(fen: string): string[] {
  const game = new Chess(fen);
  const mates: string[] = [];
  for (const m of game.moves({ verbose: true })) {
    game.move(m);
    if (game.isCheckmate()) mates.push(m.from + m.to + (m.promotion ?? ''));
    game.undo();
  }
  return mates;
}

describe('générateur de positions', () => {
  it('transforme les positions par symétries légales en gardant le statut', () => {
    for (const t of MATE_TEMPLATES) {
      const isMate = t.type === 'mat';
      for (let v = 0; v < 4; v++) {
        const game = new Chess(transformFen(t.fen, v));
        expect(game.isCheckmate(), `${t.id} variant ${v}`).toBe(isMate);
      }
    }
  });

  it('génère des positions « mat ou pas » valides et bien classées', () => {
    const rng = mulberry32(123);
    const seen = new Set<string>();
    for (let i = 0; i < 80; i++) {
      const p = generateMateOrNot(rng);
      const game = new Chess(p.fen);
      expect(game.isCheckmate()).toBe(p.isMate);
      expect(p.isMate).toBe(p.type === 'mat');
      seen.add(p.fen.split(' ').slice(0, 4).join(' '));
    }
    expect(seen.size).toBeGreaterThan(15);
  });

  it('valide tout le catalogue de mats en 1 et ses variantes', () => {
    for (const seed of MATE_IN_ONE_BANK) {
      for (let v = 0; v < 4; v++) {
        const fen = transformFen(seed.fen, v);
        const mates = matingMoves(fen);
        expect(mates, `${seed.label} v${v} ${fen}`).toHaveLength(1);
      }
    }
  });

  it('génère des mats en 1 valides avec une solution unique', () => {
    for (let seed = 1; seed <= 60; seed++) {
      const p = generateMateInOne(mulberry32(seed));
      const game = new Chess(p.fen);
      expect(game.isCheckmate()).toBe(false);
      expect(game.isStalemate()).toBe(false);
      expect(matingMoves(p.fen), `seed ${seed} ${p.fen}`).toEqual([p.solution]);
      const test = new Chess(p.fen);
      const move = test.move({ from: p.from, to: p.to });
      expect(test.isCheckmate()).toBe(true);
      expect(move.san).toBe(p.san);
    }
  });

  it('est déterministe avec une graine', () => {
    expect(generateMateInOne(mulberry32(42))).toEqual(generateMateInOne(mulberry32(42)));
    expect(generateMateOrNot(mulberry32(42))).toEqual(generateMateOrNot(mulberry32(42)));
  });
});
