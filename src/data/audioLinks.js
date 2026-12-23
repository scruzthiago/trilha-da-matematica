/**
 * Links externos de áudios (ex.: Resumos em Áudio gerados no NotebookLM).
 *
 * Como adicionar/trocar um áudio:
 * 1. Suba o arquivo (.mp3, .m4a ou .ogg) em um host com link direto:
 *    GitHub Releases, Cloudflare R2, Supabase Storage, Vercel Blob ou Dropbox.
 * 2. Cole a URL direta no campo `url` da aula/capítulo (ou disciplina) abaixo.
 *    Enquanto `url` estiver vazio (''), o player fica oculto para manter o visual limpo.
 */
export const SCOPE_AUDIO_LINKS = {};

export const AUDIO_LINKS = {
  teo_sis_cap1: {
    url: '',
    title: 'Resumo em Áudio — Cap. 1 (NotebookLM)',
    subtitle: 'Introdução à Teologia Sistemática',
  },
  teo_sis_cap2: {
    url: 'https://github.com/scruzthiago/trilha-da-matematica/releases/download/grudem/Como_organizar_a_Biblia_com_Teologia_Sistematica.mp3',
    title: 'Como organizar a Bíblia com Teologia Sistemática',
    subtitle: 'Resumo em Áudio (NotebookLM) · Capítulo 2',
    storageKey: 'teo_sis_cap2',
  },
  teo_sis_cap3: {
    url: '',
    title: 'Resumo em Áudio — Cap. 3 (NotebookLM)',
    subtitle: 'O Cânon das Escrituras',
  },
};

/**
 * Normaliza links comuns de compartilhamento (Dropbox / Google Drive) para URL direta de streaming.
 */
export function normalizeAudioUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  // Dropbox: converte ?dl=0 ou &dl=0 em raw=1
  if (/dropbox\.com/i.test(trimmed)) {
    if (/[?&]dl=0\b/.test(trimmed)) {
      return trimmed.replace(/([?&])dl=0\b/, '$1raw=1');
    }
    if (!/[?&]raw=1\b/.test(trimmed)) {
      return trimmed + (trimmed.includes('?') ? '&raw=1' : '?raw=1');
    }
    return trimmed;
  }

  // Google Drive: /file/d/<ID>/view -> link direto de mídia
  const driveMatch = trimmed.match(/drive\.google\.com\/file\/d\/([^/?#]+)/i);
  if (driveMatch && driveMatch[1]) {
    return `https://drive.google.com/uc?export=download&id=${driveMatch[1]}`;
  }

  return trimmed;
}

export function inferAudioMimeType(url) {
  const clean = (url || '').split(/[?#]/)[0].toLowerCase();
  if (clean.endsWith('.mp3')) return 'audio/mpeg';
  if (clean.endsWith('.m4a') || clean.endsWith('.mp4')) return 'audio/mp4';
  if (clean.endsWith('.ogg') || clean.endsWith('.oga')) return 'audio/ogg';
  if (clean.endsWith('.wav')) return 'audio/wav';
  if (clean.endsWith('.webm')) return 'audio/webm';
  return undefined;
}

function buildAudioDescriptor(entry) {
  if (!entry) return null;
  const rawUrl = typeof entry === 'string' ? entry : entry.url || entry.src || '';
  const url = normalizeAudioUrl(rawUrl);
  if (!url) return null;

  return {
    url,
    rawUrl: rawUrl.trim(),
    mimeType: (typeof entry === 'object' && entry.mimeType) || inferAudioMimeType(url),
    title: (typeof entry === 'object' && entry.title) || 'Resumo em Áudio (NotebookLM)',
    subtitle: (typeof entry === 'object' && entry.subtitle) || '',
    storageKey: (typeof entry === 'object' && entry.storageKey) || '',
  };
}

export function getAudioForLesson(lesson) {
  if (!lesson) return null;
  return buildAudioDescriptor(lesson.audio || AUDIO_LINKS[lesson.id]);
}

export function getAudioForScope(scopeId) {
  if (!scopeId) return null;
  return buildAudioDescriptor(SCOPE_AUDIO_LINKS[scopeId]);
}
