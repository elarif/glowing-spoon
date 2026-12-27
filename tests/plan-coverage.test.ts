import { describe, expect, it } from 'vitest';
import { Chess } from 'chess.js';
import { chapters, findLesson } from '../src/content';
import { MATE_TEMPLATES } from '../src/content/mateTemplates';

const EXPECTED = [
  { id: 'ch1', number: 1, title: 'Le plateau et les pièces', lessons: 10, exercises: 34 },
  { id: 'ch2', number: 2, title: 'Les règles spéciales', lessons: 5, exercises: 18 },
  { id: 'ch3', number: 3, title: 'Échec, défense et tactiques de base', lessons: 11, exercises: 42 },
  { id: 'ch4', number: 4, title: 'Reconnaître les mats', lessons: 8, exercises: 56 },
  { id: 'ch5', number: 5, title: 'Fabriquer et générer un mat', lessons: 4, exercises: 16 },
  { id: 'ch6', number: 6, title: 'Trouver le mat en 1', lessons: 5, exercises: 20 },
  { id: 'ch7', number: 7, title: 'Stratégie et plan de jeu', lessons: 6, exercises: 22 },
  { id: 'ch8', number: 8, title: 'Fins de partie', lessons: 5, exercises: 20 },
  { id: 'ch9', number: 9, title: 'Jouer, analyser et progresser', lessons: 5, exercises: 20 },
  { id: 'ch10', number: 10, title: 'Tactiques avancées', lessons: 6, exercises: 24 },
  { id: 'ch11', number: 11, title: 'Finales de pions et de tours', lessons: 5, exercises: 21 },
];

function mateMoves(fen: string): string[] {
  const game = new Chess(fen);
  const mates: string[] = [];
  for (const m of game.moves({ verbose: true })) {
    game.move(m);
    if (game.isCheckmate()) mates.push(m.from + m.to + (m.promotion ?? ''));
    game.undo();
  }
  return mates;
}

describe('couverture du plan en 11 chapitres', () => {
  it('contient les 11 chapitres avec les bons nombres de leçons et d’exercices', () => {
    expect(chapters.map((c) => c.id)).toEqual(EXPECTED.map((e) => e.id));
    for (const exp of EXPECTED) {
      const chapter = chapters.find((c) => c.id === exp.id)!;
      expect(chapter.number, exp.id).toBe(exp.number);
      expect(chapter.title, exp.id).toBe(exp.title);
      expect(chapter.lessons.length, `${exp.id} leçons`).toBe(exp.lessons);
      const total = chapter.lessons.reduce((n, l) => n + l.exercises.length, 0);
      expect(total, `${exp.id} exercices`).toBe(exp.exercises);
      for (const lesson of chapter.lessons) {
        expect(lesson.id.startsWith(`${exp.number}-`), lesson.id).toBe(true);
        expect(lesson.exercises.length, `${lesson.id} au moins 1 exercice`).toBeGreaterThan(0);
        expect(lesson.intro.length, `${lesson.id} intro`).toBeGreaterThan(0);
        for (const ex of lesson.exercises) {
          expect(ex.id.startsWith(`${lesson.id}-e`), ex.id).toBe(true);
        }
      }
    }
    expect(chapters.reduce((n, c) => n + c.lessons.length, 0)).toBe(70);
    expect(chapters.reduce((n, c) => n + c.lessons.reduce((m, l) => m + l.exercises.length, 0), 0)).toBe(293);
  });

  it('chapitres 10 et 11 : toutes les leçons du plan sont présentes', () => {
    const ch10 = chapters.find((c) => c.id === 'ch10')!;
    expect(ch10.lessons.map((l) => l.id)).toEqual(['10-1', '10-2', '10-3', '10-4', '10-5', '10-6']);
    expect(ch10.lessons.map((l) => l.title)).toEqual([
      'Zugzwang',
      'Interférence et dégagement (clearance)',
      'Sacrifice grec',
      'Déviation et attraction',
      'Sous-promotion et desperado',
      'Contre-échec et destruction du défenseur (undermining)',
    ]);
    const ch11 = chapters.find((c) => c.id === 'ch11')!;
    expect(ch11.lessons.map((l) => l.id)).toEqual(['11-1', '11-2', '11-3', '11-4', '11-5']);
    expect(ch11.lessons.map((l) => l.title)).toEqual([
      'Cases clés',
      'Opposition et pion tour en 7e contre dame',
      'Tour derrière le pion passé, couper le roi',
      'Lucena',
      'Philidor, pion tour en 7e et tour passive contre tour, finales pratiques',
    ]);
    const underpromotion = findLesson('10-5')!.lesson.exercises.find((e) => e.id === '10-5-e2');
    expect(underpromotion?.kind).toBe('move');
    if (underpromotion?.kind === 'move') expect(underpromotion.promotion).toBe('n');
  });

  it('chapitre 4 : les 33 positions classiques sont classées mat / échec / pat', () => {
    const ch4 = chapters.find((c) => c.id === 'ch4')!;
    const exercises = ch4.lessons.slice(0, 5).flatMap((l) => l.exercises);
    expect(exercises).toHaveLength(33);
    expect(new Set(exercises.map((e) => e.fen))).toEqual(new Set(MATE_TEMPLATES.map((t) => t.fen)));
    for (const ex of exercises) {
      expect(ex.kind, ex.id).toBe('qcm');
      if (ex.kind !== 'qcm') continue;
      expect(ex.options).toEqual(['Échec et mat', 'Échec, mais pas mat', 'Pat']);
      const game = new Chess(ex.fen!);
      const expected = game.isCheckmate() ? 0 : game.isStalemate() ? 2 : game.isCheck() ? 1 : -1;
      expect(expected, `${ex.id} doit être mat, échec ou pat`).toBeGreaterThanOrEqual(0);
      expect(ex.answer, ex.id).toBe(expected);
    }
  });

  it('chapitre 4 : les 13 mats nommés sont bien des échecs et mats', () => {
    const ch4 = chapters.find((c) => c.id === 'ch4')!;
    const lesson = ch4.lessons.find((l) => l.id === '4-6')!;
    expect(lesson.exercises).toHaveLength(13);
    const names = ['Balestra', 'Blind Swine', 'Corner', 'Double bishop', 'Dovetail', 'Hook', 'Kill box', 'Pillsbury', 'Morphy', 'Opera', 'Swallow’s tail', 'Triangle', 'Vuković'];
    const found = new Set<string>();
    for (const ex of lesson.exercises) {
      expect(ex.kind, ex.id).toBe('qcm');
      if (ex.kind !== 'qcm') continue;
      expect(new Chess(ex.fen!).isCheckmate(), `${ex.id} doit être mat`).toBe(true);
      const answer = ex.options[ex.answer];
      const name = names.find((n) => answer.includes(n));
      expect(name, `${ex.id} nomme le mat`).toBeTruthy();
      found.add(name!);
    }
    expect(found).toEqual(new Set(names));
  });

  it('chapitre 4 : les 5 mats de pièces difficiles ont une solution unique', () => {
    const ch4 = chapters.find((c) => c.id === 'ch4')!;
    const lesson = ch4.lessons.find((l) => l.id === '4-8')!;
    expect(lesson.exercises).toHaveLength(5);
    for (const ex of lesson.exercises) {
      expect(ex.kind, ex.id).toBe('move');
      if (ex.kind !== 'move') continue;
      const game = new Chess(ex.fen);
      expect(game.isCheckmate(), `${ex.id} ne doit pas être déjà mat`).toBe(false);
      const mates = mateMoves(ex.fen);
      expect(mates, `${ex.id} solution unique`).toHaveLength(1);
      expect(ex.answers, ex.id).toEqual(mates);
    }
  });

  it('chapitre 6 : 20 exercices de mat en 1 avec solution unique', () => {
    const ch6 = chapters.find((c) => c.id === 'ch6')!;
    const exercises = ch6.lessons.flatMap((l) => l.exercises);
    expect(exercises).toHaveLength(20);
    const positions = new Set<string>();
    for (const ex of exercises) {
      expect(ex.kind, ex.id).toBe('move');
      if (ex.kind !== 'move') continue;
      const game = new Chess(ex.fen);
      expect(game.isCheckmate(), `${ex.id} ne doit pas être déjà mat`).toBe(false);
      expect(game.isStalemate(), `${ex.id} ne doit pas être pat`).toBe(false);
      const mates = mateMoves(ex.fen);
      expect(mates, `${ex.id} solution unique`).toHaveLength(1);
      expect(ex.answers, ex.id).toEqual(mates);
      positions.add(ex.fen.split(' ').slice(0, 4).join(' '));
    }
    expect(positions.size).toBe(20);
  });
});
