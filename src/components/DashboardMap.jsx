import React from 'react';
import {
  ArrowRight,
  Atom,
  BookMarked,
  BookOpen,
  ClipboardCheck,
  Layers,
  PlusCircle,
  RotateCcw,
  Sigma,
  Sparkles,
} from 'lucide-react';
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
  violet: 'var(--violet-bg)',
  teal: 'var(--teal-bg)',
  sky: 'var(--sky-bg)',
};

function SubjectIcon({ icon, size = 18 }) {
  if (icon === 'atom') return <Atom size={size} />;
  if (icon === 'book') return <BookOpen size={size} />;
  return <Sigma size={size} />;
}

/**
 * DashboardMap: Multi-Subject Hub Shelf (Matemática, Física, Teologia)
 * + optional Sub-Subjects Shelf (e.g., inside Teologia -> Teologia Sistemática)
 * + active subject/sub-subject hero, KPI summary, and individual block progress bars.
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
  const hasSubSubjects = Array.isArray(activeSubject.subSubjects) && activeSubject.subSubjects.length > 0;
  const activeSubSubject = hasSubSubjects
    ? activeSubject.subSubjects.find((sub) => sub.id === activeSubSubjectId) ||
      activeSubject.subSubjects[0]
    : null;

  const focusScope = activeSubSubject || activeSubject;
  const isTeologia = activeSubject.id === 'teologia';
  const unitLabel = isTeologia ? 'Capítulos' : 'Aulas';
  const unitLabelLower = isTeologia ? 'capítulos' : 'aulas';
  const blockLabelSingular = isTeologia ? 'Parte' : 'Bloco';
  const blockLabelPlural = isTeologia ? 'Partes' : 'Blocos';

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
                    {subjHasSubs
                      ? `${subj.subSubjects.length} ${subj.subSubjects.length === 1 ? 'matéria' : 'matérias'} • ${subj.tagline}`
                      : subj.tagline}
                  </div>
                </div>

                <div className="block-card-stats" style={{ marginTop: '2px' }}>
                  <span>
                    {subj.totalLessons > 0
                      ? `${subj.readCount}/${subj.totalLessons} ${subjUnit}`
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

      {/* Estante de Submatérias (quando a matéria mãe possui subdisciplinas, ex: Teologia) */}
      {hasSubSubjects && (
        <div className="stack-sm">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Layers size={16} style={{ color: 'var(--amber-text)' }} />
            <span className="section-kicker" style={{ marginBottom: 0, color: 'var(--amber-text)' }}>
              Matérias dentro de {activeSubject.name}
            </span>
          </div>

          <div className="grid-2">
            {activeSubject.subSubjects.map((sub) => {
              const isSubActive = activeSubSubject?.id === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  className={`subsubject-card ${isSubActive ? 'active' : ''}`}
                  onClick={() => onSelectSubSubject(sub.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '8px',
                    }}
                  >
                    <span className="subsubject-badge">
                      <BookMarked size={14} />
                      <span>{sub.author ? `Base: ${sub.author}` : 'Disciplina'}</span>
                    </span>
                    <span
                      style={{
                        fontSize: '12px',
                        fontWeight: 800,
                        color: COLOR_TEXT_MAP[sub.color] || 'var(--amber-text)',
                      }}
                    >
                      {sub.percent}%
                    </span>
                  </div>

                  <div>
                    <div style={{ fontSize: '16.5px', fontWeight: 800, color: 'var(--text-main)' }}>
                      {sub.name}
                    </div>
                    <div style={{ fontSize: '12.5px', color: 'var(--text-muted)', marginTop: '2px' }}>
                      {sub.tagline}
                    </div>
                  </div>

                  <div className="block-card-stats">
                    <span>
                      {sub.readCount}/{sub.totalLessons} capítulos
                    </span>
                    <span>{sub.totalQuestions} questões complexas</span>
                  </div>

                  <div className="progress-track">
                    <div
                      className={`progress-fill ${sub.color || 'amber'}`}
                      style={{ width: `${sub.percent}%` }}
                    />
                  </div>
                </button>
              );
            })}

            <div className="subsubject-card future" aria-label="Espaço reservado para novas matérias de Teologia">
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)' }}>
                <PlusCircle size={16} />
                <span style={{ fontSize: '12px', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
                  Próximas Matérias de {activeSubject.name}
                </span>
              </div>
              <div style={{ fontSize: '13.5px', color: 'var(--text-muted)', lineHeight: 1.55 }}>
                A estrutura de <strong>{activeSubject.name}</strong> já está pronta para receber
                outras disciplinas (como <em>Teologia Bíblica</em>, <em>Hermenêutica</em>,{' '}
                <em>História da Igreja</em> ou <em>Apologética</em>) sem alterar seu progresso.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Hero da Matéria / Submatéria Selecionada */}
      <div className="hero">
        <span className="hero-badge">
          {activeSubSubject
            ? `${activeSubject.name} • ${activeSubSubject.name}`
            : `Caderno de ${activeSubject.name}`}{' '}
          • {focusScope.blocks.length}{' '}
          {focusScope.blocks.length === 1 ? blockLabelSingular : blockLabelPlural} •{' '}
          {focusScope.totalLessons} {unitLabel} • {focusScope.totalQuestions} Questões
        </span>
        <h2>
          {focusScope.name} — {focusScope.tagline}
        </h2>
        <p>{focusScope.description}</p>
        <div className="hero-actions">
          {focusScope.firstLessonId && (
            <button
              type="button"
              className="btn btn-white"
              onClick={() => onNavigate(focusScope.firstLessonId)}
            >
              <span>Começar {focusScope.name}</span>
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

      {/* KPIs do Escopo Ativo */}
      <div className="grid-4">
        <div className="card">
          <div className="kpi-label">
            {unitLabel} ({focusScope.shortName || focusScope.name})
          </div>
          <div className="kpi-value">
            {focusScope.readCount}
            <span className="kpi-sub">/ {focusScope.totalLessons}</span>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Questões Feitas</div>
          <div className="kpi-value">
            {focusScope.answeredCount}
            <span className="kpi-sub">/ {focusScope.totalQuestions}</span>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Taxa de Acerto</div>
          <div className="kpi-value" style={{ color: 'var(--emerald-solid)' }}>
            {focusScope.accuracy}%
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Progresso Geral</div>
          <div className="kpi-value" style={{ color: 'var(--accent)' }}>
            {metrics.globalPercent}%
          </div>
        </div>
      </div>

      {/* Blocos/Partes da Matéria Ativa ou Estado Vazio */}
      {focusScope.blocks.length === 0 ? (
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
            Caderno de {focusScope.name} pronto para começar!
          </h3>
          <p style={{ fontSize: '14.5px', maxWidth: '520px', color: 'var(--text-muted)' }}>
            Toda a estrutura de blocos, leitura organizada, resumos explicativos e questões
            comentadas já está preparada.
          </p>
        </div>
      ) : (
        <div className="stack-sm">
          <h3 style={{ fontSize: '19px', fontWeight: 800 }}>
            {isTeologia
              ? `Estrutura de ${focusScope.name} (${focusScope.blocks.length} ${
                  focusScope.blocks.length === 1 ? blockLabelSingular : blockLabelPlural
                })`
              : `Mapa de Diagnóstico: ${focusScope.name} (${focusScope.blocks.length} ${
                  focusScope.blocks.length === 1 ? 'Bloco' : 'Blocos'
                })`}
          </h3>
          <p style={{ fontSize: '14.5px' }}>
            {isTeologia
              ? 'Clique em qualquer parte abaixo para abrir os capítulos. Cada capítulo traz o texto na íntegra, um resumo explicativo didático e 3 perguntas complexas com dica e gabarito comentado.'
              : 'Clique em qualquer bloco abaixo para começar ou continuar seus estudos. Cada aula possui gancho real, explicação clara com exemplos, Teste de Intuição e 2 questões com dica e rascunho para caneta.'}
          </p>

          <div className="grid-2" style={{ marginTop: '6px' }}>
            {focusScope.blocks.map((block) => (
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
                    {unitLabel}: {block.readCount}/{block.totalLessons}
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
