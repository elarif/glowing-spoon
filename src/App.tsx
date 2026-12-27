import { useEffect, useRef, useState } from 'preact/hooks';
import { findChapter, findLesson } from './content';
import { parseHash, type Route } from './router';
import { totalStars } from './state/progress';
import { getActiveProfile, loadProfilesState, recordLessonForProfile, saveProfilesState, type ProfilesState } from './state/profiles';
import { HomeView } from './components/HomeView';
import { ChapterView } from './components/ChapterView';
import { LessonView } from './components/LessonView';
import { ProfilesView } from './components/ProfilesView';
import { Avatar } from './components/Avatar';
import { DefisView } from './components/DefisView';

const UPDATE_HINT = 'Double-clique pour mettre à jour l’application';
const UPDATE_HINT_TOUCH = 'Touche pour mettre à jour l’application';

export function App() {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  const [profilesState, setProfilesState] = useState<ProfilesState>(() => loadProfilesState());
  const activeProfile = getActiveProfile(profilesState);
  const applyProfiles = (next: ProfilesState) => {
    saveProfilesState(next);
    setProfilesState(next);
  };
  const [updating, setUpdating] = useState(false);
  const [updateMessage, setUpdateMessage] = useState<string | null>(null);
  const updateTimer = useRef<number | undefined>(undefined);
  const touch = window.matchMedia?.('(pointer: coarse)')?.matches ?? false;

  useEffect(() => {
    const onHash = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    if (!import.meta.env.PROD || !('serviceWorker' in navigator) || location.protocol === 'file:') return;
    const register = () => {
      navigator.serviceWorker
        .register(`${import.meta.env.BASE_URL}sw.js`, {
          scope: import.meta.env.BASE_URL,
          updateViaCache: 'none',
        })
        .catch((error) => console.warn('Service worker non enregistré :', error));
    };
    if (document.readyState === 'complete') register();
    else {
      window.addEventListener('load', register, { once: true });
      return () => window.removeEventListener('load', register);
    }
  }, []);

  useEffect(() => () => window.clearTimeout(updateTimer.current), []);

  async function updateApp() {
    if (updating) return;
    setUpdating(true);
    setUpdateMessage('Mise à jour en cours…');
    window.clearTimeout(updateTimer.current);

    let reloaded = false;
    const reload = () => {
      if (reloaded) return;
      reloaded = true;
      window.location.reload();
    };
    const onControllerChange = () => reload();

    try {
      if ('serviceWorker' in navigator) {
        const registration = await navigator.serviceWorker.getRegistration();
        if (registration) {
          navigator.serviceWorker.addEventListener('controllerchange', onControllerChange, { once: true });
          await registration.update();
          const pending = registration.installing || registration.waiting;
          if (!pending) {
            reload();
            return;
          }
          updateTimer.current = window.setTimeout(reload, 10000);
          return;
        }
      }
      reload();
    } catch {
      navigator.serviceWorker?.removeEventListener('controllerchange', onControllerChange);
      window.clearTimeout(updateTimer.current);
      setUpdating(false);
      setUpdateMessage('Mise à jour impossible. Vérifie ta connexion.');
      updateTimer.current = window.setTimeout(() => setUpdateMessage(null), 5000);
    }
  }

  const stars = activeProfile ? totalStars(activeProfile.progress) : 0;

  let content;
  if (route.name === 'defis' && activeProfile) {
    content = <DefisView />;
  } else if (route.name === 'profiles' || !activeProfile) {
    content = <ProfilesView state={profilesState} onChange={applyProfiles} />;
  } else if (route.name === 'chapter') {
    const chapter = findChapter(route.chapterId);
    content = chapter ? (
      <ChapterView chapter={chapter} progress={activeProfile.progress} />
    ) : (
      <HomeView progress={activeProfile.progress} />
    );
  } else if (route.name === 'lesson') {
    const found = findLesson(route.lessonId);
    content = found ? (
      <LessonView
        key={`${activeProfile.id}-${found.lesson.id}`}
        chapter={found.chapter}
        lesson={found.lesson}
        onComplete={(lessonStars) => {
          setProfilesState((prev) => {
            const next = recordLessonForProfile(prev, activeProfile.id, found.lesson.id, lessonStars);
            saveProfilesState(next);
            return next;
          });
        }}
      />
    ) : (
      <HomeView progress={activeProfile.progress} />
    );
  } else {
    content = <HomeView progress={activeProfile.progress} />;
  }

  const updateHint = touch ? UPDATE_HINT_TOUCH : UPDATE_HINT;

  return (
    <>
      <header class="site-header">
        <div class="site-header-inner">
          <a class="brand" href="#/">
            <svg viewBox="0 0 64 64" width="34" height="34" aria-hidden="true">
              <rect width="64" height="64" rx="13" fill="#2f6f57" />
              <path d="M12 45h40v8H12z" fill="#f7f3e9" />
              <path d="M14 40 17 21l9 8 6-13 6 13 9-8 3 19z" fill="#f7f3e9" />
              <circle cx="17" cy="20" r="4" fill="#f0c04a" />
              <circle cx="32" cy="15" r="4.5" fill="#f0c04a" />
              <circle cx="47" cy="20" r="4" fill="#f0c04a" />
            </svg>
            <span>Petit Roi</span>
          </a>
          {activeProfile && (
            <>
              <nav aria-label="Navigation principale">
                <a href="#/">Accueil</a>
                <a href="#/defis">Défis</a>
              </nav>
              <div class="stars-chip" title="Étoiles gagnées">★ {stars}</div>
            </>
          )}
          {activeProfile && (
            <a class="profile-chip" href="#/profils" title="Changer de profil">
              <Avatar config={activeProfile.avatar} size={30} />
              <span class="profile-chip-name">{activeProfile.name}</span>
            </a>
          )}
        </div>
      </header>
      <main class="container">{content}</main>
      <footer class="site-footer">
        <p>
          Petit Roi · apprendre les échecs dès 8 ans · fonctionne hors ligne ·{' '}
          <a href="https://github.com/elarif/glowing-spoon">code source</a> (GPL-3.0-or-later) ·{' '}
          <button
            type="button"
            class="commit-button"
            title={updateHint}
            aria-label={`commit ${__COMMIT__} — ${updateHint}`}
            disabled={updating}
            onClick={(event) => {
              if (event.detail === 0 || touch) updateApp();
            }}
            onDblClick={updateApp}
          >
            commit {__COMMIT__}
          </button>
          {updateMessage && (
            <span class="version-status" role="status">
              {updateMessage}
            </span>
          )}
        </p>
        <p>Échiquiers : Chessground (Lichess, GPL-3.0-or-later), pièces cburnett.</p>
      </footer>
    </>
  );
}
