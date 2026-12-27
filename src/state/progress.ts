export interface LessonProgress {
  done: boolean;
  stars: number;
}

export interface Progress {
  lessons: Record<string, LessonProgress>;
}

const KEY = 'petit-roi-progress-v1';

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { lessons: {} };
    const parsed = JSON.parse(raw) as Progress;
    return parsed && typeof parsed === 'object' && parsed.lessons ? parsed : { lessons: {} };
  } catch {
    return { lessons: {} };
  }
}

export function saveProgress(progress: Progress): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    // stockage indisponible : la progression reste en mémoire pour la session
  }
}

export function withLesson(progress: Progress, lessonId: string, stars: number): Progress {
  const prev = progress.lessons[lessonId];
  return {
    lessons: {
      ...progress.lessons,
      [lessonId]: { done: true, stars: Math.max(stars, prev?.stars ?? 0) },
    },
  };
}

export function recordLesson(progress: Progress, lessonId: string, stars: number): Progress {
  const next = withLesson(progress, lessonId, stars);
  saveProgress(next);
  return next;
}

export function doneLessons(progress: Progress): number {
  return Object.values(progress.lessons).filter((l) => l.done).length;
}

export function totalStars(progress: Progress): number {
  return Object.values(progress.lessons).reduce((n, l) => n + (l.done ? l.stars : 0), 0);
}
