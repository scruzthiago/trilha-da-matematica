import { teologiaSistematicaBlocks } from './teologiaSistematica.js';

/**
 * Área Mãe: Teologia
 * Organizada em submatérias para comportar tanto Teologia Sistemática (57 capítulos)
 * quanto futuras disciplinas (ex.: Teologia Bíblica, Hermenêutica, História da Igreja, Apologética).
 */
export const teologiaSubSubjects = [
  {
    id: 'teologia_sistematica',
    name: 'Teologia Sistemática',
    shortName: 'Sistemática',
    author: 'Wayne Grudem',
    color: 'amber',
    tagline: 'Introdução à Doutrina Bíblica',
    description:
      'Estudo estruturado dos capítulos da Teologia Sistemática de Wayne Grudem: texto integral do livro, resumo explicativo didático e 3 perguntas complexas por capítulo.',
    blocks: teologiaSistematicaBlocks,
  },
];

// Mantido para compatibilidade caso algum módulo importe diretamente
export const teologiaBlocks = teologiaSubSubjects.flatMap((sub) => sub.blocks);
