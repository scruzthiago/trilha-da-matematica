import fs from 'node:fs';
import path from 'node:path';

const VIRTUAL_MODULE_ID = 'virtual:teologia-sistematica-chapters';
const RESOLVED_VIRTUAL_ID = '\0' + VIRTUAL_MODULE_ID;

/**
 * Mapa de capítulos da obra Teologia Sistemática (Wayne Grudem) em livro_limpo.md.
 * Para acrescentar novos capítulos no futuro (Cap. 4 até Cap. 57), basta adicionar
 * a entrada correspondente aqui com as linhas exatas de início e fim do livro_limpo.md.
 */
const CHAPTER_RANGES = {
  teo_sis_cap1: {
    startLine: 312,
    endLine: 587,
    sourceLabel: 'Teologia Sistemática (Wayne Grudem) — Cap. 1 (p. 26–59)',
  },
  teo_sis_cap2: {
    startLine: 589,
    endLine: 694,
    sourceLabel: 'Teologia Sistemática (Wayne Grudem) — Cap. 2 (p. 59–68)',
  },
  teo_sis_cap3: {
    startLine: 696,
    endLine: 870,
    sourceLabel: 'Teologia Sistemática (Wayne Grudem) — Cap. 3 (p. 68–92)',
  },
};

const PAGE_MARKER_RE = /^===\s*PAGINA\s+\d+\s*===$/i;

function endsSentence(line) {
  return /[.!?:;"”’)\]]$/.test(line.trim());
}

function isHeadingLine(line) {
  const t = line.trim();
  if (!t) return false;
  if (/^#{1,6}\s+/.test(t)) return true;
  if (
    /^(EXPLICAÇÃO E BASE BÍBLICA|PERGUNTAS PARA APLICA[ÇC][ÃA]O PESSOAL\.?|TERMOS ESPECIAIS|PASSAGEM B[ÍI]BLICA PARA MEMORIZAR|PASSAGEM PARA SALVAR|HINO|ANTHEM|(?:\d+\.\s*)?REFER[ÊE]NCIAS)$/i.test(
      t
    )
  ) {
    return true;
  }
  if (/^"A"\)\.|^"B"\./.test(t)) return true;
  return false;
}

function normalizeSectionKind(headingText) {
  const upper = headingText.trim().toUpperCase();
  if (upper.includes('PERGUNTAS PARA APLICA')) return 'application';
  if (upper.includes('TERMOS ESPECIAIS')) return 'terms';
  if (upper.includes('REFERÊNCIAS') || upper.includes('REFERENCIAS')) return 'references';
  if (upper.includes('MEMORIZAR') || upper.includes('PASSAGEM PARA SALVAR')) return 'memory';
  if (upper === 'HINO' || upper === 'ANTHEM') return 'hymn';
  return null;
}

/**
 * Divide blocos muito longos vindos de extração de PDF em parágrafos confortáveis
 * respeitando abreviações comuns (a.C., d.C., cf., p., cap., v., et al., etc.).
 */
function splitLongParagraph(text, targetChars = 540) {
  if (text.length <= targetChars + 180) return [text];

  const abbrevRe =
    /(?:\b(?:a\.C|d\.C|cf|Cf|p|pp|cap|v|vv|vol|ed|trad|et al|Sr|Sra|Dr|Dra|Prof|n|art|par|etc|ex|Ex|Gn|Dt|Js|Sl|Is|Jr|Ez|Mt|Mc|Lc|Jo|At|Rm|Gl|Ef|Fp|Cl|Hb|Tg|Ap|Nm|Lv|Jz|Rt|Sm|Rs|Cr|Ed|Ne|Et|Pv|Ec|Ct|Lm|Dn|Os|Jl|Am|Ob|Jn|Mq|Na|Hc|Sf|Ag|Zc|Ml|Co|Ts|Tm|Tt|Fm|Pe|Jd|Mac|Macc|Wis|Bar|Str|Estr|Rev|Trad|Ed|J|H|D|B|A|C|E|F|G|I|K|L|M|N|O|P|Q|R|S|T|U|V|W|X|Y|Z))\.$/;

  const chunks = [];
  let start = 0;

  while (start < text.length) {
    if (text.length - start <= targetChars + 180) {
      chunks.push(text.slice(start).trim());
      break;
    }

    let splitAt = -1;
    const minPos = start + Math.floor(targetChars * 0.65);
    const maxPos = Math.min(text.length - 1, start + targetChars + 220);

    for (let i = minPos; i < maxPos; i++) {
      const ch = text[i];
      if ((ch === '.' || ch === '?' || ch === '!') && text[i + 1] === ' ') {
        const nextChar = text[i + 2] || '';
        const before = text.slice(Math.max(start, i - 14), i + 1);
        if (/[A-ZÁÉÍÓÚÂÊÔÃÕÇ"“(\[]/.test(nextChar) && !abbrevRe.test(before)) {
          splitAt = i + 1;
          if (i - start >= targetChars * 0.85) break;
        }
      }
    }

    if (splitAt === -1) {
      chunks.push(text.slice(start).trim());
      break;
    }

    chunks.push(text.slice(start, splitAt).trim());
    start = splitAt + 1;
  }

  return chunks.filter(Boolean);
}

/**
 * Quebra subtítulos que o OCR/PDF grudou dentro de um mesmo parágrafo.
 */
function splitEmbeddedHeadings(line) {
  let working = line.trim();

  // Separa "EXPLICAÇÃO E BASE BÍBLICA A. Definição..."
  working = working.replace(
    /^(EXPLICAÇÃO E BASE BÍBLICA)\s+([A-F]\.\s+.+)$/,
    '$1\n### $2'
  );

  // Separa cabeçalhos de seção sem pontuação final que o PDF colou ao parágrafo seguinte
  working = working.replace(
    /(^|\s+)(B\.\s+Pressupostos iniciais deste livro)(?=\s+)/g,
    '\n### $2\n'
  );
  working = working.replace(
    /(^|\s+)(D\.\s+Uma nota sobre duas objeções ao estudo da teologia sistemática)(?=\s+)/g,
    '\n### $2\n'
  );

  // Separa cabeçalhos internos com pontuação final (? ou .) sem engolir o restante da linha
  working = working.replace(
    /(^|\s+)([B-F]\.\s+(?:Por que|Como os cristãos|O cânon|O foco|A Palavra)[^.?]*[.?])/g,
    '\n### $2\n'
  );

  // Separa "Referências Estas bibliografias..." quando colado aos termos especiais
  working = working.replace(
    /\s+(Referências)\s+(Estas bibliografias)/,
    '\n#### $1\n$2'
  );

  // Separa subitens numerados claros dentro do corpo (início ou meio de linha), parando em "." ou "?"
  working = working.replace(
    /(^|\s+)(\d+\.\s+(?:Relação com|Aplicação à|A teologia sistemática|Quais são as doutrinas|A razão básica|Os benefícios|"Os resultados|"A seleção|Devemos estudar|Decretos de Deus|Palavras de Deus)[^.?]*[.?]"?)/g,
    '\n#### $2\n'
  );

  return working.split('\n').map((s) => s.trim()).filter(Boolean);
}

function parseChapterLines(rawLines, meta) {
  // 1. Remove page markers and merge lines broken purely across a page boundary
  const mergedLines = [];
  let sawPageBreak = false;

  for (const raw of rawLines) {
    const trimmed = raw.trim();
    if (!trimmed) continue;
    if (PAGE_MARKER_RE.test(trimmed)) {
      sawPageBreak = true;
      continue;
    }

    if (
      sawPageBreak &&
      mergedLines.length > 0 &&
      !isHeadingLine(trimmed) &&
      !isHeadingLine(mergedLines[mergedLines.length - 1]) &&
      !endsSentence(mergedLines[mergedLines.length - 1])
    ) {
      mergedLines[mergedLines.length - 1] = `${mergedLines[mergedLines.length - 1]} ${trimmed}`;
    } else {
      mergedLines.push(trimmed);
    }
    sawPageBreak = false;
  }

  // 2. Expand embedded headings
  const expanded = [];
  for (const line of mergedLines) {
    if (/^#{1,6}\s+/.test(line)) {
      expanded.push(line);
    } else {
      expanded.push(...splitEmbeddedHeadings(line));
    }
  }

  // 3. Build structured blocks (body vs end-of-chapter specials)
  const blocks = [];
  let currentSpecial = null;

  for (const line of expanded) {
    const mdHeading = line.match(/^(#{1,6})\s+(.+)$/);
    if (mdHeading) {
      let level = mdHeading[1].length;
      const text = mdHeading[2].trim();
      const specialKind = normalizeSectionKind(text);
      if (specialKind) {
        currentSpecial = { kind: specialKind, title: formatSpecialTitle(specialKind), items: [] };
        blocks.push({ type: 'special', ...currentSpecial });
      } else if (text.length > 150) {
        // Proteção contra linhas longas coladas virarem título inteiro em negrito
        currentSpecial = null;
        for (const p of splitLongParagraph(text)) {
          blocks.push({ type: 'paragraph', text: p });
        }
      } else {
        // Ignora cabeçalhos de parte redundantes no topo se vierem antes do título do capítulo
        if (blocks.length === 0 && /^Parte$/i.test(text)) continue;
        // Normaliza seções principais com letra (A., B., C. ...) para nível 3 uniforme
        if (/^[A-F]\.\s+/.test(text)) level = 3;
        currentSpecial = null;
        blocks.push({ type: 'heading', level, text });
      }
      continue;
    }

    const plainSpecial = normalizeSectionKind(line);
    if (plainSpecial && line.length < 60) {
      currentSpecial = { kind: plainSpecial, title: formatSpecialTitle(plainSpecial), items: [] };
      blocks.push({ type: 'special', ...currentSpecial });
      continue;
    }

    if (/^EXPLICAÇÃO E BASE BÍBLICA$/i.test(line)) {
      currentSpecial = null;
      blocks.push({ type: 'kicker', text: 'Explicação e Base Bíblica' });
      continue;
    }

    if (/^"A"\)\.|^"B"\./.test(line)) {
      currentSpecial = null;
      const cleaned = line
        .replace(/^"A"\)\./, 'A. ')
        .replace(/^"B"\./, 'B. ')
        .replace(/",\s*/g, ' ')
        .replace(/"/g, '')
        .replace(/\s{2,}/g, ' ');
      blocks.push({ type: 'heading', level: 3, text: cleaned.trim() });
      continue;
    }

    if (currentSpecial) {
      if (currentSpecial.kind === 'application') {
        const parts = line
          .replace(/\s+(?=\d+\.\s+[A-ZÁÉÍÓÚÂÊÔÃÕÇ])/g, '\n')
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean);
        currentSpecial.items.push(...parts);
      } else {
        currentSpecial.items.push(line);
      }
      continue;
    }

    const paragraphs = splitLongParagraph(line);
    for (const p of paragraphs) {
      blocks.push({ type: 'paragraph', text: p });
    }
  }

  // Compute approximate word count & reading time
  const totalWords = mergedLines
    .join(' ')
    .replace(/[#*_`]/g, ' ')
    .split(/\s+/)
    .filter(Boolean).length;

  return {
    available: true,
    sourceLabel: meta.sourceLabel,
    wordCount: totalWords,
    readingMinutes: Math.max(1, Math.round(totalWords / 200)),
    blocks,
  };
}

function formatSpecialTitle(kind) {
  switch (kind) {
    case 'application':
      return 'Perguntas para Aplicação Pessoal (do Livro)';
    case 'terms':
      return 'Termos Especiais';
    case 'references':
      return 'Referências e Bibliografia do Capítulo';
    case 'memory':
      return 'Passagem Bíblica para Memorizar';
    case 'hymn':
      return 'Hino do Capítulo';
    default:
      return 'Seção Complementar';
  }
}

export function teologiaBookPlugin() {
  const bookRelativePath = path.join('Teologia_Sistematica_Wayne_Grudem_ia', 'livro_limpo.md');

  return {
    name: 'teologia-book-loader',
    resolveId(id) {
      if (id === VIRTUAL_MODULE_ID) {
        return RESOLVED_VIRTUAL_ID;
      }
      return null;
    },
    load(id) {
      if (id !== RESOLVED_VIRTUAL_ID) return null;

      const fullPath = path.resolve(process.cwd(), bookRelativePath);
      const chapters = {};

      if (!fs.existsSync(fullPath)) {
        for (const [key, meta] of Object.entries(CHAPTER_RANGES)) {
          chapters[key] = {
            available: false,
            sourceLabel: meta.sourceLabel,
            wordCount: 0,
            readingMinutes: 0,
            blocks: [],
          };
        }
        return `export const TEOLOGIA_SISTEMATICA_CHAPTERS = ${JSON.stringify(chapters)};`;
      }

      // Garante recarga automática no Vite dev se o arquivo mudar
      this.addWatchFile(fullPath);

      const content = fs.readFileSync(fullPath, 'utf-8');
      const allLines = content.split(/\r?\n/);

      for (const [key, meta] of Object.entries(CHAPTER_RANGES)) {
        const slice = allLines.slice(meta.startLine - 1, meta.endLine);
        chapters[key] = parseChapterLines(slice, meta);
      }

      return `export const TEOLOGIA_SISTEMATICA_CHAPTERS = ${JSON.stringify(chapters)};`;
    },
  };
}
