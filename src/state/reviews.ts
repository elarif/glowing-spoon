export interface ReviewItem {
  lessonId: string;
  box: number;
  dueAt: number;
  misses: number;
}

export type Reviews = Record<string, ReviewItem>;

const DAY_MS = 24 * 60 * 60 * 1000;
const MAX_BOX = 4;
const INTERVAL_DAYS = [0, 1, 3, 7, 14] as const;

export function normalizeReviews(input: unknown): Reviews {
  const out: Reviews = {};
  if (!input || typeof input !== 'object') return out;
  for (const [exerciseId, raw] of Object.entries(input as Record<string, unknown>)) {
    if (!raw || typeof raw !== 'object') continue;
    const r = raw as Partial<ReviewItem>;
    if (typeof r.lessonId !== 'string' || !r.lessonId) continue;
    const box = Number(r.box);
    const dueAt = Number(r.dueAt);
    const misses = Number(r.misses);
    if (!Number.isFinite(box) || !Number.isFinite(dueAt) || !Number.isFinite(misses)) continue;
    out[exerciseId] = {
      lessonId: r.lessonId,
      box: Math.max(0, Math.min(MAX_BOX, Math.round(box))),
      dueAt: Math.max(0, Math.round(dueAt)),
      misses: Math.max(0, Math.round(misses)),
    };
  }
  return out;
}

export function recordReviewMistake(
  reviews: Reviews,
  lessonId: string,
  exerciseId: string,
  now = Date.now(),
): Reviews {
  const prev = reviews[exerciseId];
  return {
    ...reviews,
    [exerciseId]: {
      lessonId: prev?.lessonId ?? lessonId,
      box: 0,
      dueAt: now,
      misses: (prev?.misses ?? 0) + 1,
    },
  };
}

export function recordReviewSuccess(reviews: Reviews, exerciseId: string, now = Date.now()): Reviews {
  const item = reviews[exerciseId];
  if (!item) return reviews;
  const nextBox = item.box + 1;
  if (nextBox > MAX_BOX) {
    const { [exerciseId]: _removed, ...rest } = reviews;
    return rest;
  }
  return {
    ...reviews,
    [exerciseId]: {
      ...item,
      box: nextBox,
      dueAt: now + INTERVAL_DAYS[nextBox] * DAY_MS,
    },
  };
}

export function dueReviewIds(reviews: Reviews, now = Date.now()): string[] {
  return Object.entries(reviews)
    .filter(([, item]) => item.dueAt <= now)
    .sort((a, b) => a[1].dueAt - b[1].dueAt || a[1].box - b[1].box || b[1].misses - a[1].misses)
    .map(([id]) => id);
}

export function countDueReviews(reviews: Reviews, now = Date.now()): number {
  let count = 0;
  for (const item of Object.values(reviews)) if (item.dueAt <= now) count += 1;
  return count;
}

export function nextReviewDueAt(reviews: Reviews, now = Date.now()): number | null {
  const times = Object.values(reviews)
    .map((item) => item.dueAt)
    .filter((dueAt) => dueAt > now);
  return times.length > 0 ? Math.min(...times) : null;
}
