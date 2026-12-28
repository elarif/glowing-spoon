import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  countDueReviews,
  dueReviewIds,
  nextReviewDueAt,
  normalizeReviews,
  recordReviewMistake,
  recordReviewSuccess,
} from '../src/state/reviews';
import {
  addProfile,
  loadProfilesState,
  recordLessonForProfile,
  recordMistakeForProfile,
  recordReviewSuccessForProfile,
  saveProfilesState,
  type ProfilesState,
} from '../src/state/profiles';
import { defaultAvatar } from '../src/avatars';

class MemoryStorage {
  private data = new Map<string, string>();
  getItem(key: string) { return this.data.has(key) ? this.data.get(key)! : null; }
  setItem(key: string, value: string) { this.data.set(key, String(value)); }
  removeItem(key: string) { this.data.delete(key); }
  clear() { this.data.clear(); }
}

const DAY = 24 * 60 * 60 * 1000;

beforeEach(() => {
  vi.stubGlobal('localStorage', new MemoryStorage());
});

describe('révisions et boîte de Leitner', () => {
  it('crée un élément dû immédiatement après une erreur', () => {
    const now = 1_000_000;
    const reviews = recordReviewMistake({}, '1-2', '1-2-e1', now);
    expect(reviews['1-2-e1']).toEqual({ lessonId: '1-2', box: 0, dueAt: now, misses: 1 });
    expect(countDueReviews(reviews, now)).toBe(1);
    expect(dueReviewIds(reviews, now)).toEqual(['1-2-e1']);
  });

  it('fait progresser les intervalles puis maîtrise l’exercice', () => {
    let now = 0;
    let reviews = recordReviewMistake({}, '1-2', '1-2-e1', now);
    const expectedDays = [1, 3, 7, 14];
    for (let step = 0; step < 4; step++) {
      const nextBox = step + 1;
      reviews = recordReviewSuccess(reviews, '1-2-e1', now);
      expect(reviews['1-2-e1'].box).toBe(nextBox);
      expect(reviews['1-2-e1'].dueAt).toBe(now + expectedDays[step] * DAY);
      now = reviews['1-2-e1'].dueAt;
    }
    reviews = recordReviewSuccess(reviews, '1-2-e1', now);
    expect(reviews['1-2-e1']).toBeUndefined();
    expect(countDueReviews(reviews, now)).toBe(0);
  });

  it('réinitialise la boîte après une nouvelle erreur', () => {
    let reviews = recordReviewMistake({}, '1-2', '1-2-e1', 0);
    reviews = recordReviewSuccess(reviews, '1-2-e1', 0);
    expect(reviews['1-2-e1'].box).toBe(1);
    reviews = recordReviewMistake(reviews, '1-2', '1-2-e1', 10);
    expect(reviews['1-2-e1']).toMatchObject({ box: 0, dueAt: 10, misses: 2 });
  });

  it('ignore les entrées invalides au chargement', () => {
    expect(normalizeReviews(null)).toEqual({});
    expect(normalizeReviews({ x: { lessonId: '1-1', box: 99, dueAt: 5, misses: -2 }, y: 'bad' })).toEqual({
      x: { lessonId: '1-1', box: 4, dueAt: 5, misses: 0 },
    });
  });

  it('trie les révisions dues et calcule la prochaine échéance', () => {
    const now = 10 * DAY;
    let reviews = recordReviewMistake({}, '1-1', 'b', now - DAY);
    reviews = recordReviewMistake(reviews, '1-1', 'a', now - 2 * DAY);
    reviews = recordReviewSuccess(reviews, 'b', now);
    expect(dueReviewIds(reviews, now)).toEqual(['a']);
    expect(countDueReviews(reviews, now)).toBe(1);
    expect(nextReviewDueAt(reviews, now)).toBe(now + DAY);
  });

  it('enregistre les révisions par profil et les persiste', () => {
    let state: ProfilesState = { profiles: [], activeId: null };
    const a = addProfile(state, 'Emma', defaultAvatar());
    state = a.state;
    const b = addProfile(state, 'Tom', defaultAvatar());
    state = b.state;
    state = recordLessonForProfile(state, a.profile.id, '1-1', 3);
    state = recordMistakeForProfile(state, a.profile.id, '1-2', '1-2-e1', 100);
    state = recordMistakeForProfile(state, b.profile.id, '1-2', '1-2-e1', 200);
    state = recordReviewSuccessForProfile(state, a.profile.id, '1-2-e1', 100);
    const emma = state.profiles.find((p) => p.id === a.profile.id)!;
    const tom = state.profiles.find((p) => p.id === b.profile.id)!;
    expect(emma.reviews['1-2-e1'].box).toBe(1);
    expect(tom.reviews['1-2-e1'].box).toBe(0);
    saveProfilesState(state);
    const loaded = loadProfilesState();
    expect(loaded.profiles.find((p) => p.id === a.profile.id)!.reviews['1-2-e1'].box).toBe(1);
  });
});
