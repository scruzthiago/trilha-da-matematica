import { bloco1 } from './bloco1.js';
import { bloco2, BRIDGE_STEPS } from './bloco2.js';
import { bloco3, BHASKARA_EXAMPLES } from './bloco3.js';
import { bloco4 } from './bloco4.js';
import { bloco5 } from './bloco5.js';
import { bloco6 } from './bloco6.js';
import { bloco7 } from './bloco7.js';
import { bloco8 } from './bloco8.js';
import { teologiaBlocks } from './teologia.js';

// Renomeia os rótulos de exibição dentro de cada matéria mantendo 100% dos IDs de aulas/questões intactos
const fisicaBloco1 = {
  ...bloco5,
  name: 'Física • Bloco 1',
  navTitle: 'Bloco 1 — Mecânica e Ideia do Cálculo',
  rangeLabel: 'Bloco 1 • Aulas 1–5 (10 Q)',
  filterLabel: 'Física • Bloco 1 — Mecânica e Cálculo (10)',
};

const matBloco5 = {
  ...bloco6,
  name: 'Bloco 5',
  navTitle: 'Bloco 5 — Contagem e Probabilidade',
  rangeLabel: 'Bloco 5 • Aulas 22–24 (6 Q)',
  filterLabel: 'Matemática • Bloco 5 — Contagem e Probabilidade (6)',
};

const matBloco6 = {
  ...bloco7,
  name: 'Bloco 6',
  navTitle: 'Bloco 6 — Pré-Cálculo (A Ponte Final)',
  rangeLabel: 'Bloco 6 • Aulas 25–29 (10 Q)',
  filterLabel: 'Matemática • Bloco 6 — Pré-Cálculo (10)',
};

const matBloco7 = {
  ...bloco8,
  name: 'Bloco 7',
  navTitle: 'Bloco 7 — Cálculo 1 na Prática',
  rangeLabel: 'Bloco 7 • Aulas 30–34 (10 Q)',
  filterLabel: 'Matemática • Bloco 7 — Cálculo 1 (10)',
};

export const SUBJECTS = [
  {
    id: 'matematica',
    name: 'Matemática',
    shortName: 'Matemática',
    icon: 'sigma',
    color: 'brand',
    tagline: 'Do Alicerce ao Cálculo 1',
    description:
      'Aritmética, frações, proporções, álgebra, funções, geometria, trigonometria, combinatória, pré-cálculo e Cálculo 1 pelos primeiros princípios.',
    blocks: [bloco1, bloco2, bloco3, bloco4, matBloco5, matBloco6, matBloco7],
  },
  {
    id: 'fisica',
    name: 'Física',
    shortName: 'Física',
    icon: 'atom',
    color: 'rose',
    tagline: 'Pelos Primeiros Princípios',
    description:
      'Vetores, Cinemática, Gráficos e a Ideia do Cálculo Integral, Leis de Newton, Trabalho e Conservação de Energia — sem decoreba.',
    blocks: [fisicaBloco1],
  },
  {
    id: 'teologia',
    name: 'Teologia',
    shortName: 'Teologia',
    icon: 'book',
    color: 'amber',
    tagline: 'Estudo Sistemático e Bíblico',
    description:
      'Caderno dedicado ao estudo estruturado de Teologia com leitura clara, sínteses conceituais, contexto histórico e questões de fixação.',
    blocks: teologiaBlocks,
  },
];

// Anexa subjectId e subjectName em cada bloco, aula e questão
export const BLOCKS = SUBJECTS.flatMap((subject) =>
  subject.blocks.map((block) => ({
    ...block,
    subjectId: subject.id,
    subjectName: subject.name,
  }))
);

export const ALL_LESSONS = BLOCKS.flatMap((block) =>
  block.lessons.map((lesson) => ({
    ...lesson,
    subjectId: block.subjectId,
    subjectName: block.subjectName,
    blockId: block.id,
    blockName: block.name,
    blockNavTitle: block.navTitle,
    blockColor: block.color,
  }))
);

export const ALL_QUESTIONS = BLOCKS.flatMap((block) =>
  block.questions.map((q) => ({
    ...q,
    subjectId: block.subjectId,
    subjectName: block.subjectName,
    blockId: block.id,
  }))
);

export const TOTAL_LESSONS = ALL_LESSONS.length;
export const TOTAL_QUESTIONS = ALL_QUESTIONS.length;

export function getSubjectById(subjectId) {
  return SUBJECTS.find((s) => s.id === subjectId) || SUBJECTS[0];
}

export function getBlocksBySubject(subjectId) {
  return BLOCKS.filter((b) => b.subjectId === subjectId);
}

export function getLessonsBySubject(subjectId) {
  return ALL_LESSONS.filter((l) => l.subjectId === subjectId);
}

export function getLessonById(lessonId) {
  return ALL_LESSONS.find((l) => l.id === lessonId) || null;
}

export function getLessonNeighbors(lessonId) {
  const current = getLessonById(lessonId);
  if (!current) return { prev: null, next: null };
  const subjectLessons = getLessonsBySubject(current.subjectId);
  const index = subjectLessons.findIndex((l) => l.id === lessonId);
  if (index === -1) return { prev: null, next: null };
  return {
    prev: index > 0 ? subjectLessons[index - 1] : null,
    next: index < subjectLessons.length - 1 ? subjectLessons[index + 1] : null,
  };
}

export function getQuestionsByTopic(topicId) {
  return ALL_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getHeaderMeta(viewId, activeSubjectId) {
  const subject = getSubjectById(activeSubjectId);
  if (viewId === 'inicio') {
    return {
      breadcrumb: `Hub de Estudos • ${subject.name}`,
      title: `Mapa de ${subject.name}`,
    };
  }
  if (viewId === 'simulado') {
    return {
      breadcrumb: 'Prática Completa • Multi-Matérias',
      title: `Simulado Geral (${TOTAL_QUESTIONS} Questões)`,
    };
  }
  const lesson = getLessonById(viewId);
  if (lesson) {
    return {
      breadcrumb: `${lesson.subjectName} • ${lesson.blockNavTitle}`,
      title: lesson.title,
    };
  }
  return { breadcrumb: 'Caderno de Estudos', title: 'Hub Interativo' };
}

export { BRIDGE_STEPS, BHASKARA_EXAMPLES };
