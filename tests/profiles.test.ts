import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  addProfile,
  deleteProfile,
  getActiveProfile,
  loadProfilesState,
  recordLessonForProfile,
  saveProfilesState,
  setActiveProfile,
  updateProfile,
  type ProfilesState,
} from '../src/state/profiles';
import { AVATAR_PALETTES, AVATAR_PIECES, AVATAR_PATTERNS, avatarKey, defaultAvatar, normalizeAvatar, paletteById, randomAvatar } from '../src/avatars';
import { doneLessons, totalStars } from '../src/state/progress';

class MemoryStorage {
  private data = new Map<string, string>();
  getItem(key: string) { return this.data.has(key) ? this.data.get(key)! : null; }
  setItem(key: string, value: string) { this.data.set(key, String(value)); }
  removeItem(key: string) { this.data.delete(key); }
  clear() { this.data.clear(); }
}

let storage: MemoryStorage;
beforeEach(() => {
  storage = new MemoryStorage();
  vi.stubGlobal('localStorage', storage);
});

describe('profils et progression', () => {
  it('crée un profil actif avec une progression vide', () => {
    const avatar = { piece: 'knight' as const, palette: 'foret', pattern: 'solid' as const };
    const { state, profile } = addProfile({ profiles: [], activeId: null }, '  Emma  ', avatar);
    expect(profile.name).toBe('Emma');
    expect(profile.avatar).toEqual(avatar);
    expect(getActiveProfile(state)?.id).toBe(profile.id);
    expect(totalStars(profile.progress)).toBe(0);
    expect(doneLessons(profile.progress)).toBe(0);
  });

  it('sépare la progression de deux profils', () => {
    let state: ProfilesState = { profiles: [], activeId: null };
    const a = addProfile(state, 'Emma', defaultAvatar());
    state = a.state;
    const b = addProfile(state, 'Tom', { piece: 'rook', palette: 'ocean', pattern: 'dots' });
    state = b.state;
    state = recordLessonForProfile(state, a.profile.id, '1-1', 3);
    state = recordLessonForProfile(state, b.profile.id, '1-1', 1);
    state = recordLessonForProfile(state, b.profile.id, '1-2', 2);
    const emma = state.profiles.find((p) => p.id === a.profile.id)!;
    const tom = state.profiles.find((p) => p.id === b.profile.id)!;
    expect(totalStars(emma.progress)).toBe(3);
    expect(doneLessons(emma.progress)).toBe(1);
    expect(totalStars(tom.progress)).toBe(3);
    expect(doneLessons(tom.progress)).toBe(2);
    expect(tom.progress.lessons['1-1'].stars).toBe(1);
  });

  it('conserve la meilleure étoile et gère modification, suppression et activation', () => {
    let state: ProfilesState = { profiles: [], activeId: null };
    const a = addProfile(state, 'Emma', defaultAvatar());
    state = a.state;
    const b = addProfile(state, 'Tom', defaultAvatar());
    state = b.state;
    state = recordLessonForProfile(state, a.profile.id, '1-1', 3);
    state = recordLessonForProfile(state, a.profile.id, '1-1', 1);
    expect(state.profiles.find((p) => p.id === a.profile.id)!.progress.lessons['1-1'].stars).toBe(3);

    state = updateProfile(state, a.profile.id, { name: 'Emma L.', avatar: { piece: 'queen', palette: 'corail', pattern: 'checker' } });
    expect(state.profiles.find((p) => p.id === a.profile.id)!.name).toBe('Emma L.');
    expect(state.profiles.find((p) => p.id === a.profile.id)!.avatar.piece).toBe('queen');

    state = setActiveProfile(state, a.profile.id);
    expect(state.activeId).toBe(a.profile.id);
    state = deleteProfile(state, a.profile.id);
    expect(state.profiles).toHaveLength(1);
    expect(state.activeId).toBe(b.profile.id);
    state = deleteProfile(state, b.profile.id);
    expect(state.profiles).toHaveLength(0);
    expect(state.activeId).toBeNull();
  });

  it('sauvegarde et recharge les profils', () => {
    let state: ProfilesState = { profiles: [], activeId: null };
    const a = addProfile(state, 'Emma', { piece: 'bishop', palette: 'prune', pattern: 'diagonal' });
    state = recordLessonForProfile(a.state, a.profile.id, '1-1', 2);
    saveProfilesState(state);
    const loaded = loadProfilesState();
    expect(loaded.profiles).toHaveLength(1);
    expect(loaded.profiles[0].name).toBe('Emma');
    expect(loaded.profiles[0].avatar).toEqual({ piece: 'bishop', palette: 'prune', pattern: 'diagonal' });
    expect(loaded.profiles[0].progress.lessons['1-1'].stars).toBe(2);
    expect(loaded.activeId).toBe(a.profile.id);
  });

  it('migre l’ancienne progression unique vers un profil Joueur 1', () => {
    storage.setItem('petit-roi-progress-v1', JSON.stringify({ lessons: { '1-1': { done: true, stars: 3 } } }));
    const loaded = loadProfilesState();
    expect(loaded.profiles).toHaveLength(1);
    expect(loaded.profiles[0].name).toBe('Joueur 1');
    expect(loaded.profiles[0].progress.lessons['1-1'].stars).toBe(3);
    expect(loaded.activeId).toBe(loaded.profiles[0].id);
    expect(storage.getItem('petit-roi-profiles-v1')).toBeTruthy();
  });
});

describe('avatars', () => {
  it('propose des pièces, palettes et fonds variés', () => {
    expect(AVATAR_PIECES.map((p) => p.id)).toEqual(['pawn', 'knight', 'bishop', 'rook', 'queen', 'king']);
    expect(AVATAR_PALETTES.length).toBeGreaterThanOrEqual(6);
    expect(AVATAR_PATTERNS.map((p) => p.id)).toEqual(['solid', 'dots', 'diagonal', 'checker']);
    for (let i = 0; i < 50; i++) {
      const a = randomAvatar();
      expect(AVATAR_PIECES.some((p) => p.id === a.piece)).toBe(true);
      expect(paletteById(a.palette).id).toBe(a.palette);
      expect(AVATAR_PATTERNS.some((p) => p.id === a.pattern)).toBe(true);
      expect(avatarKey(normalizeAvatar(a))).toBe(avatarKey(a));
    }
  });

  it('normalise les configurations invalides', () => {
    expect(normalizeAvatar(undefined)).toEqual({ piece: 'knight', palette: 'foret', pattern: 'solid' });
    expect(normalizeAvatar({ piece: 'dragon' as never, palette: 'inconnue', pattern: 'rayures' as never })).toEqual({
      piece: 'knight', palette: 'foret', pattern: 'solid',
    });
    expect(paletteById('inconnue').id).toBe('foret');
  });
});
