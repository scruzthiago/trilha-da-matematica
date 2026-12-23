import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Sparkles,
} from 'lucide-react';
import MathText from './MathText';
import QuizCard from './QuizCard';
import BookChapterReader from './BookChapterReader';
import AudioOverviewPlayer from './AudioOverviewPlayer';
import {
  AnimatedCheckmark,
  CollapsibleContent,
  ContentFade,
  SPRING_TAB,
} from './MotionPrimitives';
import QuadraticSim from './simulators/QuadraticSim';
import UnitCircleSim from './simulators/UnitCircleSim';
import DerivativeSim from './simulators/DerivativeSim';
import { getLessonNeighbors, getQuestionsByTopic, TOTAL_QUESTIONS } from '../data';
import { getAudioForLesson } from '../data/audioLinks';

function IntuitionCheckCard({ section }) {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="intuition-card stack-sm">
      <div className="intuition-head">
        <BrainCircuit size={16} style={{ flexShrink: 0 }} />
        <span>{section.kicker || 'Teste de Intuição — Pense antes dos exercícios'}</span>
      </div>

      <h3 className="lesson-card-title" style={{ fontSize: '16px' }}>
        <MathText text={section.question} />
      </h3>

      {section.nudge && (
        <MathText
          text={section.nudge}
          as="p"
          style={{ fontSize: '14px', color: 'var(--text-muted)' }}
        />
      )}

      <div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setRevealed((v) => !v)}
          aria-expanded={revealed}
        >
          <span>{revealed ? 'Ocultar resposta' : 'Conferir raciocínio'}</span>
        </button>
      </div>

      <CollapsibleContent isOpen={revealed}>
        <div className="intuition-answer">
          <MathText text={section.answer} as="div" />
        </div>
      </CollapsibleContent>
    </div>
  );
}

function getTitleColorClass(color) {
  if (color === 'rose') return 'text-rose';
  if (color === 'emerald') return 'text-emerald';
  return '';
}

function VelocityAreaSvg() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}>
      <svg
        width="320"
        height="170"
        viewBox="0 0 320 170"
        aria-label="Gráfico Velocidade versus Tempo fatiado em retângulos"
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        {/* Eixos */}
        <line x1="42" y1="138" x2="295" y2="138" stroke="var(--sim-axis)" strokeWidth="2" />
        <line x1="42" y1="18" x2="42" y2="138" stroke="var(--sim-axis)" strokeWidth="2" />
        {/* Fatias de retângulos (Ideia de Newton) */}
        <rect x="52" y="106" width="34" height="32" fill="rgba(99,102,241,0.18)" stroke="var(--sim-curve)" strokeWidth="1.4" />
        <rect x="86" y="85" width="34" height="53" fill="rgba(99,102,241,0.22)" stroke="var(--sim-curve)" strokeWidth="1.4" />
        <rect x="120" y="62" width="34" height="76" fill="rgba(99,102,241,0.26)" stroke="var(--sim-curve)" strokeWidth="1.4" />
        <rect x="154" y="45" width="34" height="93" fill="rgba(99,102,241,0.3)" stroke="var(--sim-curve)" strokeWidth="1.4" />
        <rect x="188" y="38" width="34" height="100" fill="rgba(99,102,241,0.34)" stroke="var(--sim-curve)" strokeWidth="1.4" />
        <rect x="222" y="48" width="34" height="90" fill="rgba(99,102,241,0.28)" stroke="var(--sim-curve)" strokeWidth="1.4" />
        {/* Curva da velocidade */}
        <path
          d="M 52 112 Q 135 45 198 37 T 272 58"
          fill="none"
          stroke="var(--sim-vertex)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <text x="14" y="28" fill="var(--text-main)" fontSize="11.5" fontWeight="800">
          v (m/s)
        </text>
        <text x="275" y="154" fill="var(--text-main)" fontSize="11.5" fontWeight="800">
          t (s)
        </text>
        <text x="90" y="156" fill="var(--accent)" fontSize="11.5" fontWeight="800">
          Soma das áreas = Distância total!
        </text>
      </svg>
    </div>
  );
}

function getBorderColorClass(color) {
  if (color === 'brand') return 'border-brand';
  if (color === 'emerald') return 'border-emerald';
  if (color === 'amber') return 'border-amber';
  if (color === 'rose') return 'border-rose';
  if (color === 'accent') return 'border-accent';
  return '';
}

function PythagorasSvg() {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}>
      <svg
        width="260"
        height="150"
        viewBox="0 0 260 150"
        aria-label="Triângulo retângulo 3-4-5"
        style={{ maxWidth: '100%', height: 'auto' }}
      >
        <polygon
          points="45,120 190,120 45,28"
          fill="rgba(79,70,229,0.14)"
          stroke="var(--sim-curve)"
          strokeWidth="2.5"
        />
        <rect
          x="45"
          y="105"
          width="15"
          height="15"
          fill="none"
          stroke="var(--sim-curve)"
          strokeWidth="2"
        />
        <text x="8" y="78" fill="var(--text-main)" fontSize="13" fontWeight="700">
          b = 3
        </text>
        <text x="102" y="139" fill="var(--text-main)" fontSize="13" fontWeight="700">
          c = 4
        </text>
        <text x="122" y="64" fill="var(--accent)" fontSize="14" fontWeight="800">
          a = 5 (hipotenusa)
        </text>
      </svg>
    </div>
  );
}

function SectionRenderer({ section, bridgeDone, onToggleBridgeStep }) {
  switch (section.type) {
    case 'paragraph':
      return <MathText text={section.text} as="p" className="lesson-card-body" />;

    case 'card':
      return (
        <div className="card stack-sm">
          {(section.title || section.badge || section.kicker) && (
            <div>
              {section.kicker && (
                <div
                  className={getTitleColorClass(section.titleColor || 'brand')}
                  style={{ fontSize: '13px', fontWeight: 800, marginBottom: '2px' }}
                >
                  <MathText text={section.kicker} />
                </div>
              )}
              {(section.title || section.badge) && (
                <div className="lesson-header-row">
                  {section.title && (
                    <h3 className={`lesson-card-title ${getTitleColorClass(section.titleColor)}`}>
                      <MathText text={section.title} />
                    </h3>
                  )}
                  {section.badge && (
                    <span className="q-tag">
                      <MathText text={section.badge} />
                    </span>
                  )}
                </div>
              )}
            </div>
          )}

          {section.formula && (
            <div className="lesson-formula-hero">
              <MathText text={section.formula} />
            </div>
          )}

          {section.text && (
            <MathText text={section.text} as="p" className="lesson-card-body" />
          )}

          {section.formulaDisplay && (
            <div className="card-subtle" style={{ textAlign: 'center', fontWeight: 700 }}>
              <MathText text={section.formulaDisplay} />
            </div>
          )}

          {section.lines && (
            <div className="stack-sm" style={{ gap: '6px', fontSize: '14.5px' }}>
              {section.lines.map((line, i) => (
                <div key={i}>
                  <MathText text={line} />
                </div>
              ))}
            </div>
          )}

          {section.steps && (
            <div className="stack-sm" style={{ gap: '8px' }}>
              {section.steps.map((step, i) => {
                const isObj = typeof step === 'object' && step !== null;
                const text = isObj ? step.text : step;
                const variant = isObj ? step.variant : '';
                return (
                  <div key={i} className={`card-subtle ${variant || ''}`}>
                    <MathText text={text} />
                  </div>
                );
              })}
            </div>
          )}

          {section.note && (
            <div className="card-subtle stack-sm" style={{ gap: '4px' }}>
              {Array.isArray(section.note) ? (
                section.note.map((n, i) => (
                  <div key={i}>
                    <MathText text={n} />
                  </div>
                ))
              ) : (
                <MathText text={section.note} />
              )}
            </div>
          )}

          {section.inlineGrid && (
            <div
              className={`grid-${section.inlineGrid.cols || 2}`}
              style={section.inlineGrid.center ? { textAlign: 'center' } : undefined}
            >
              {section.inlineGrid.items.map((item, i) => {
                const isObj = typeof item === 'object' && item !== null;
                const text = isObj ? item.text : item;
                const variant = isObj ? item.variant : '';
                return (
                  <div key={i} className={`card-subtle ${variant || ''}`}>
                    <MathText text={text} />
                  </div>
                );
              })}
            </div>
          )}

          {section.calloutAmber && (
            <div className="callout-amber" style={{ fontSize: '13.5px', padding: '13px 15px' }}>
              <MathText text={section.calloutAmber} />
            </div>
          )}
        </div>
      );

    case 'callout':
      return (
        <div
          className={`stack-sm ${section.variant === 'amber' ? 'callout-amber' : 'callout-brand'}`}
        >
          {section.kicker && (
            <div
              style={{
                fontSize: '12px',
                fontWeight: 600,
                color: section.variant === 'amber' ? 'var(--amber-text)' : 'var(--brand-600)',
              }}
            >
              <MathText text={section.kicker} />
            </div>
          )}

          {section.title && (
            <h3 className="lesson-card-title">
              <MathText text={section.title} />
            </h3>
          )}

          {section.formula && (
            <div className="lesson-formula-hero">
              <MathText text={section.formula} />
            </div>
          )}

          {section.text && (
            <MathText text={section.text} as="p" className="lesson-card-body" />
          )}

          {section.lines && (
            <div className="stack-sm" style={{ gap: '8px', fontSize: '14.5px' }}>
              {section.lines.map((line, i) => (
                <div key={i}>
                  <MathText text={line} />
                </div>
              ))}
            </div>
          )}

          {section.pills && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {section.pills.map((pill, i) => (
                <span key={i} className="pill-tag">
                  <MathText text={pill} />
                </span>
              ))}
            </div>
          )}

          {section.grid && (
            <div className="grid-2">
              {section.grid.map((cell, i) => (
                <div key={i} className="card compact" style={{ fontSize: '13.5px' }}>
                  <MathText text={cell} />
                </div>
              ))}
            </div>
          )}

          {section.gridCards && (
            <div className="grid-3">
              {section.gridCards.map((cell, i) => (
                <div
                  key={i}
                  className={`card compact ${cell.highlight === 'brand' ? 'border-brand' : ''}`}
                  style={{
                    fontSize: '13.5px',
                    textAlign: cell.center ? 'center' : 'left',
                  }}
                >
                  <MathText text={cell.text} />
                </div>
              ))}
            </div>
          )}

          {section.note && (
            <div className="card-subtle" style={{ fontSize: '13.5px' }}>
              <MathText text={section.note} />
            </div>
          )}

          {section.visual === 'pythagorasSvg' && <PythagorasSvg />}
          {section.visual === 'velocityAreaSvg' && <VelocityAreaSvg />}
        </div>
      );

    case 'grid':
      return (
        <div className={`grid-${section.cols || 2}`}>
          {section.cards.map((c, i) => (
            <div
              key={i}
              className={`card stack-sm ${getBorderColorClass(c.borderColor)}`}
              style={{ gap: '8px' }}
            >
              {c.title && (
                <div
                  className={getTitleColorClass(c.titleColor)}
                  style={{ fontSize: '17px', fontWeight: 800 }}
                >
                  <MathText text={c.title} />
                </div>
              )}

              {c.strike && (
                <div
                  className="text-rose"
                  style={{ fontSize: '12.5px', textDecoration: 'line-through' }}
                >
                  <MathText text={c.strike} />
                </div>
              )}

              {c.subtitle && (
                <div className="text-muted" style={{ fontSize: '12.5px', fontWeight: 600 }}>
                  <MathText text={c.subtitle} />
                </div>
              )}

              {c.body && (
                <MathText
                  text={c.body}
                  as="div"
                  className={`lesson-card-body ${c.title ? '' : getTitleColorClass(c.titleColor)}`}
                />
              )}

              {c.lines && (
                <div className="stack-sm" style={{ gap: '6px', fontSize: '14px' }}>
                  {c.lines.map((line, j) => (
                    <div key={j}>
                      <MathText text={line} />
                    </div>
                  ))}
                </div>
              )}

              {c.note && (
                <div className="card-subtle" style={{ fontSize: '13.5px' }}>
                  <MathText text={c.note} />
                </div>
              )}

              {c.footer && (
                <div
                  style={{
                    paddingTop: '8px',
                    borderTop: '1px solid var(--border)',
                    fontWeight: 800,
                    color: 'var(--text-main)',
                    fontSize: '14px',
                  }}
                >
                  <MathText text={c.footer} />
                </div>
              )}
            </div>
          ))}
        </div>
      );

    case 'chocolateBar':
      return (
        <div className="card stack-sm">
          <h3 className="lesson-card-title">
            <MathText text={section.title} />
          </h3>
          <div className="choco-grid" aria-label={`Barra com ${section.eaten} de ${section.total} partes destacadas`}>
            {Array.from({ length: section.total }).map((_, idx) => (
              <div
                key={idx}
                className={`choco-piece ${idx < section.eaten ? 'eaten' : ''}`}
                aria-hidden="true"
              >
                {idx < section.eaten ? '🍫' : ''}
              </div>
            ))}
          </div>
          <MathText text={section.caption} as="p" className="lesson-card-body" />
        </div>
      );

    case 'table':
      return (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                {section.headers.map((h, i) => (
                  <th key={i}>
                    <MathText text={h} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {section.rows.map((row, ri) => (
                <tr key={ri}>
                  {row.map((cell, ci) => (
                    <td key={ci}>
                      <MathText text={cell} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case 'bhaskaraExamples':
      return (
        <div className="stack-sm">
          <h3 className="lesson-card-title">{section.title}</h3>
          {section.examples.map((ex, i) => (
            <details key={i} className="exp-card">
              <summary>
                <MathText text={ex.eq} />
                <span className="q-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                  <span>
                    Raízes: <MathText text={ex.roots} />
                  </span>
                  <ChevronDown size={14} />
                </span>
              </summary>
              <div className="exp-body">
                <div>
                  • Coeficientes: <strong><MathText text={ex.coef} /></strong>
                </div>
                <div>
                  • Discriminante: <strong><MathText text={ex.delta} /></strong>
                </div>
                <div>
                  • Bhaskara: <strong><MathText text={ex.calc} /></strong> → Raízes:{' '}
                  <strong><MathText text={ex.roots} /></strong>
                </div>
              </div>
            </details>
          ))}
        </div>
      );

    case 'bridgeChecklist':
      return (
        <div className="card stack-sm">
          <div>
            <h3 className="lesson-card-title">{section.title}</h3>
            {section.subtitle && (
              <p className="text-muted" style={{ fontSize: '13.5px', marginTop: '4px' }}>
                {section.subtitle}
              </p>
            )}
          </div>

          <div className="stack-sm" style={{ gap: '10px' }}>
            {section.steps.map((step) => {
              const isDone = bridgeDone.includes(step.id);
              return (
                <div key={step.id} className={`bridge-item ${isDone ? 'done' : ''}`}>
                  <button
                    type="button"
                    className={`check-btn ${isDone ? 'checked' : ''}`}
                    onClick={() => onToggleBridgeStep(step.id)}
                    aria-label={isDone ? `Desmarcar ${step.title}` : `Marcar ${step.title}`}
                  >
                    {isDone && <AnimatedCheckmark size={14} strokeWidth={3} />}
                  </button>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: '11.5px', fontWeight: 600, color: 'var(--text-muted)' }}>
                      {step.number}
                    </div>
                    <div style={{ fontWeight: 600, fontSize: '15px', color: 'var(--text-main)' }}>
                      {step.title}
                    </div>
                    <p style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      <MathText text={step.why} />
                    </p>
                    <ul style={{ margin: '8px 0 0', paddingLeft: '18px', fontSize: '13px' }}>
                      {step.items.map((item, j) => (
                        <li key={j} style={{ marginBottom: '3px' }}>
                          <MathText text={item} />
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'storyHook':
      return (
        <div className="story-hook stack-sm">
          <div className="story-hook-head">
            <Compass size={15} style={{ flexShrink: 0 }} />
            <span>{section.kicker || 'O Problema Real — Por que isso existe?'}</span>
          </div>
          {section.title && (
            <h3 className="lesson-card-title">
              <MathText text={section.title} />
            </h3>
          )}
          <MathText text={section.text} as="div" className="lesson-card-body" />
        </div>
      );

    case 'intuitionCheck':
      return <IntuitionCheckCard section={section} />;

    case 'expandableSteps':
      return (
        <details className="exp-card">
          <summary>
            <span>
              <MathText text={section.title} />
            </span>
            <span className="q-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <span>{section.tag || 'Ver passo a passo'}</span>
              <ChevronDown size={14} />
            </span>
          </summary>
          <div className="exp-body">
            {section.steps.map((st, idx) => (
              <div key={idx} className="card-subtle">
                <MathText text={st} />
              </div>
            ))}
          </div>
        </details>
      );

    case 'quadraticSim':
      return <QuadraticSim title={section.title} subtitle={section.subtitle} />;

    case 'unitCircleSim':
      return <UnitCircleSim title={section.title} subtitle={section.subtitle} />;

    case 'derivativeSim':
      return <DerivativeSim title={section.title} subtitle={section.subtitle} />;

    default:
      return null;
  }
}

/**
 * LessonView: renders a full lesson with structured educational blocks,
 * interactive simulators, corresponding quiz questions, and prev/next navigation.
 */
export default function LessonView({
  lesson,
  isRead,
  onToggleRead,
  bridgeDone,
  onToggleBridgeStep,
  answers,
  onAnswer,
  onRetry,
  sketches,
  onSaveSketch,
  penOnlyMode,
  onTogglePenOnly,
  theme,
  onNavigate,
  onNotify,
}) {
  const questions = getQuestionsByTopic(lesson.id);
  const { prev, next } = getLessonNeighbors(lesson.id);
  const hasTabs = Boolean(lesson.fullText);
  const [activeTab, setActiveTab] = useState('full');

  const answeredInLesson = questions.filter((q) => answers[q.id] !== undefined).length;
  const isTeologia = lesson.subjectId === 'teologia';
  const lessonAudio = getAudioForLesson(lesson);

  const switchTab = (tab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderQuizSection = () => (
    <section className={hasTabs ? 'stack-sm' : 'practice-section'}>
      <div>
        <h3 className="section-heading" style={{ fontSize: '19px', marginBottom: '4px' }}>
          {isTeologia ? 'Perguntas de Verificação' : 'Pratique Agora'}
        </h3>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '16px', maxWidth: '64ch' }}>
          {isTeologia ? (
            <>
              Resolva os cenários abaixo para testar o domínio dos conceitos deste capítulo. Se
              precisar, abra a <strong>dica</strong> antes de marcar sua resposta.
            </>
          ) : (
            <>
              Use <strong>Abrir Rascunho</strong> para fazer suas contas com a caneta e confira a
              explicação passo a passo.
            </>
          )}
        </p>
      </div>
      <div className="stack">
        {questions.map((q, idx) => (
          <QuizCard
            key={q.id}
            question={q}
            indexLabel={`Questão ${idx + 1} de ${questions.length}`}
            selectedIndex={answers[q.id]}
            onAnswer={onAnswer}
            onRetry={onRetry}
            sketchDataUrl={sketches[q.id]}
            onSaveSketch={onSaveSketch}
            penOnlyMode={penOnlyMode}
            onTogglePenOnly={onTogglePenOnly}
            theme={theme}
            onNotify={onNotify}
          />
        ))}
      </div>
    </section>
  );

  return (
    <article className="stack">
      <div>
        <span className="section-kicker">{lesson.kicker}</span>
        <h2 className="page-title">{lesson.title}</h2>
        {lesson.subtitle && (
          <MathText
            text={lesson.subtitle}
            as="p"
            className="lesson-card-body text-muted"
            style={{ marginTop: '6px' }}
          />
        )}
      </div>

      {lessonAudio && <AudioOverviewPlayer lessonId={lesson.id} audio={lessonAudio} />}

      {hasTabs ? (
        <>
          <div className="lesson-tabs" role="tablist" aria-label="Seções do capítulo">
            {[
              { id: 'full', label: '1. Capítulo na Íntegra', icon: <BookOpen size={15} /> },
              { id: 'summary', label: '2. Resumo Explicativo', icon: <Sparkles size={15} /> },
              {
                id: 'quiz',
                label: '3. Perguntas',
                icon: <ClipboardCheck size={15} />,
                badge: `${answeredInLesson}/${questions.length}`,
              },
            ].map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  className={`lesson-tab ${isSelected ? 'active' : ''}`}
                  onClick={() => switchTab(tab.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`lesson-tab-pill-${lesson.id}`}
                      className="sliding-pill"
                      transition={SPRING_TAB}
                      aria-hidden="true"
                    />
                  )}
                  <span className="pill-label lesson-tab-inner">
                    {tab.icon}
                    <span>{tab.label}</span>
                    {tab.badge && <span className="lesson-tab-badge">{tab.badge}</span>}
                  </span>
                </button>
              );
            })}
          </div>

          <ContentFade fadeKey={activeTab}>
            {activeTab === 'full' && (
              <BookChapterReader
                chapter={lesson.fullText}
                onGoToSummary={() => switchTab('summary')}
              />
            )}

            {activeTab === 'summary' && (
              <div className="stack">
                {lesson.sections.map((section, idx) => (
                  <SectionRenderer
                    key={`${lesson.id}-sec-${idx}`}
                    section={section}
                    bridgeDone={bridgeDone}
                    onToggleBridgeStep={onToggleBridgeStep}
                  />
                ))}

                {questions.length > 0 && (
                  <div className="chapter-cta-row">
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '14.5px', color: 'var(--text-main)' }}>
                        Pronto para testar seu entendimento?
                      </div>
                      <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                        Resolva as {questions.length} perguntas deste capítulo para fixar os conceitos.
                      </div>
                    </div>
                    <button
                      type="button"
                      className="btn btn-primary"
                      onClick={() => switchTab('quiz')}
                    >
                      <ClipboardCheck size={14} />
                      <span>Ir para as Perguntas ({questions.length})</span>
                      <ArrowRight size={14} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'quiz' && questions.length > 0 && renderQuizSection()}
          </ContentFade>
        </>
      ) : (
        <>
          {lesson.sections.map((section, idx) => (
            <SectionRenderer
              key={`${lesson.id}-sec-${idx}`}
              section={section}
              bridgeDone={bridgeDone}
              onToggleBridgeStep={onToggleBridgeStep}
            />
          ))}

          {questions.length > 0 && renderQuizSection()}
        </>
      )}

      <div className="topic-footer">
        <button
          type="button"
          className={`btn ${isRead ? 'btn-success' : 'btn-secondary'}`}
          onClick={() => onToggleRead(lesson.id)}
        >
          {isRead && <AnimatedCheckmark size={16} strokeWidth={2.8} />}
          <span>
            {isRead
              ? isTeologia
                ? 'Capítulo concluído'
                : 'Tópico concluído'
              : isTeologia
                ? 'Marcar capítulo como concluído'
                : 'Marcar tópico como lido'}
          </span>
        </button>

        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate(prev ? prev.id : 'inicio')}
          >
            <ArrowLeft size={15} />
            <span>{prev ? prev.shortLabel : 'Início'}</span>
          </button>

          {next ? (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate(next.id)}
            >
              <span>{next.shortLabel}</span>
              <ArrowRight size={15} />
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate('simulado')}
            >
              <span>Fazer Simulado Geral ({TOTAL_QUESTIONS} Q)</span>
              <ArrowRight size={15} />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
