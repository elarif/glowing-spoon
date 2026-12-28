import { describe, expect, it } from 'vitest';
import { lessonFeedbackUrl } from '../src/lib/feedback';

describe('lien d’avis de leçon', () => {
  it('préremplit une issue GitHub avec la leçon, l’exercice et la version', () => {
    const url = new URL(
      lessonFeedbackUrl({
        lessonId: '1-2',
        lessonTitle: 'Le pion',
        chapterNumber: 1,
        chapterTitle: 'Le plateau et les pièces',
        exerciseId: '1-2-e1',
        commit: 'abc1234',
      }),
    );
    expect(url.origin + url.pathname).toBe('https://github.com/elarif/glowing-spoon/issues/new');
    expect(url.searchParams.get('title')).toBe('[Avis leçon 1-2] Le pion');
    const body = url.searchParams.get('body')!;
    expect(body).toContain('1-2 — Le pion');
    expect(body).toContain('1 — Le plateau et les pièces');
    expect(body).toContain('1-2-e1');
    expect(body).toContain('commit abc1234');
  });
});
