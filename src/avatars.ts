export type AvatarPiece = 'pawn' | 'knight' | 'bishop' | 'rook' | 'queen' | 'king';
export type AvatarPattern = 'solid' | 'dots' | 'diagonal' | 'checker';

export interface AvatarConfig {
  piece: AvatarPiece;
  palette: string;
  pattern: AvatarPattern;
}

export interface AvatarPalette {
  id: string;
  name: string;
  bg1: string;
  bg2: string;
  fg: string;
}

export const AVATAR_PIECES: { id: AvatarPiece; name: string }[] = [
  { id: 'pawn', name: 'Pion' },
  { id: 'knight', name: 'Cavalier' },
  { id: 'bishop', name: 'Fou' },
  { id: 'rook', name: 'Tour' },
  { id: 'queen', name: 'Dame' },
  { id: 'king', name: 'Roi' },
];

export const AVATAR_PATTERNS: { id: AvatarPattern; name: string }[] = [
  { id: 'solid', name: 'Uni' },
  { id: 'dots', name: 'Ronds' },
  { id: 'diagonal', name: 'Diagonales' },
  { id: 'checker', name: 'Échiquier' },
];

export const AVATAR_PALETTES: AvatarPalette[] = [
  { id: 'foret', name: 'Forêt', bg1: '#2f6f57', bg2: '#3f8a6e', fg: '#f7f3e9' },
  { id: 'ocean', name: 'Océan', bg1: '#245b8a', bg2: '#3577ad', fg: '#f7f3e9' },
  { id: 'soleil', name: 'Soleil', bg1: '#d99a1f', bg2: '#e8b84a', fg: '#3a2a0a' },
  { id: 'corail', name: 'Corail', bg1: '#c9563f', bg2: '#de7360', fg: '#fff5f0' },
  { id: 'prune', name: 'Prune', bg1: '#6d4c8a', bg2: '#8866a8', fg: '#fbf3ff' },
  { id: 'ardoise', name: 'Ardoise', bg1: '#3f4a56', bg2: '#556270', fg: '#f2f5f8' },
  { id: 'menthe', name: 'Menthe', bg1: '#3b9b8b', bg2: '#56b3a3', fg: '#082b26' },
  { id: 'nuit', name: 'Nuit', bg1: '#1f2a44', bg2: '#33446b', fg: '#f0d78c' },
];

export function defaultAvatar(): AvatarConfig {
  return { piece: 'knight', palette: 'foret', pattern: 'solid' };
}

export function randomAvatar(): AvatarConfig {
  const piece = AVATAR_PIECES[Math.floor(Math.random() * AVATAR_PIECES.length)].id;
  const palette = AVATAR_PALETTES[Math.floor(Math.random() * AVATAR_PALETTES.length)].id;
  const pattern = AVATAR_PATTERNS[Math.floor(Math.random() * AVATAR_PATTERNS.length)].id;
  return { piece, palette, pattern };
}

export function paletteById(id: string): AvatarPalette {
  return AVATAR_PALETTES.find((p) => p.id === id) ?? AVATAR_PALETTES[0];
}

export function normalizeAvatar(input: Partial<AvatarConfig> | undefined): AvatarConfig {
  const piece = AVATAR_PIECES.some((p) => p.id === input?.piece) ? (input!.piece as AvatarPiece) : 'knight';
  const pattern = AVATAR_PATTERNS.some((p) => p.id === input?.pattern) ? (input!.pattern as AvatarPattern) : 'solid';
  const palette = AVATAR_PALETTES.some((p) => p.id === input?.palette) ? input!.palette! : AVATAR_PALETTES[0].id;
  return { piece, palette, pattern };
}

export function avatarKey(a: AvatarConfig): string {
  return `${a.piece}:${a.palette}:${a.pattern}`;
}
