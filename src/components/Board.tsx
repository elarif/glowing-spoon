import { useEffect, useRef } from 'preact/hooks';
import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Config } from 'chessground/config';
import type { Key } from 'chessground/types';
import type { Color } from '../content/types';
import { turnColorFromFen } from '../lib/chess';

export interface BoardProps {
  fen: string;
  orientation?: Color;
  coords?: boolean;
  highlight?: string[];
  mode?: 'view' | 'move' | 'square';
  movableColor?: Color;
  dests?: Map<string, string[]>;
  resetKey?: number;
  selectedSquare?: string | null;
  onMove?: (orig: string, dest: string) => void;
  onSquare?: (square: string) => void;
}

export function Board({
  fen,
  orientation = 'white',
  coords = false,
  highlight,
  mode = 'view',
  movableColor = 'white',
  dests,
  resetKey = 0,
  selectedSquare = null,
  onMove,
  onSquare,
}: BoardProps) {
  const elRef = useRef<HTMLDivElement>(null);
  const groundRef = useRef<Api | null>(null);
  const cbRef = useRef({ onMove, onSquare });
  cbRef.current = { onMove, onSquare };

  const destKey = dests
    ? Array.from(dests.entries()).map(([from, to]) => `${from}:${to.join(',')}`).sort().join('|')
    : '';
  const highlightKey = (highlight ?? []).join(',');

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;
    const customHighlight = new Map<Key, string>();
    for (const sq of highlight ?? []) customHighlight.set(sq as Key, 'hint-square');
    const turnColor = mode === 'move' ? movableColor : turnColorFromFen(fen);
    const config: Config = {
      fen,
      orientation,
      turnColor,
      coordinates: coords,
      coordinatesOnSquares: coords,
      viewOnly: mode !== 'move',
      animation: { enabled: mode === 'move', duration: 180 },
      highlight: { lastMove: true, check: true, custom: customHighlight },
      premovable: { enabled: false },
      predroppable: { enabled: false },
      drawable: { enabled: false },
    };
    if (mode === 'move') {
      config.movable = {
        free: false,
        color: movableColor,
        dests: dests ?? new Map(),
        showDests: true,
        events: {
          after: (orig, dest) => cbRef.current.onMove?.(orig, dest),
        },
      };
    }
    const ground = Chessground(el, config);
    groundRef.current = ground;

    const onClick = (ev: MouseEvent) => {
      const key = ground.getKeyAtDomPos([ev.clientX, ev.clientY]);
      if (key) cbRef.current.onSquare?.(key);
    };
    if (mode === 'square') {
      el.classList.add('board-clickable');
      el.addEventListener('click', onClick);
    }

    return () => {
      el.removeEventListener('click', onClick);
      el.classList.remove('board-clickable');
      ground.destroy();
      groundRef.current = null;
    };
    // destKey résume dests pour éviter de recréer l'échiquier à chaque rendu
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, orientation, coords, highlightKey, mode, movableColor, destKey, resetKey]);

  useEffect(() => {
    const ground = groundRef.current;
    if (!ground) return;
    ground.set({ selected: (selectedSquare ?? undefined) as Key | undefined });
  }, [selectedSquare]);

  return <div ref={elRef} class="board" role="img" aria-label="Échiquier" />;
}
