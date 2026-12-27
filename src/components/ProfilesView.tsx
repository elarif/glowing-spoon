import { useState } from 'preact/hooks';
import { Avatar } from './Avatar';
import { AVATAR_PALETTES, AVATAR_PATTERNS, AVATAR_PIECES, randomAvatar, type AvatarConfig } from '../avatars';
import {
  addProfile,
  deleteProfile,
  getActiveProfile,
  setActiveProfile,
  updateProfile,
  type Profile,
  type ProfilesState,
} from '../state/profiles';
import { totalStars, doneLessons } from '../state/progress';

interface ProfilesViewProps {
  state: ProfilesState;
  onChange: (next: ProfilesState) => void;
}

function ProfileCard({
  profile,
  active,
  onSelect,
  onEdit,
  onDelete,
}: {
  profile: Profile;
  active: boolean;
  onSelect: () => void;
  onEdit: () => void;
  onDelete: () => void;
}) {
  const stars = totalStars(profile.progress);
  const done = doneLessons(profile.progress);
  return (
    <article class={`profile-card card${active ? ' active' : ''}`}>
      <Avatar config={profile.avatar} size={72} />
      <div class="profile-info">
        <div class="profile-name-row">
          <h2>{profile.name}</h2>
          {active && <span class="pill">Profil actuel</span>}
        </div>
        <p class="profile-stats">★ {stars} étoiles · {done} leçon{done > 1 ? 's' : ''} terminée{done > 1 ? 's' : ''}</p>
        <div class="profile-actions">
          <button type="button" class="btn primary" onClick={onSelect}>
            {active ? 'Continuer' : 'Choisir ce profil'}
          </button>
          <button type="button" class="btn" onClick={onEdit}>Modifier</button>
          <button type="button" class="btn btn-danger" onClick={onDelete}>Supprimer</button>
        </div>
      </div>
    </article>
  );
}

export function ProfilesView({ state, onChange }: ProfilesViewProps) {
  const active = getActiveProfile(state);
  const hasProfiles = state.profiles.length > 0;
  const [formOpen, setFormOpen] = useState(!hasProfiles);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState<AvatarConfig>(() => randomAvatar());
  const [error, setError] = useState<string | null>(null);
  const showForm = formOpen || !hasProfiles;

  function scrollToForm() {
    window.setTimeout(() => {
      document.querySelector('.profile-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  }

  function startCreate() {
    setEditingId(null);
    setName('');
    setAvatar(randomAvatar());
    setError(null);
    setFormOpen(true);
    scrollToForm();
  }

  function startEdit(p: Profile) {
    setEditingId(p.id);
    setName(p.name);
    setAvatar(p.avatar);
    setError(null);
    setFormOpen(true);
    scrollToForm();
  }

  function cancelForm() {
    setFormOpen(false);
    setEditingId(null);
    setError(null);
  }

  function submit(event: Event) {
    event.preventDefault();
    const clean = name.trim();
    if (!clean) {
      setError('Écris un prénom ou un pseudo pour ton profil.');
      return;
    }
    if (editingId) {
      onChange(updateProfile(state, editingId, { name: clean, avatar }));
      setFormOpen(false);
      setEditingId(null);
      setError(null);
      return;
    }
    const created = addProfile(state, clean, avatar);
    onChange(created.state);
    setFormOpen(false);
    setError(null);
    if (location.hash === '#/profils' || location.hash === '') location.hash = '#/';
  }

  function selectProfile(id: string) {
    onChange(setActiveProfile(state, id));
    location.hash = '#/';
  }

  function removeProfile(p: Profile) {
    if (!window.confirm(`Supprimer le profil de ${p.name} ? Sa progression sera perdue.`)) return;
    const next = deleteProfile(state, p.id);
    onChange(next);
    if (editingId === p.id) cancelForm();
  }

  return (
    <section class="profiles-view">
      <header class="profiles-head">
        <p class="eyebrow">Progression sur cet appareil</p>
        <h1>{hasProfiles ? 'Choisis ton profil' : 'Bienvenue dans Petit Roi !'}</h1>
        <p class="lead">
          Chaque profil garde ses propres étoiles et sa progression. Choisis un avatar parmi les modèles ou génère-en un nouveau.
        </p>
      </header>

      {hasProfiles && (
        <div class="profile-list">
          {state.profiles.map((p) => (
            <ProfileCard
              key={p.id}
              profile={p}
              active={p.id === active?.id}
              onSelect={() => selectProfile(p.id)}
              onEdit={() => startEdit(p)}
              onDelete={() => removeProfile(p)}
            />
          ))}
        </div>
      )}

      {hasProfiles && !showForm && (
        <div class="actions">
          <button type="button" class="btn primary" onClick={startCreate}>Créer un nouveau profil</button>
        </div>
      )}

      {showForm && (
        <form class="profile-form card" onSubmit={submit}>
          <h2>{editingId ? 'Modifier le profil' : hasProfiles ? 'Nouveau profil' : 'Crée ton profil'}</h2>
          <div class="profile-form-grid">
            <div class="avatar-preview">
              <Avatar config={avatar} size={116} />
              <button type="button" class="btn" onClick={() => setAvatar(randomAvatar())}>Générer un avatar</button>
            </div>
            <div class="profile-fields">
              <label class="field-label" for="profile-name">Prénom ou pseudo</label>
              <input
                id="profile-name"
                type="text"
                maxLength={24}
                placeholder="Exemple : Emma"
                value={name}
                onInput={(e) => setName((e.target as HTMLInputElement).value)}
              />

              <fieldset class="avatar-group">
                <legend>Pièce</legend>
                <div class="avatar-choices pieces">
                  {AVATAR_PIECES.map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      class={`avatar-choice${avatar.piece === p.id ? ' selected' : ''}`}
                      aria-pressed={avatar.piece === p.id}
                      aria-label={p.name}
                      title={p.name}
                      onClick={() => setAvatar({ ...avatar, piece: p.id })}
                    >
                      <Avatar config={{ ...avatar, piece: p.id }} size={46} />
                      <span>{p.name}</span>
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset class="avatar-group">
                <legend>Couleurs</legend>
                <div class="avatar-choices colors">
                  {AVATAR_PALETTES.map((pal) => (
                    <button
                      type="button"
                      key={pal.id}
                      class={`color-choice${avatar.palette === pal.id ? ' selected' : ''}`}
                      aria-pressed={avatar.palette === pal.id}
                      aria-label={pal.name}
                      title={pal.name}
                      style={{ background: pal.bg1 }}
                      onClick={() => setAvatar({ ...avatar, palette: pal.id })}
                    >
                      <span style={{ background: pal.bg2 }} />
                      <i style={{ background: pal.fg }} />
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset class="avatar-group">
                <legend>Fond</legend>
                <div class="avatar-choices patterns">
                  {AVATAR_PATTERNS.map((pat) => (
                    <button
                      type="button"
                      key={pat.id}
                      class={`pattern-choice${avatar.pattern === pat.id ? ' selected' : ''}`}
                      aria-pressed={avatar.pattern === pat.id}
                      onClick={() => setAvatar({ ...avatar, pattern: pat.id })}
                    >
                      {pat.name}
                    </button>
                  ))}
                </div>
              </fieldset>

              {error && <p class="form-error" role="alert">{error}</p>}
              <div class="actions">
                <button type="submit" class="btn primary">{editingId ? 'Enregistrer' : 'Créer le profil'}</button>
                {hasProfiles && <button type="button" class="btn" onClick={cancelForm}>Annuler</button>}
              </div>
            </div>
          </div>
        </form>
      )}
    </section>
  );
}
