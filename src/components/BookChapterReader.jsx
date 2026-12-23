import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  Clock,
  FileText,
  Music,
  Quote,
  Sparkles,
} from 'lucide-react';
import { SPRING_TAB } from './MotionPrimitives';

const FONT_SIZES = [
  { label: 'P', px: 15.5 },
  { label: 'M', px: 17 },
  { label: 'G', px: 19 },
  { label: 'GG', px: 21 },
];

function readSavedPref(key, fallback) {
  try {
    const val = window.localStorage.getItem(key);
    return val !== null ? val : fallback;
  } catch {
    return fallback;
  }
}

function SpecialSection({ block }) {
  if (block.kind === 'references') {
    return (
      <details className="exp-card chapter-special-details">
        <summary>
          <span>{block.title}</span>
          <span className="q-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
            <span>Bibliografia ({block.items.length})</span>
            <ChevronDown size={14} />
          </span>
        </summary>
        <div className="exp-body" style={{ fontSize: '13.5px', lineHeight: 1.65 }}>
          {block.items.map((item, idx) => (
            <p key={idx} style={{ margin: 0 }}>
              {item}
            </p>
          ))}
        </div>
      </details>
    );
  }

  if (block.kind === 'memory') {
    return (
      <div className="chapter-special memory">
        <div className="chapter-special-head">
          <Quote size={15} />
          <span>{block.title}</span>
        </div>
        <div className="stack-sm" style={{ gap: '8px' }}>
          {block.items.map((item, idx) => (
            <p key={idx}>{item}</p>
          ))}
        </div>
      </div>
    );
  }

  if (block.kind === 'hymn') {
    return (
      <div className="chapter-special hymn">
        <div className="chapter-special-head">
          <Music size={15} />
          <span>{block.title}</span>
        </div>
        <div className="stack-sm" style={{ gap: '8px' }}>
          {block.items.map((item, idx) => (
            <p key={idx}>{item}</p>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`chapter-special ${block.kind || ''}`}>
      <div className="chapter-special-head">
        <FileText size={15} />
        <span>{block.title}</span>
      </div>
      <div className="stack-sm" style={{ gap: '10px' }}>
        {block.items.map((item, idx) => (
          <p key={idx}>{item}</p>
        ))}
      </div>
    </div>
  );
}

/**
 * BookChapterReader: calm long-form chapter reader loaded from livro_limpo.md
 * with persisted Serif/Sans font choice, comfortable measure (66ch), and font-size controls.
 */
export default function BookChapterReader({ chapter, onGoToSummary }) {
  const [fontIdx, setFontIdx] = useState(() => {
    const saved = Number(readSavedPref('reader_font_idx', '1'));
    return Number.isInteger(saved) && saved >= 0 && saved < FONT_SIZES.length ? saved : 1;
  });

  const [fontFamily, setFontFamily] = useState(() =>
    readSavedPref('reader_font_family', 'serif') === 'sans' ? 'sans' : 'serif'
  );

  useEffect(() => {
    try {
      window.localStorage.setItem('reader_font_idx', String(fontIdx));
      window.localStorage.setItem('reader_font_family', fontFamily);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [fontIdx, fontFamily]);

  if (!chapter || !chapter.available) {
    return (
      <div className="card stack-sm">
        <h3 className="lesson-card-title">Texto integral indisponível neste ambiente</h3>
        <p className="lesson-card-body">
          O arquivo <code>Teologia_Sistematica_Wayne_Grudem_ia/livro_limpo.md</code> não foi
          encontrado durante o build. Verifique se a pasta do livro está presente no diretório do
          projeto.
        </p>
        {onGoToSummary && (
          <div>
            <button type="button" className="btn btn-primary" onClick={onGoToSummary}>
              <Sparkles size={15} />
              <span>Ir para o Resumo Explicativo</span>
            </button>
          </div>
        )}
      </div>
    );
  }

  const currentFont = FONT_SIZES[fontIdx];

  return (
    <div className="chapter-reader">
      <div className="chapter-reader-bar">
        <div className="chapter-reader-meta">
          <span className="chapter-meta-chip">
            <BookOpen size={13} />
            <span>{chapter.sourceLabel}</span>
          </span>
          <span className="chapter-meta-chip subtle">
            <Clock size={13} />
            <span>
              ~{chapter.readingMinutes} min · {chapter.wordCount.toLocaleString('pt-BR')} palavras
            </span>
          </span>
        </div>

        <div className="chapter-controls-group">
          <div className="chapter-font-controls" role="group" aria-label="Tipo de fonte">
            {[
              { id: 'serif', label: 'Serifa', title: 'Fonte com serifa (estilo livro)' },
              { id: 'sans', label: 'Sans', title: 'Fonte sem serifa' },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`chapter-font-btn ${fontFamily === opt.id ? 'active' : ''}`}
                onClick={() => setFontFamily(opt.id)}
                aria-pressed={fontFamily === opt.id}
                title={opt.title}
              >
                {fontFamily === opt.id && (
                  <motion.span
                    layoutId="reader-font-pill"
                    className="sliding-pill subtle"
                    transition={SPRING_TAB}
                    aria-hidden="true"
                  />
                )}
                <span className="pill-label">{opt.label}</span>
              </button>
            ))}
          </div>

          <div className="chapter-font-controls" role="group" aria-label="Tamanho da fonte">
            <button
              type="button"
              className="chapter-font-btn"
              onClick={() => setFontIdx((i) => Math.max(0, i - 1))}
              disabled={fontIdx === 0}
              title="Diminuir letra"
            >
              A-
            </button>
            <span className="chapter-font-label">{currentFont.label}</span>
            <button
              type="button"
              className="chapter-font-btn"
              onClick={() => setFontIdx((i) => Math.min(FONT_SIZES.length - 1, i + 1))}
              disabled={fontIdx === FONT_SIZES.length - 1}
              title="Aumentar letra"
            >
              A+
            </button>
          </div>
        </div>
      </div>

      <div
        className={`chapter-prose font-${fontFamily}`}
        style={{ fontSize: `${currentFont.px}px` }}
      >
        {chapter.blocks.map((block, idx) => {
          if (block.type === 'kicker') {
            return (
              <div key={idx} className="chapter-kicker">
                {block.text}
              </div>
            );
          }

          if (block.type === 'heading') {
            if (block.level <= 2) {
              return (
                <h3 key={idx} className="chapter-h2">
                  {block.text}
                </h3>
              );
            }
            if (block.level === 3) {
              return (
                <h4 key={idx} className="chapter-h3">
                  {block.text}
                </h4>
              );
            }
            return (
              <h5 key={idx} className="chapter-h4">
                {block.text}
              </h5>
            );
          }

          if (block.type === 'special') {
            return <SpecialSection key={idx} block={block} />;
          }

          return (
            <p key={idx} className="chapter-p">
              {block.text}
            </p>
          );
        })}
      </div>

      {onGoToSummary && (
        <div className="chapter-cta-row">
          <div>
            <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-main)' }}>
              Concluiu a leitura do capítulo?
            </div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
              Avance para o resumo explicativo para revisar os pontos essenciais.
            </div>
          </div>
          <button type="button" className="btn btn-primary" onClick={onGoToSummary}>
            <Sparkles size={14} />
            <span>Ir para o Resumo</span>
            <ArrowRight size={14} />
          </button>
        </div>
      )}
    </div>
  );
}
