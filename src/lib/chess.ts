import { Chess, type Move } from 'chess.js';
import type { Color } from '../content/types';

export function turnColorFromFen(fen: string): Color {
  return fen.trim().split(/\s+/)[1] === 'b' ? 'black' : 'white';
}

export function legalDests(fen: string, onlyFrom?: string): { color: Color; dests: Map<string, string[]> } {
  const game = new Chess(fen);
  const color: Color = game.turn() === 'w' ? 'white' : 'black';
  const dests = new Map<string, string[]>();
  for (const move of game.moves({ verbose: true }) as Move[]) {
    if (onlyFrom && move.from !== onlyFrom) continue;
    if (!dests.has(move.from)) dests.set(move.from, []);
    const list = dests.get(move.from)!;
    if (!list.includes(move.to)) list.push(move.to);
  }
  return { color, dests };
}

export function applyUci(fen: string, uci: string): { san: string; fen: string } {
  const game = new Chess(fen);
  const from = uci.slice(0, 2);
  const to = uci.slice(2, 4);
  const promotion = uci.length > 4 ? (uci[4] as 'q' | 'r' | 'b' | 'n') : undefined;
  const move = game.move({ from, to, promotion });
  return { san: move.san, fen: game.fen() };
}

export function sanToUci(fen: string, san: string): string {
  const game = new Chess(fen);
  const move = game.move(san);
  return move.from + move.to + (move.promotion ?? '');
}

export function positionInfo(fen: string): { check: boolean; mate: boolean; stalemate: boolean } {
  const game = new Chess(fen);
  return { check: game.isCheck(), mate: game.isCheckmate(), stalemate: game.isStalemate() };
}
