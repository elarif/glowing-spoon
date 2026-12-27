import type { JSX } from 'preact';
import { normalizeAvatar, paletteById, type AvatarConfig } from '../avatars';

interface AvatarProps {
  config: AvatarConfig;
  size?: number;
  class?: string;
}

function Piece({ piece, fg, bg }: { piece: AvatarConfig['piece']; fg: string; bg: string }) {
  const shadow = 'rgba(0, 0, 0, .18)';
  switch (piece) {
    case 'pawn':
      return (
        <>
          <g transform="translate(1.2 1.4)" fill={shadow}>
            <circle cx="32" cy="19" r="8" />
            <path d="M26 28h12l4 11H22z" />
            <rect x="16" y="39" width="32" height="11" rx="4" />
          </g>
          <circle cx="32" cy="19" r="8" fill={fg} />
          <path d="M26 28h12l4 11H22z" fill={fg} />
          <rect x="16" y="39" width="32" height="11" rx="4" fill={fg} />
        </>
      );
    case 'rook':
      return (
        <>
          <g transform="translate(1.2 1.4)" fill={shadow}>
            <rect x="18" y="16" width="7" height="9" />
            <rect x="28.5" y="16" width="7" height="9" />
            <rect x="39" y="16" width="7" height="9" />
            <rect x="20" y="23" width="24" height="12" />
            <path d="M20 35h24l3 10H17z" />
            <rect x="15" y="45" width="34" height="10" rx="3" />
          </g>
          <g fill={fg}>
            <rect x="18" y="16" width="7" height="9" />
            <rect x="28.5" y="16" width="7" height="9" />
            <rect x="39" y="16" width="7" height="9" />
            <rect x="20" y="23" width="24" height="12" />
            <path d="M20 35h24l3 10H17z" />
            <rect x="15" y="45" width="34" height="10" rx="3" />
          </g>
        </>
      );
    case 'bishop':
      return (
        <>
          <g transform="translate(1.2 1.4)" fill={shadow}>
            <circle cx="32" cy="13" r="4.5" />
            <path d="M32 18c9 6 14 14 14 22H18c0-8 5-16 14-22z" />
            <rect x="17" y="39" width="30" height="7" rx="3" />
            <rect x="14" y="46" width="36" height="9" rx="3" />
          </g>
          <circle cx="32" cy="13" r="4.5" fill={fg} />
          <path d="M32 18c9 6 14 14 14 22H18c0-8 5-16 14-22z" fill={fg} />
          <rect x="17" y="39" width="30" height="7" rx="3" fill={fg} />
          <rect x="14" y="46" width="36" height="9" rx="3" fill={fg} />
          <rect x="31" y="23" width="2" height="11" rx="1" fill={bg} opacity=".45" />
        </>
      );
    case 'knight':
      return (
        <>
          <g transform="translate(1.2 1.4)" fill={shadow}>
            <path d="M24 53c0-9 2-15 8-20 3-2 5-5 5-8l-4 2-4-8 4 1 3-4c2 2 3 4 4 7 4 3 7 8 7 14 0 4-2 8-4 11l-2 9H24z" />
          </g>
          <path d="M24 53c0-9 2-15 8-20 3-2 5-5 5-8l-4 2-4-8 4 1 3-4c2 2 3 4 4 7 4 3 7 8 7 14 0 4-2 8-4 11l-2 9H24z" fill={fg} />
          <circle cx="39" cy="28" r="2.1" fill={bg} opacity=".55" />
        </>
      );
    case 'queen':
      return (
        <>
          <g transform="translate(1.2 1.4)" fill={shadow}>
            <circle cx="16" cy="18" r="4" />
            <circle cx="32" cy="13" r="4.5" />
            <circle cx="48" cy="18" r="4" />
            <path d="M16 22l7 17h18l7-17-10 9-6-12-6 12z" />
            <rect x="18" y="39" width="28" height="7" rx="3" />
            <rect x="14" y="46" width="36" height="9" rx="3" />
          </g>
          <g fill={fg}>
            <circle cx="16" cy="18" r="4" />
            <circle cx="32" cy="13" r="4.5" />
            <circle cx="48" cy="18" r="4" />
            <path d="M16 22l7 17h18l7-17-10 9-6-12-6 12z" />
            <rect x="18" y="39" width="28" height="7" rx="3" />
            <rect x="14" y="46" width="36" height="9" rx="3" />
          </g>
        </>
      );
    case 'king':
      return (
        <>
          <g transform="translate(1.2 1.4)" fill={shadow}>
            <rect x="30" y="6" width="4" height="13" rx="1" />
            <rect x="25.5" y="10.5" width="13" height="4" rx="1" />
            <path d="M20 26l8 6 4-9 4 9 8-6 4 18H16z" />
            <rect x="18" y="44" width="28" height="6" rx="3" />
            <rect x="14" y="50" width="36" height="7" rx="3" />
          </g>
          <g fill={fg}>
            <rect x="30" y="6" width="4" height="13" rx="1" />
            <rect x="25.5" y="10.5" width="13" height="4" rx="1" />
            <path d="M20 26l8 6 4-9 4 9 8-6 4 18H16z" />
            <rect x="18" y="44" width="28" height="6" rx="3" />
            <rect x="14" y="50" width="36" height="7" rx="3" />
          </g>
        </>
      );
  }
}

function PatternBg({ pattern, bg1, bg2 }: { pattern: AvatarConfig['pattern']; bg1: string; bg2: string }) {
  if (pattern === 'dots') {
    const dots: JSX.Element[] = [];
    for (let y = 8; y < 64; y += 12) {
      for (let x = 8; x < 64; x += 12) {
        dots.push(<circle cx={x + ((y / 12) % 2) * 6} cy={y} r="2.4" fill={bg2} opacity=".75" />);
      }
    }
    return <>{dots}</>;
  }
  if (pattern === 'diagonal') {
    return (
      <g fill={bg2} opacity=".75">
        <rect x="-20" y="-4" width="110" height="9" transform="rotate(-24 32 32)" />
        <rect x="-20" y="16" width="110" height="9" transform="rotate(-24 32 32)" />
        <rect x="-20" y="36" width="110" height="9" transform="rotate(-24 32 32)" />
        <rect x="-20" y="56" width="110" height="9" transform="rotate(-24 32 32)" />
      </g>
    );
  }
  if (pattern === 'checker') {
    const squares: JSX.Element[] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if ((r + c) % 2 === 0) {
          squares.push(<rect x={c * 16} y={r * 16} width="16" height="16" fill={bg2} opacity=".7" />);
        }
      }
    }
    return <>{squares}</>;
  }
  return <circle cx="52" cy="54" r="24" fill={bg2} opacity=".55" />;
}

export function Avatar({ config, size = 48, class: className }: AvatarProps) {
  const a = normalizeAvatar(config);
  const pal = paletteById(a.palette);
  const label = `Avatar ${a.piece === 'pawn' ? 'pion' : a.piece === 'knight' ? 'cavalier' : a.piece === 'bishop' ? 'fou' : a.piece === 'rook' ? 'tour' : a.piece === 'queen' ? 'dame' : 'roi'}`;
  return (
    <svg
      class={`avatar${className ? ` ${className}` : ''}`}
      viewBox="0 0 64 64"
      width={size}
      height={size}
      role="img"
      aria-label={label}
    >
      <rect width="64" height="64" rx="14" fill={pal.bg1} />
      <PatternBg pattern={a.pattern} bg1={pal.bg1} bg2={pal.bg2} />
      <Piece piece={a.piece} fg={pal.fg} bg={pal.bg1} />
    </svg>
  );
}
