import React from 'react';
import {
  ArrowRight,
  Atom,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  RotateCcw,
  Sigma,
  Sparkles,
} from 'lucide-react';
import MathText from './MathText';
import AudioOverviewPlayer from './AudioOverviewPlayer';
import { getAudioForScope } from '../data/audioLinks';

function SubjectIcon({ icon, size = 17 }) {
  if (icon === 'atom') return <Atom size={size} />;
  if (icon === 'book') return <BookOpen size={size} />;
  return <Sigma size={size} />;
}

/**
 * DashboardMap: clean, calm reading-first hub with subject switcher,
 * optional sub-subject selector, editorial overview card, unified metric strip,
 * and organized block/part grid.
 */
export default function DashboardMap({
  metrics,
  activeSubjectId,
  activeSubSubjectId,
  onSelectSubject,
  onSelectSubSubject,
  onNavigate,
  onRequestResetAll,
}) {
  const activeSubject =
    metrics.subjects.find((s) => s.id === activeSubjectId) || metrics.subjects[0];
  const hasSubSubjects =
    Array.isArray(activeSubject.subSubjects) && activeSubject.subSubjects.length > 0;
  const activeSubSubject = hasSubSubjects
    ? activeSubject.subSubjects.find((sub) => sub.id === activeSubSubjectId) ||
      activeSubject.subSubjects[0]
    : null;

  const focusScope = activeSubSubject || activeSubject;
  const scopeAudio = getAudioForScope(focusScope.id);
  const isTeologia = activeSubject.id === 'teologia';
  const unitLabel = isTeologia ? 'Capítulos' : 'Aulas';
  const blockLabelSingular = isTeologia ? 'Parte' : 'Bloco';
  const blockLabelPlural = isTeologia ? 'Partes' : 'Blocos';

  return (
    <div className="stack">
      {/* Estante de Cadernos */}
      <section className="stack-sm" aria-label="Cadernos de estudo">
        <div className="lesson-header-row">
          <h2 className="page-title" style={{ fontSize: '21px' }}>
            Cadernos de Estudo
          </h2>
          <span className="progress-pill">
            Progresso geral: <strong>{metrics.globalPercent}%</strong>
          </span>
        </div>

        <div className="grid-3">
          {metrics.subjects.map((subj) => {
            const isActive = subj.id === activeSubject.id;
            const subjHasSubs = subj.subSubjects && subj.subSubjects.length > 0;
            const subjUnit = subj.id === 'teologia' ? 'cap.' : 'aulas';
            return (
              <button
                key={subj.id}
                type="button"
                className={`subject-shelf-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectSubject(subj.id)}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '8px',
                  }}
                >
                  <span className="subject-icon-badge">
                    <SubjectIcon icon={subj.icon} size={17} />
                  </span>
                  <span
                    className={`tabular ${isActive ? 'text-brand' : 'text-muted'}`}
                    style={{ fontSize: '12px', fontWeight: 600 }}
                  >
                    {subj.totalLessons > 0 ? `${subj.percent}%` : 'Em breve'}
                  </span>
                </div>

                <div>
                  <div style={{ fontSize: '15px', fontWeight: 600, color: 'var(--text-main)' }}>
                    {subj.name}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                    {subjHasSubs
                      ? `${subj.subSubjects.length} ${subj.subSubjects.length === 1 ? 'disciplina' : 'disciplinas'} · ${subj.tagline}`
                      : subj.tagline}
                  </div>
                </div>

                <div className="block-card-stats" style={{ marginTop: '2px' }}>
                  <span>
                    {subj.totalLessons > 0
                      ? `${subj.readCount}/${subj.totalLessons} ${subjUnit}`
                      : 'Sem material ainda'}
                  </span>
                  {subj.totalQuestions > 0 && <span>{subj.totalQuestions} Q</span>}
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${subj.percent}%` }} />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Disciplinas dentro da Matéria (ex: Teologia -> Teologia Sistemática) */}
      {hasSubSubjects && (
        <section className="stack-sm" aria-label={`Disciplinas em ${activeSubject.name}`}>
          <h3 className="section-heading">Disciplinas em {activeSubject.name}</h3>

          <div className={activeSubject.subSubjects.length > 1 ? 'grid-2' : 'stack-sm'}>
            {activeSubject.subSubjects.map((sub) => {
              const isSubActive = activeSubSubject?.id === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  className={`subsubject-card ${isSubActive ? 'active' : ''}`}
                  onClick={() => onSelectSubSubject(sub.id)}
                >
                  <div className="lesson-header-row">
                    <span className="subsubject-badge">
                      <BookMarked size={13} />
                      <span>{sub.author ? `Base: ${sub.author}` : 'Disciplina'}</span>
                    </span>
                    <span className="tabular text-brand" style={{ fontSize: '12px', fontWeight: 600 }}>
                      {sub.percent}%
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '15.5px', fontWeight: 600, color: 'var(--text-main)' }}>
                      {sub.name}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {sub.tagline}
                    </div>
                  </div>

                  <div className="block-card-stats">
                    <span>
                      {sub.readCount}/{sub.totalLessons} capítulos
                    </span>
                    <span>{sub.totalQuestions} questões</span>
                  </div>

                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${sub.percent}%` }} />
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* Cabeçalho Editorial da Matéria Ativa */}
      <section className="hero" aria-label="Resumo do caderno ativo">
        <div className="hero-meta">
          <span>
            {activeSubSubject
              ? `${activeSubject.name} · ${activeSubSubject.name}`
              : activeSubject.name}
          </span>
          <span>·</span>
          <span>
            {focusScope.blocks.length}{' '}
            {focusScope.blocks.length === 1 ? blockLabelSingular : blockLabelPlural}
          </span>
          <span>·</span>
          <span>
            {focusScope.totalLessons} {unitLabel}
          </span>
          <span>·</span>
          <span>{focusScope.totalQuestions} Questões</span>
        </div>

        <h2>
          {focusScope.name} — {focusScope.tagline}
        </h2>
        <p>{focusScope.description}</p>

        <div className="hero-actions">
          {focusScope.firstLessonId && (
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => onNavigate(focusScope.firstLessonId)}
            >
              <span>{focusScope.readCount > 0 ? 'Continuar estudo' : `Começar ${focusScope.name}`}</span>
              <ArrowRight size={15} />
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary"
            onClick={() => onNavigate('simulado')}
          >
            <ClipboardCheck size={15} />
            <span>Simulado Geral ({metrics.totalQuestions})</span>
          </button>
        </div>
      </section>

      {scopeAudio && <AudioOverviewPlayer lessonId={focusScope.id} audio={scopeAudio} />}

      {/* Barra Unificada de Métricas */}
      <section className="kpi-strip" aria-label="Indicadores de progresso">
        <div className="kpi-cell">
          <div className="kpi-label">{isTeologia ? 'Capítulos lidos' : 'Aulas lidas'}</div>
          <div className="kpi-value">
            {focusScope.readCount}
            <span className="kpi-sub">/ {focusScope.totalLessons}</span>
          </div>
        </div>
        <div className="kpi-cell">
          <div className="kpi-label">Questões feitas</div>
          <div className="kpi-value">
            {focusScope.answeredCount}
            <span className="kpi-sub">/ {focusScope.totalQuestions}</span>
          </div>
        </div>
        <div className="kpi-cell">
          <div className="kpi-label">Taxa de acerto</div>
          <div className="kpi-value">{focusScope.accuracy}%</div>
        </div>
        <div className="kpi-cell">
          <div className="kpi-label">Progresso geral</div>
          <div className="kpi-value">{metrics.globalPercent}%</div>
        </div>
      </section>

      {/* Blocos / Partes da Matéria Ativa */}
      {focusScope.blocks.length === 0 ? (
        <div className="empty-subject-card">
          <span className="subject-icon-badge" style={{ width: '42px', height: '42px' }}>
            <Sparkles size={20} />
          </span>
          <h3 className="section-heading">Caderno de {focusScope.name} pronto para começar</h3>
          <p style={{ fontSize: '14px', maxWidth: '48ch', color: 'var(--text-muted)' }}>
            A estrutura de blocos, leitura organizada, resumos explicativos e questões comentadas
            já está preparada para receber o primeiro material.
          </p>
        </div>
      ) : (
        <section className="stack-sm" aria-label="Lista de blocos">
          <div>
            <h3 className="section-heading">
              {isTeologia
                ? `Partes de ${focusScope.name}`
                : `Trilha de ${focusScope.name} (${focusScope.blocks.length} ${
                    focusScope.blocks.length === 1 ? 'bloco' : 'blocos'
                  })`}
            </h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginTop: '4px', maxWidth: '64ch' }}>
              {isTeologia
                ? 'Selecione uma parte para acessar os capítulos com texto integral, resumo didático e perguntas comentadas.'
                : 'Selecione um bloco para iniciar ou retomar a leitura das aulas, exemplos e questões com rascunho.'}
            </p>
          </div>

          <div className="grid-2" style={{ marginTop: '4px' }}>
            {focusScope.blocks.map((block) => (
              <button
                key={block.id}
                type="button"
                className="block-card"
                onClick={() => onNavigate(block.firstLessonId)}
              >
                <div className="block-card-head">
                  <span>{block.rangeLabel}</span>
                  <span className="block-card-pct">{block.percent}%</span>
                </div>

                <div className="block-card-title">{block.title}</div>
                <MathText text={block.subtitle} as="p" className="block-card-desc" />

                <div className="block-card-stats">
                  <span>
                    {unitLabel}: {block.readCount}/{block.totalLessons}
                  </span>
                  <span>
                    Questões: {block.answeredCount}/{block.totalQuestions}
                    {block.answeredCount > 0 ? ` (${block.correctCount} acertos)` : ''}
                  </span>
                </div>

                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${block.percent}%` }} />
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end', paddingTop: '4px' }}>
        <button
          type="button"
          className="btn btn-ghost btn-sm"
          onClick={onRequestResetAll}
          style={{ color: 'var(--text-muted)' }}
        >
          <RotateCcw size={13} />
          <span>Resetar progresso</span>
        </button>
      </div>
    </div>
  );
}
