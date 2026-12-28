export interface LessonFeedbackContext {
  lessonId: string;
  lessonTitle: string;
  chapterNumber: number;
  chapterTitle: string;
  exerciseId?: string;
  commit: string;
}

const REPO_ISSUES = 'https://github.com/elarif/glowing-spoon/issues/new';

export function lessonFeedbackUrl({
  lessonId,
  lessonTitle,
  chapterNumber,
  chapterTitle,
  exerciseId,
  commit,
}: LessonFeedbackContext): string {
  const body = [
    'Bonjour,',
    '',
    'Je souhaite donner mon avis sur cette leçon de Petit Roi.',
    '',
    `- Leçon : ${lessonId} — ${lessonTitle}`,
    `- Chapitre : ${chapterNumber} — ${chapterTitle}`,
    ...(exerciseId ? [`- Exercice : ${exerciseId}`] : []),
    `- Version : commit ${commit}`,
    '',
    '## Mon retour',
    '',
    '## Ce qui pourrait être amélioré',
    '',
  ].join('\n');
  const params = new URLSearchParams({
    title: `[Avis leçon ${lessonId}] ${lessonTitle}`,
    body,
  });
  return `${REPO_ISSUES}?${params.toString()}`;
}
