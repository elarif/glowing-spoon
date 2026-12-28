export interface LessonDraft {
  step: number;
  mistakes: number;
}

const PREFIX = 'petit-roi-lesson-draft-v1:';

function key(profileId: string, lessonId: string): string {
  return `${PREFIX}${profileId}:${lessonId}`;
}

export function loadLessonDraft(profileId: string, lessonId: string): LessonDraft | null {
  try {
    const raw = localStorage.getItem(key(profileId, lessonId));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LessonDraft>;
    if (typeof parsed.step !== 'number' || typeof parsed.mistakes !== 'number') return null;
    if (parsed.step < 0 || parsed.mistakes < 0) return null;
    return { step: Math.floor(parsed.step), mistakes: Math.floor(parsed.mistakes) };
  } catch {
    return null;
  }
}

export function saveLessonDraft(profileId: string, lessonId: string, draft: LessonDraft): void {
  try {
    localStorage.setItem(key(profileId, lessonId), JSON.stringify(draft));
  } catch {
    // stockage indisponible : la reprise reste en mémoire pour la session
  }
}

export function clearLessonDraft(profileId: string, lessonId: string): void {
  try {
    localStorage.removeItem(key(profileId, lessonId));
  } catch {
    // rien à nettoyer si le stockage est indisponible
  }
}
