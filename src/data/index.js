import { bloco1 } from './bloco1.js';
import { bloco2, BRIDGE_STEPS } from './bloco2.js';
import { bloco3, BHASKARA_EXAMPLES } from './bloco3.js';
import { bloco4 } from './bloco4.js';
import { bloco5 } from './bloco5.js';
import { bloco6 } from './bloco6.js';
import { bloco7 } from './bloco7.js';
import { bloco8 } from './bloco8.js';

export const BLOCKS = [bloco1, bloco2, bloco3, bloco4, bloco5, bloco6, bloco7, bloco8];

export const ALL_LESSONS = BLOCKS.flatMap((block) =>
  block.lessons.map((lesson) => ({
    ...lesson,
    blockId: block.id,
    blockName: block.name,
    blockNavTitle: block.navTitle,
    blockColor: block.color,
  }))
);

export const ALL_QUESTIONS = BLOCKS.flatMap((block) => block.questions);

export const TOTAL_LESSONS = ALL_LESSONS.length;
export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;

export function getLessonById(lessonId) {
  return ALL_LESSONS.find((l) => l.id === lessonId) || null;
}

export function getLessonNeighbors(lessonId) {
  const index = ALL_LESSONS.findIndex((l) => l.id === lessonId);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? ALL_LESSONS[index - 1] : null,
    next: index < ALL_LESSONS.length - 1 ? ALL_LESSONS[index + 1] : null,
  };
}

export function getQuestionsByTopic(topicId) {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getHeaderMeta(viewId) {
  if (viewId === 'inicio') return { breadcrumb: 'Visão Geral', title: 'Mapa de Diagnóstico' };
  if (viewId === 'simulado') {
    return {
      breadcrumb: 'Prática Completa',
      title: `Simulado Geral (${TOTAL_QUESTIONS} Questões)`,
    };
  }
  const lesson = getLessonById(viewId);
  if (lesson) {
    return {
      breadcrumb: lesson.blockNavTitle,
      title: lesson.title,
    };
  }
  return { breadcrumb: 'Caderno', title: 'Matemática e Física' };
}

export { BRIDGE_STEPS, BHASKARA_EXAMPLES };
