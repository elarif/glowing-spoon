import { useEffect, useRef, useState } from 'preact/hooks';
import { Chessground } from 'chessground';
import type { Api } from 'chessground/api';
import type { Config } from 'chessground/config';
import type { Key } from 'chessground/types';
import type { BoardAnnotation, Color } from '../content/types';
import { describePosition, describeSquare, squareFromPoint, turnColorFromFen } from '../lib/chess';

const FILES = 'abcdefgh';

function squareToGrid(square: string, orientation: Color): { col: number; row: number } {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]);
  if (orientation === 'white') return { col: file, row: 8 - rank };
  return { col: 7 - file, row: rank - 1 };
}

function gridToSquare(col: number, row: number, orientation: Color): string {
  if (orientation === 'white') return FILES[col] + String(8 - row);
  return FILES[7 - col] + String(row + 1);
}

export interface BoardProps {
  fen: string;
  orientation?: Color;
  coords?: boolean;
  highlight?: string[];
  annotations?: BoardAnnotation[];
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
  coords = true,
  highlight,
  annotations,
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

  const interactive = mode === 'move' || mode === 'square';
  const [focusSq, setFocusSq] = useState(() =>
    selectedSquare ?? (dests && dests.size > 0 ? Array.from(dests.keys())[0] : 'e4'),
  );
  const [kbSelected, setKbSelected] = useState<string | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const destKey = dests
    ? Array.from(dests.entries()).map(([from, to]) => `${from}:${to.join(',')}`).sort().join('|')
    : '';
  const highlightKey = (highlight ?? []).join(',');
  const annotationKey = (annotations ?? []).map((a) => `${a.from}:${a.to ?? ''}:${a.color ?? ''}`).join(',');
  const drawShapes = (annotations ?? []).map((a) => ({
    orig: a.from as Key,
    dest: a.to ? (a.to as Key) : undefined,
    brush: a.color ?? 'green',
  }));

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
      coordinates: false,
      coordinatesOnSquares: false,
      viewOnly: mode !== 'move',
      animation: { enabled: mode === 'move', duration: 180 },
      highlight: { lastMove: true, check: true, custom: customHighlight },
      drawable: {
        enabled: false,
        visible: drawShapes.length > 0,
        autoShapes: drawShapes,
        eraseOnClick: false,
        defaultSnapToValidMove: false,
      },
      premovable: { enabled: false },
      predroppable: { enabled: false },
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
      const boardEl = el.querySelector('cg-board') ?? el;
      const rect = boardEl.getBoundingClientRect();
      const key = squareFromPoint(rect, ev.clientX, ev.clientY, orientation);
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
  }, [fen, orientation, highlightKey, annotationKey, mode, movableColor, destKey, resetKey]);

  useEffect(() => {
    const ground = groundRef.current;
    if (!ground) return;
    ground.set({ selected: (selectedSquare ?? undefined) as Key | undefined });
  }, [selectedSquare]);

  useEffect(() => {
    if (!interactive) return;
    setKbSelected(null);
    setAnnouncement('');
    const firstMover = dests && dests.size > 0 ? Array.from(dests.keys())[0] : null;
    setFocusSq(selectedSquare ?? firstMover ?? 'e4');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fen, resetKey, mode]);

  useEffect(() => {
    if (mode === 'square' && selectedSquare) setFocusSq(selectedSquare);
  }, [selectedSquare, mode]);

  function moveFocus(deltaCol: number, deltaRow: number) {
    const { col, row } = squareToGrid(focusSq, orientation);
    const nextCol = Math.min(7, Math.max(0, col + deltaCol));
    const nextRow = Math.min(7, Math.max(0, row + deltaRow));
    const next = gridToSquare(nextCol, nextRow, orientation);
    setFocusSq(next);
    setAnnouncement(describeSquare(fen, next));
  }

  function activateSquare() {
    if (mode === 'square') {
      cbRef.current.onSquare?.(focusSq);
      return;
    }
    if (mode !== 'move') return;

    if (kbSelected) {
      if (dests?.get(kbSelected)?.includes(focusSq)) {
        const from = kbSelected;
        setKbSelected(null);
        groundRef.current?.set({ selected: undefined });
        setAnnouncement(`Coup joué de ${from} vers ${focusSq}.`);
        cbRef.current.onMove?.(from, focusSq);
        return;
      }
      if (dests?.has(focusSq)) {
        setKbSelected(focusSq);
        groundRef.current?.set({ selected: focusSq as Key });
        setAnnouncement(`${describeSquare(fen, focusSq)} Pièce sélectionnée.`);
        return;
      }
      setAnnouncement(`Case ${focusSq} : ce n’est pas une case d’arrivée possible.`);
      return;
    }

    if (dests?.has(focusSq)) {
      setKbSelected(focusSq);
      groundRef.current?.set({ selected: focusSq as Key });
      setAnnouncement(
        `${describeSquare(fen, focusSq)} Pièce sélectionnée. Choisis une case d’arrivée avec les flèches puis Entrée.`,
      );
    } else {
      setAnnouncement(`${describeSquare(fen, focusSq)} Aucune pièce à déplacer ici.`);
    }
  }

  function handleKeyDown(ev: KeyboardEvent) {
    if (!interactive) return;
    switch (ev.key) {
      case 'ArrowUp':
        ev.preventDefault();
        moveFocus(0, -1);
        break;
      case 'ArrowDown':
        ev.preventDefault();
        moveFocus(0, 1);
        break;
      case 'ArrowLeft':
        ev.preventDefault();
        moveFocus(-1, 0);
        break;
      case 'ArrowRight':
        ev.preventDefault();
        moveFocus(1, 0);
        break;
      case 'Enter':
      case ' ':
        ev.preventDefault();
        activateSquare();
        break;
      case 'Escape':
        if (kbSelected) {
          ev.preventDefault();
          setKbSelected(null);
          groundRef.current?.set({ selected: undefined });
          setAnnouncement('Sélection annulée.');
        }
        break;
    }
  }

  const files = orientation === 'white' ? Array.from(FILES) : Array.from(FILES).reverse();
  const ranks = orientation === 'white' ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const focusGrid = squareToGrid(focusSq, orientation);
  const focusStyle = {
    left: `${focusGrid.col * 12.5}%`,
    top: `${focusGrid.row * 12.5}%`,
    width: '12.5%',
    height: '12.5%',
  };
  const highlighted = highlight && highlight.length > 0 ? ` Cases mises en évidence : ${highlight.join(', ')}.` : '';
  const annotated = annotations && annotations.length > 0
    ? ` Annotations : ${annotations.map((a) => (a.to ? `flèche de ${a.from} vers ${a.to}` : `cercle sur ${a.from}`)).join(', ')}.`
    : '';
  const position = `Échiquier. ${describePosition(fen)}${highlighted}${annotated}`;
  const interactiveLabel = `Échiquier interactif. ${describePosition(fen)}${highlighted}${annotated} ${describeSquare(fen, focusSq)} Utilise les flèches pour te déplacer et Entrée pour valider.`;

  return (
    <div class={`board-shell${coords ? '' : ' no-coords'}`}>
      <div
        class="board-stage"
        role={interactive ? 'group' : undefined}
        aria-roledescription={interactive ? 'échiquier interactif' : undefined}
        aria-label={interactive ? interactiveLabel : undefined}
        tabIndex={interactive ? 0 : undefined}
        onKeyDown={handleKeyDown}
      >
        <div
          ref={elRef}
          class="board"
          role={interactive ? undefined : 'img'}
          aria-label={interactive ? undefined : position}
          aria-hidden={interactive ? 'true' : undefined}
        />
        {interactive && <span class="board-kb-focus" style={focusStyle} aria-hidden="true" />}
        {interactive && (
          <span class="sr-only" role="status" aria-live="polite">
            {announcement}
          </span>
        )}
      </div>
      {coords && (
        <>
          <div class="board-ranks" aria-hidden="true">
            {ranks.map((rank) => (
              <span key={rank}>{rank}</span>
            ))}
          </div>
          <div class="board-files" aria-hidden="true">
            {files.map((file) => (
              <span key={file}>{file}</span>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
