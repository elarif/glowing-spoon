import type { BoardAnnotation, Exercise } from '../content/types';

export function annotationsForExercise(exercise: Exercise, solved: boolean): BoardAnnotation[] {
  if (!solved) return [];
  if (exercise.annotations && exercise.annotations.length > 0) return exercise.annotations;
  if (exercise.kind === 'move') {
    return exercise.answers.map((uci) => ({
      from: uci.slice(0, 2),
      to: uci.slice(2, 4),
      color: 'green' as const,
    }));
  }
  if (exercise.kind === 'square') {
    return exercise.answers.map((sq) => ({ from: sq, color: 'green' as const }));
  }
  return [];
}
