import { withLesson, type Progress } from './progress';
import { defaultAvatar, normalizeAvatar, type AvatarConfig } from '../avatars';
import { normalizeReviews, recordReviewMistake, recordReviewSuccess, type Reviews } from './reviews';

export interface Profile {
  id: string;
  name: string;
  avatar: AvatarConfig;
  progress: Progress;
  reviews: Reviews;
}

export interface ProfilesState {
  profiles: Profile[];
  activeId: string | null;
}

const KEY = 'petit-roi-profiles-v1';
const LEGACY_KEY = 'petit-roi-progress-v1';

function newId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') return crypto.randomUUID();
  return `p-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function emptyProgress(): Progress {
  return { lessons: {} };
}

function normalizeProgress(input: unknown): Progress {
  if (!input || typeof input !== 'object') return emptyProgress();
  const lessons: Progress['lessons'] = {};
  const raw = (input as { lessons?: Record<string, unknown> }).lessons;
  if (raw && typeof raw === 'object') {
    for (const [id, value] of Object.entries(raw)) {
      if (value && typeof value === 'object') {
        const v = value as { done?: unknown; stars?: unknown };
        const stars = Number(v.stars);
        lessons[id] = {
          done: Boolean(v.done),
          stars: Number.isFinite(stars) ? Math.max(0, Math.min(3, Math.round(stars))) : 0,
        };
      }
    }
  }
  return { lessons };
}

function normalizeProfile(input: unknown): Profile | null {
  if (!input || typeof input !== 'object') return null;
  const p = input as Partial<Profile>;
  if (!p.id || typeof p.id !== 'string') return null;
  const name = typeof p.name === 'string' && p.name.trim() ? p.name.trim().slice(0, 24) : 'Joueur';
  return {
    id: p.id,
    name,
    avatar: normalizeAvatar(p.avatar),
    progress: normalizeProgress(p.progress),
    reviews: normalizeReviews(p.reviews),
  };
}

function readLegacyProgress(): Progress | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    const raw = localStorage.getItem(LEGACY_KEY);
    if (!raw) return null;
    const progress = normalizeProgress(JSON.parse(raw));
    return Object.keys(progress.lessons).length > 0 ? progress : null;
  } catch {
    return null;
  }
}

export function saveProfilesState(state: ProfilesState): void {
  try {
    if (typeof localStorage === 'undefined') return;
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    // stockage indisponible : la session reste en mémoire
  }
}

export function loadProfilesState(): ProfilesState {
  try {
    if (typeof localStorage !== 'undefined') {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { profiles?: unknown[]; activeId?: unknown };
        const profiles = (Array.isArray(parsed.profiles) ? parsed.profiles : [])
          .map(normalizeProfile)
          .filter((p): p is Profile => p !== null);
        const activeId =
          typeof parsed.activeId === 'string' && profiles.some((p) => p.id === parsed.activeId)
            ? parsed.activeId
            : profiles[0]?.id ?? null;
        return { profiles, activeId };
      }
    }
  } catch {
    // profil illisible : on repart d'un état vide
  }
  const legacy = readLegacyProgress();
  if (legacy) {
    const profile: Profile = {
      id: newId(),
      name: 'Joueur 1',
      avatar: defaultAvatar(),
      progress: legacy,
      reviews: {},
    };
    const state: ProfilesState = { profiles: [profile], activeId: profile.id };
    saveProfilesState(state);
    return state;
  }
  return { profiles: [], activeId: null };
}

export function getActiveProfile(state: ProfilesState): Profile | undefined {
  return state.profiles.find((p) => p.id === state.activeId);
}

export function addProfile(state: ProfilesState, name: string, avatar: AvatarConfig): { state: ProfilesState; profile: Profile } {
  const profile: Profile = {
    id: newId(),
    name: name.trim().slice(0, 24) || 'Joueur',
    avatar: normalizeAvatar(avatar),
    progress: emptyProgress(),
    reviews: {},
  };
  return { state: { profiles: [...state.profiles, profile], activeId: profile.id }, profile };
}

export function updateProfile(
  state: ProfilesState,
  id: string,
  patch: { name?: string; avatar?: AvatarConfig },
): ProfilesState {
  return {
    ...state,
    profiles: state.profiles.map((p) =>
      p.id === id
        ? {
            ...p,
            name: patch.name !== undefined ? patch.name.trim().slice(0, 24) || p.name : p.name,
            avatar: patch.avatar !== undefined ? normalizeAvatar(patch.avatar) : p.avatar,
          }
        : p,
    ),
  };
}

export function deleteProfile(state: ProfilesState, id: string): ProfilesState {
  const profiles = state.profiles.filter((p) => p.id !== id);
  const activeId = state.activeId === id ? profiles[0]?.id ?? null : state.activeId;
  return { profiles, activeId };
}

export function setActiveProfile(state: ProfilesState, id: string): ProfilesState {
  return state.profiles.some((p) => p.id === id) ? { ...state, activeId: id } : state;
}

export function recordLessonForProfile(
  state: ProfilesState,
  profileId: string,
  lessonId: string,
  stars: number,
): ProfilesState {
  return {
    ...state,
    profiles: state.profiles.map((p) =>
      p.id === profileId ? { ...p, progress: withLesson(p.progress, lessonId, stars) } : p,
    ),
  };
}

export function recordMistakeForProfile(
  state: ProfilesState,
  profileId: string,
  lessonId: string,
  exerciseId: string,
  now = Date.now(),
): ProfilesState {
  return {
    ...state,
    profiles: state.profiles.map((p) =>
      p.id === profileId ? { ...p, reviews: recordReviewMistake(p.reviews, lessonId, exerciseId, now) } : p,
    ),
  };
}

export function recordReviewSuccessForProfile(
  state: ProfilesState,
  profileId: string,
  exerciseId: string,
  now = Date.now(),
): ProfilesState {
  return {
    ...state,
    profiles: state.profiles.map((p) =>
      p.id === profileId ? { ...p, reviews: recordReviewSuccess(p.reviews, exerciseId, now) } : p,
    ),
  };
}
