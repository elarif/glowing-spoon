import { beforeEach, describe, expect, it, vi } from 'vitest';
import { clearLessonDraft, loadLessonDraft, saveLessonDraft } from '../src/state/lessonDraft';

class MemoryStorage {
  private data = new Map<string, string>();
  getItem(key: string): string | null {
    return this.data.get(key) ?? null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

beforeEach(() => {
  vi.stubGlobal('localStorage', new MemoryStorage());
});

describe('brouillon de leçon', () => {
  it('enregistre, recharge et efface la reprise', () => {
    expect(loadLessonDraft('p1', '1-2')).toBeNull();
    saveLessonDraft('p1', '1-2', { step: 2, mistakes: 1 });
    expect(loadLessonDraft('p1', '1-2')).toEqual({ step: 2, mistakes: 1 });
    clearLessonDraft('p1', '1-2');
    expect(loadLessonDraft('p1', '1-2')).toBeNull();
  });

  it('ignore un brouillon invalide', () => {
    localStorage.setItem('petit-roi-lesson-draft-v1:p1:1-1', JSON.stringify({ step: -1, mistakes: 0 }));
    expect(loadLessonDraft('p1', '1-1')).toBeNull();
    localStorage.setItem('petit-roi-lesson-draft-v1:p1:1-1', 'not-json');
    expect(loadLessonDraft('p1', '1-1')).toBeNull();
  });
});
