import { chapter1 } from './chapter1';
import { chapter2 } from './chapter2';
import { chapter3 } from './chapter3';
import { chapter4 } from './chapter4';
import { chapter5 } from './chapter5';
import { chapter6 } from './chapter6';
import { chapter7 } from './chapter7';
import { chapter8 } from './chapter8';
import { chapter9 } from './chapter9';
import { chapter10 } from './chapter10';
import { chapter11 } from './chapter11';
import type { Chapter, Exercise, Lesson } from './types';

export const chapters: Chapter[] = [chapter1, chapter2, chapter3, chapter4, chapter5, chapter6, chapter7, chapter8, chapter9, chapter10, chapter11];

export function findChapter(id: string): Chapter | undefined {
  return chapters.find((c) => c.id === id || String(c.number) === id);
}

export function findLesson(id: string): { chapter: Chapter; lesson: Lesson } | undefined {
  for (const chapter of chapters) {
    const lesson = chapter.lessons.find((l) => l.id === id);
    if (lesson) return { chapter, lesson };
  }
  return undefined;
}

export function findExercise(
  exerciseId: string,
): { chapter: Chapter; lesson: Lesson; exercise: Exercise } | undefined {
  for (const chapter of chapters) {
    for (const lesson of chapter.lessons) {
      const exercise = lesson.exercises.find((e) => e.id === exerciseId);
      if (exercise) return { chapter, lesson, exercise };
    }
  }
  return undefined;
}

export function countExercises(): number {
  return chapters.reduce((n, c) => n + c.lessons.reduce((m, l) => m + l.exercises.length, 0), 0);
}

export function allExercises(): Exercise[] {
  return chapters.flatMap((c) => c.lessons.flatMap((l) => l.exercises));
}

export type { Chapter, Exercise, Lesson };

export function allLessons(): Array<{ chapter: Chapter; lesson: Lesson }> {
  return chapters.flatMap((chapter) => chapter.lessons.map((lesson) => ({ chapter, lesson })));
}

export function nextLessonAfter(lessonId: string): { chapter: Chapter; lesson: Lesson } | undefined {
  const list = allLessons();
  const i = list.findIndex((x) => x.lesson.id === lessonId);
  return i >= 0 ? list[i + 1] : undefined;
}
