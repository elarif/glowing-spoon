import { Chess } from 'chess.js';
import { MATE_TEMPLATES } from '../content/mateTemplates';
import { MATE_IN_ONE_BANK } from '../content/mateInOneBank';

export type Rng = () => number;

export function mulberry32(seed: number): Rng {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FILES = 'abcdefgh';

function sq(file: number, rank: number): string {
  return FILES[file] + String(rank + 1);
}

/** Symétries légales : identité, miroir horizontal, rotation 180° + échange des couleurs, miroir vertical + échange des couleurs. */
function transformSquare(square: string, variant: number): string {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  switch (variant) {
    case 1:
      return sq(7 - file, rank);
    case 2:
      return sq(7 - file, 7 - rank);
    case 3:
      return sq(file, 7 - rank);
    default:
      return square;
  }
}

const SWAPS_COLOR = [false, false, true, true];

export function transformFen(fen: string, variant: number): string {
  const v = ((variant % 4) + 4) % 4;
  const parts = fen.trim().split(/\s+/);
  const game = new Chess(fen);
  const cells: string[][] = Array.from({ length: 8 }, () => Array(8).fill(''));
  for (const row of game.board()) {
    for (const cell of row) {
      if (!cell) continue;
      let piece = cell.color === 'w' ? cell.type.toUpperCase() : cell.type;
      if (SWAPS_COLOR[v]) piece = piece === piece.toUpperCase() ? piece.toLowerCase() : piece.toUpperCase();
      const target = transformSquare(cell.square, v);
      cells[7 - (Number(target[1]) - 1)][FILES.indexOf(target[0])] = piece;
    }
  }
  const placement = cells
    .map((row) => {
      let out = '';
      let empty = 0;
      for (const p of row) {
        if (!p) empty++;
        else {
          if (empty) {
            out += String(empty);
            empty = 0;
          }
          out += p;
        }
      }
      if (empty) out += String(empty);
      return out;
    })
    .join('/');
  const turn = SWAPS_COLOR[v] ? (parts[1] === 'w' ? 'b' : 'w') : parts[1];
  return `${placement} ${turn} - - 0 1`;
}

export interface MateOrNotPuzzle {
  fen: string;
  isMate: boolean;
  type: 'mat' | 'piege';
  label: string;
  idee: string;
  templateId: string;
}

export function generateMateOrNot(rng: Rng = Math.random): MateOrNotPuzzle {
  const template = MATE_TEMPLATES[Math.floor(rng() * MATE_TEMPLATES.length)];
  const variant = Math.floor(rng() * 4);
  const fen = transformFen(template.fen, variant);
  const isMate = new Chess(fen).isCheckmate();
  return {
    fen,
    isMate,
    type: template.type,
    label: template.nom,
    idee: template.idee,
    templateId: template.id,
  };
}

export interface MateInOnePuzzle {
  fen: string;
  solution: string;
  san: string;
  from: string;
  to: string;
  label: string;
}

export function generateMateInOne(rng: Rng = Math.random): MateInOnePuzzle {
  const seed = MATE_IN_ONE_BANK[Math.floor(rng() * MATE_IN_ONE_BANK.length)];
  const variant = Math.floor(rng() * 4);
  const fen = transformFen(seed.fen, variant);
  const from = transformSquare(seed.from, variant);
  const to = transformSquare(seed.to, variant);
  const promotion = seed.promotion ? (seed.promotion as 'q' | 'r' | 'b' | 'n') : undefined;
  const game = new Chess(fen);
  const move = game.move({ from, to, promotion });
  if (!game.isCheckmate()) throw new Error(`Solution de mat en 1 invalide : ${fen} ${from}${to}`);
  return { fen, solution: from + to + seed.promotion, san: move.san, from, to, label: seed.label };
}
