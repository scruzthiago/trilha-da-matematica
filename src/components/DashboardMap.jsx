import React from 'react';
import { ArrowRight, Atom, BookOpen, ClipboardCheck, RotateCcw, Sigma, Sparkles } from 'lucide-react';
import MathText from './MathText';

const COLOR_TEXT_MAP = {
  emerald: 'var(--emerald-text)',
  amber: 'var(--amber-text)',
  brand: 'var(--brand-600)',
  accent: 'var(--accent)',
  rose: 'var(--rose-text)',
  violet: 'var(--violet-text)',
  teal: 'var(--teal-text)',
  sky: 'var(--sky-text)',
};

const COLOR_BG_MAP = {
  brand: 'var(--brand-50)',
  rose: 'var(--rose-bg)',
  amber: 'var(--amber-bg)',
  emerald: 'var(--emerald-bg)',
};

function SubjectIcon({ icon, size = 18 }) {
  if (icon === 'atom') return <Atom size={size} />;
  if (icon === 'book') return <BookOpen size={size} />;
  return <Sigma size={size} />;
}

/**
 * DashboardMap: Multi-Subject Hub Shelf (Matemática, Física, Teologia)
 * + active subject hero, KPI summary, and individual block progress bars.
 */
export default function DashboardMap({
  metrics,
  activeSubjectId,
  onSelectSubject,
  onNavigate,
  onRequestResetAll,
}) {
  const activeSubject =
    metrics.subjects.find((s) => s.id === activeSubjectId) || metrics.subjects[0];

  return (
    <div className="stack">
      {/* Estante Multi-Matérias */}
      <div className="stack-sm">
        <div className="lesson-header-row">
          <div>
            <span className="section-kicker">Super App de Estudos • Hub Multi-Matérias</span>
            <h2 className="page-title" style={{ fontSize: '23px' }}>
              Meus Cadernos de Estudo
            </h2>
          </div>
          <span className="progress-pill">
            Global: <strong>{metrics.globalPercent}%</strong>
          </span>
        </div>

        <div className="grid-3">
          {metrics.subjects.map((subj) => {
            const isActive = subj.id === activeSubject.id;
            return (
              <button
                key={subj.id}
                type="button"
                className={`subject-shelf-card ${isActive ? 'active' : ''}`}
                onClick={() => onSelectSubject(subj.id)}
              >
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
                  <span
                    className="subject-icon-badge"
                    style={{
                      background: COLOR_BG_MAP[subj.color] || 'var(--brand-50)',
                      color: COLOR_TEXT_MAP[subj.color] || 'var(--brand-600)',
                    }}
                  >
                    <SubjectIcon icon={subj.icon} size={19} />
                  </span>
                  <span
                    style={{
                      fontSize: '12px',
                      fontWeight: 800,
                      color: COLOR_TEXT_MAP[subj.color] || 'var(--brand-600)',
                    }}
                  >
                    {subj.totalLessons > 0 ? `${subj.percent}%` : 'Novo'}
                  </span>
                </div>

                <div>
                  <div style={{ fontSize: '16px', fontWeight: 800, color: 'var(--text-main)' }}>
                    {subj.name}
                  </div>
                  <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>
                    {subj.tagline}
                  </div>
                </div>

                <div className="block-card-stats" style={{ marginTop: '2px' }}>
                  <span>
                    {subj.totalLessons > 0
                      ? `${subj.readCount}/${subj.totalLessons} aulas`
                      : 'Aguardando 1º material'}
                  </span>
                  {subj.totalQuestions > 0 && <span>{subj.totalQuestions} Q</span>}
                </div>

                <div className="progress-track">
                  <div
                    className={`progress-fill ${subj.color}`}
                    style={{ width: `${subj.percent}%` }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Hero da Matéria Selecionada */}
      <div className="hero">
        <span className="hero-badge">
          Caderno de {activeSubject.name} • {activeSubject.blocks.length} Blocos •{' '}
          {activeSubject.totalLessons} Aulas • {activeSubject.totalQuestions} Questões
        </span>
        <h2>
          {activeSubject.name} — {activeSubject.tagline}
        </h2>
        <p>{activeSubject.description}</p>
        <div className="hero-actions">
          {activeSubject.firstLessonId && (
            <button
              type="button"
              className="btn btn-white"
              onClick={() => onNavigate(activeSubject.firstLessonId)}
            >
              <span>Começar {activeSubject.name}</span>
              <ArrowRight size={16} />
            </button>
          )}
          <button
            type="button"
            className="btn btn-glass"
            onClick={() => onNavigate('simulado')}
          >
            <ClipboardCheck size={16} />
            <span>Simulado Geral ({metrics.totalQuestions} Q)</span>
          </button>
        </div>
      </div>

      {/* KPIs da Matéria Ativa */}
      <div className="grid-4">
        <div className="card">
          <div className="kpi-label">Aulas ({activeSubject.shortName})</div>
          <div className="kpi-value">
            {activeSubject.readCount}
            <span className="kpi-sub">/ {activeSubject.totalLessons}</span>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Questões Feitas</div>
          <div className="kpi-value">
            {activeSubject.answeredCount}
            <span className="kpi-sub">/ {activeSubject.totalQuestions}</span>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Taxa de Acerto</div>
          <div className="kpi-value" style={{ color: 'var(--emerald-solid)' }}>
            {activeSubject.accuracy}%
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Progresso Geral</div>
          <div className="kpi-value" style={{ color: 'var(--accent)' }}>
            {metrics.globalPercent}%
          </div>
        </div>
      </div>

      {/* Blocos da Matéria Ativa ou Estado Pronto para Novo Material */}
      {activeSubject.blocks.length === 0 ? (
        <div className="empty-subject-card">
          <span
            className="subject-icon-badge"
            style={{
              width: '48px',
              height: '48px',
              background: 'var(--amber-bg)',
              color: 'var(--amber-text)',
            }}
          >
            <Sparkles size={24} />
          </span>
          <h3 style={{ fontSize: '19px', fontWeight: 800 }}>
            Caderno de {activeSubject.name} pronto para começar!
          </h3>
          <p style={{ fontSize: '14.5px', maxWidth: '520px', color: 'var(--text-muted)' }}>
            Toda a estrutura de blocos, aulas estruturadas, <strong>Teste de Intuição</strong>,
            questões comentadas e <strong>rascunho para caneta (S Pen)</strong> já está preparada.
            Assim que adicionarmos o seu primeiro material de {activeSubject.name}, os blocos
            aparecerão automaticamente aqui!
          </p>
        </div>
      ) : (
        <div className="stack-sm">
          <h3 style={{ fontSize: '19px', fontWeight: 800 }}>
            Mapa de Diagnóstico: {activeSubject.name} ({activeSubject.blocks.length}{' '}
            {activeSubject.blocks.length === 1 ? 'Bloco' : 'Blocos'})
          </h3>
          <p style={{ fontSize: '14.5px' }}>
            Clique em qualquer bloco abaixo para começar ou continuar seus estudos. Cada aula possui
            gancho real, explicação clara com exemplos, Teste de Intuição e 2 questões com dica e
            rascunho para caneta.
          </p>

          <div className="grid-2" style={{ marginTop: '6px' }}>
            {activeSubject.blocks.map((block) => (
              <button
                key={block.id}
                type="button"
                className={`block-card ${block.color === 'accent' ? 'accent-highlight' : ''}`}
                onClick={() => onNavigate(block.firstLessonId)}
              >
                <div
                  className="block-card-head"
                  style={{ color: COLOR_TEXT_MAP[block.color] || 'var(--brand-600)' }}
                >
                  <span>{block.rangeLabel}</span>
                  <span>{block.percent}%</span>
                </div>

                <div className="block-card-title">{block.title}</div>
                <MathText text={block.subtitle} as="p" className="block-card-desc" />

                <div className="block-card-stats">
                  <span>
                    Aulas: {block.readCount}/{block.totalLessons}
                  </span>
                  <span>
                    Questões: {block.answeredCount}/{block.totalQuestions}
                    {block.answeredCount > 0 ? ` (${block.correctCount}✓)` : ''}
                  </span>
                </div>

                <div className="progress-track md">
                  <div
                    className={`progress-fill ${block.color}`}
                    style={{ width: `${block.percent}%` }}
                  />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div style={{ textAlign: 'right' }}>
        <button
          type="button"
          className="btn btn-danger-outline btn-sm"
          onClick={onRequestResetAll}
        >
          <RotateCcw size={14} />
          <span>Resetar todo o progresso salvo</span>
        </button>
      </div>
    </div>
  );
}
