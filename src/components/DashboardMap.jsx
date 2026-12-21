import React from 'react';
import { ArrowRight, ClipboardCheck, RotateCcw } from 'lucide-react';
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

/**
 * DashboardMap: overview screen with hero call-to-action, KPI summary,
 * and individual progress bars for each of the 6 learning blocks.
 */
export default function DashboardMap({ metrics, onNavigate, onRequestResetAll }) {
  const completedBlocks = metrics.blocks.filter((b) => b.percent === 100).length;

  return (
    <div className="stack">
      <div className="hero">
        <span className="hero-badge">
          Guia Vivo de Estudo • {metrics.blocks.length} Blocos • {metrics.totalLessons} Aulas •{' '}
          {metrics.totalQuestions} Questões • KaTeX
        </span>
        <h2>Caderno de Matemática e Física — Do Alicerce ao Cálculo</h2>
        <p>
          Trilha completa construída passo a passo, sem decoreba e sem pular degraus: da aritmética
          básica e proporções até funções, trigonometria no ciclo, Física com intuição de Cálculo e
          Probabilidade — com simuladores interativos e rascunho para caneta de tablet.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-white"
            onClick={() => onNavigate('t1')}
          >
            <span>Começar do Alicerce (Aula 1)</span>
            <ArrowRight size={16} />
          </button>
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

      <div className="grid-4">
        <div className="card">
          <div className="kpi-label">Aulas Concluídas</div>
          <div className="kpi-value">
            {metrics.readCount}
            <span className="kpi-sub">/ {metrics.totalLessons}</span>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Questões Feitas</div>
          <div className="kpi-value">
            {metrics.answeredCount}
            <span className="kpi-sub">/ {metrics.totalQuestions}</span>
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Taxa de Acerto</div>
          <div className="kpi-value" style={{ color: 'var(--emerald-solid)' }}>
            {metrics.accuracy}%
          </div>
        </div>
        <div className="card">
          <div className="kpi-label">Blocos Dominados</div>
          <div className="kpi-value" style={{ color: 'var(--accent)' }}>
            {completedBlocks}
            <span className="kpi-sub">/ {metrics.blocks.length}</span>
          </div>
        </div>
      </div>

      <div className="stack-sm">
        <h3 style={{ fontSize: '19px', fontWeight: 800 }}>
          Mapa de Diagnóstico: Edifício Completo ({metrics.blocks.length} Blocos)
        </h3>
        <p style={{ fontSize: '14.5px' }}>
          A Matemática e a Física funcionam como um prédio: cada bloco apoia o próximo. Clique em
          qualquer bloco para estudar suas aulas (com Gancho Real, Teste de Intuição e 2 questões
          com dica e rascunho de caneta).
        </p>

        <div className="grid-2" style={{ marginTop: '6px' }}>
          {metrics.blocks.map((block) => (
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
