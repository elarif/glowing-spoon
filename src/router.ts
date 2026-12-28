export type Route =
  | { name: 'home' }
  | { name: 'chapter'; chapterId: string }
  | { name: 'lesson'; lessonId: string }
  | { name: 'profiles' }
  | { name: 'defis' }
  | { name: 'help' }
  | { name: 'reviews' };

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, '').replace(/\/+$/, '');
  const parts = clean.split('/');
  if (parts[0] === 'chapitre' && parts[1]) return { name: 'chapter', chapterId: parts[1] };
  if (parts[0] === 'lecon' && parts[1]) return { name: 'lesson', lessonId: parts[1] };
  if (parts[0] === 'profils') return { name: 'profiles' };
  if (parts[0] === 'defis') return { name: 'defis' };
  if (parts[0] === 'aide') return { name: 'help' };
  if (parts[0] === 'revisions') return { name: 'reviews' };
  return { name: 'home' };
}

export function navigate(to: string): void {
  window.location.hash = to;
}
