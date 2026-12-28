import { Chess, type Move, type Square } from 'chess.js';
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

const FILES = 'abcdefgh';
const PIECE_NAMES: Record<string, string> = {
  p: 'pion',
  n: 'cavalier',
  b: 'fou',
  r: 'tour',
  q: 'dame',
  k: 'roi',
};
const PIECE_ORDER = ['k', 'q', 'r', 'b', 'n', 'p'];

export function squareFromPoint(
  rect: { left: number; top: number; width: number; height: number },
  clientX: number,
  clientY: number,
  orientation: Color = 'white',
): string | null {
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  if (x < 0 || y < 0 || x >= rect.width || y >= rect.height) return null;
  const col = Math.min(7, Math.floor((x / rect.width) * 8));
  const row = Math.min(7, Math.floor((y / rect.height) * 8));
  if (orientation === 'white') return FILES[col] + String(8 - row);
  return FILES[7 - col] + String(row + 1);
}

export function describeSquare(fen: string, square: string): string {
  const game = new Chess(fen);
  const piece = game.get(square as Square);
  if (!piece) return `Case ${square}, vide.`;
  return `Case ${square}, ${PIECE_NAMES[piece.type]} ${piece.color === 'w' ? 'blanc' : 'noir'}.`;
}

export function describePosition(fen: string): string {
  const game = new Chess(fen);
  const byColor: { w: Record<string, string[]>; b: Record<string, string[]> } = { w: {}, b: {} };
  for (const row of game.board()) {
    for (const cell of row) {
      if (!cell) continue;
      (byColor[cell.color][cell.type] ??= []).push(cell.square);
    }
  }
  const format = (squares: Record<string, string[]>) =>
    PIECE_ORDER.flatMap((type) => {
      const list = squares[type];
      if (!list || list.length === 0) return [];
      return [`${PIECE_NAMES[type]} ${list.join(' ')}`];
    }).join(', ');
  const turn = game.turn() === 'w' ? 'Blancs' : 'Noirs';
  const white = format(byColor.w) || 'aucune pièce';
  const black = format(byColor.b) || 'aucune pièce';
  return `Trait aux ${turn}. Blancs : ${white}. Noirs : ${black}.`;
}
