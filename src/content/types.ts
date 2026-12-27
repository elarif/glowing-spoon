export type Color = 'white' | 'black';

interface ExerciseBase {
  id: string;
  prompt: string;
  fen?: string;
  orientation?: Color;
  coords?: boolean;
  highlight?: string[];
  hint?: string;
  explanation: string;
}

export interface QcmExercise extends ExerciseBase {
  kind: 'qcm';
  options: string[];
  answer: number;
}

export interface MoveExercise extends ExerciseBase {
  kind: 'move';
  fen: string;
  from?: string;
  answers: string[];
  promotion?: 'q' | 'r' | 'b' | 'n';
}

export interface SquareExercise extends ExerciseBase {
  kind: 'square';
  fen: string;
  answers: string[];
}

export type Exercise = QcmExercise | MoveExercise | SquareExercise;

export interface Lesson {
  id: string;
  title: string;
  summary: string;
  intro: string[];
  exercises: Exercise[];
}

export interface Chapter {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  lessons: Lesson[];
}
