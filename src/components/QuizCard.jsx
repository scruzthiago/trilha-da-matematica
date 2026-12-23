import React, { useState } from 'react';
import { Lightbulb, RotateCcw, X } from 'lucide-react';
import MathText from './MathText';
import PenScratchpad from './PenScratchpad';
import { AnimatedCheckmark, CollapsibleContent } from './MotionPrimitives';

const LETTERS = ['A', 'B', 'C', 'D'];

/**
 * QuizCard: multiple-choice question with immediate green/red feedback,
 * guided professor hint (Socratic scaffolding without spoilers), KaTeX rendering,
 * step-by-step explanation, retry button, and integrated PenScratchpad.
 */
export default function QuizCard({
  question,
  indexLabel,
  showTopicName = false,
  selectedIndex,
  onAnswer,
  onRetry,
  sketchDataUrl,
  onSaveSketch,
  penOnlyMode,
  onTogglePenOnly,
  theme,
  onNotify,
}) {
  const [showHint, setShowHint] = useState(false);
  const isAnswered = selectedIndex !== undefined;
  const isCorrect = isAnswered && selectedIndex === question.correctIndex;

  return (
    <div className="q-card">
      <div className="q-header">
        <span className="q-tag">{indexLabel}</span>
        {showTopicName && (
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: 600 }}>
            {question.topicName}
          </span>
        )}
      </div>

      <MathText text={question.question} as="h4" className="q-title" />

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <PenScratchpad
          questionId={question.id}
          savedDataUrl={sketchDataUrl}
          onSave={onSaveSketch}
          penOnlyMode={penOnlyMode}
          onTogglePenOnly={onTogglePenOnly}
          theme={theme}
          onNotify={onNotify}
        />

        {question.hint && !isAnswered && (
          <div>
            <button
              type="button"
              className="hint-toggle-btn"
              onClick={() => setShowHint((v) => !v)}
              aria-expanded={showHint}
            >
              <Lightbulb size={15} />
              <span>
                {showHint
                  ? 'Ocultar dica do professor'
                  : 'Travou? Ver dica do professor (sem spoiler)'}
              </span>
            </button>

            <CollapsibleContent isOpen={showHint}>
              <div className="hint-box">
                <div
                  style={{
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--amber-text)',
                    marginBottom: '4px',
                  }}
                >
                  Pense comigo (passo inicial):
                </div>
                <MathText text={question.hint} as="div" />
              </div>
            </CollapsibleContent>
          </div>
        )}
      </div>

      <div className="opt-list">
        {question.options.map((opt, idx) => {
          let cls = 'opt-btn';
          let mark = null;
          if (isAnswered) {
            if (idx === question.correctIndex) {
              cls += ' correct';
              mark = (
                <AnimatedCheckmark
                  size={18}
                  strokeWidth={2.8}
                  style={{ color: 'var(--emerald-solid)' }}
                />
              );
            } else if (idx === selectedIndex) {
              cls += ' wrong';
              mark = (
                <X
                  size={18}
                  strokeWidth={3}
                  style={{ color: 'var(--rose-solid)', flexShrink: 0 }}
                />
              );
            } else {
              cls += ' dimmed';
            }
          }

          return (
            <button
              key={idx}
              type="button"
              className={cls}
              onClick={() => onAnswer(question.id, idx)}
              disabled={isAnswered}
            >
              <span className="opt-letter">{LETTERS[idx]}</span>
              <span style={{ flex: 1 }}>
                <MathText text={opt} />
              </span>
              {mark}
            </button>
          );
        })}
      </div>

      <CollapsibleContent isOpen={isAnswered}>
        <div className={`explanation-box ${isCorrect ? 'ok' : 'fail'}`}>
          <div className="explanation-head">
            <strong
              style={{
                color: isCorrect ? 'var(--emerald-text)' : 'var(--rose-text)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              {isCorrect ? (
                <AnimatedCheckmark size={16} strokeWidth={2.8} />
              ) : (
                <X size={16} strokeWidth={2.8} />
              )}
              {isCorrect
                ? 'Boa! Você pegou a lógica!'
                : 'Calma, vamos destravar esse raciocínio juntos:'}
            </strong>
            <span
              style={{
                fontSize: '12px',
                fontWeight: 600,
                padding: '3px 10px',
                borderRadius: '999px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border)',
              }}
            >
              Alternativa certa: {LETTERS[question.correctIndex]}
            </span>
          </div>

          <div style={{ lineHeight: 1.68 }}>
            <MathText text={question.explanation} as="div" />
          </div>

          <div style={{ marginTop: '12px', textAlign: 'right' }}>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => {
                setShowHint(false);
                onRetry(question.id);
              }}
            >
              <RotateCcw size={13} />
              <span>Tentar novamente</span>
            </button>
          </div>
        </div>
      </CollapsibleContent>
    </div>
  );
}
