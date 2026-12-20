import React from 'react';
import { ArrowRight, ClipboardCheck, RotateCcw } from 'lucide-react';
import MathText from './MathText';

const COLOR_TEXT_MAP = {
  emerald: 'var(--emerald-text)',
  amber: 'var(--amber-text)',
  brand: 'var(--brand-600)',
  accent: 'var(--accent)',
};

/**
 * DashboardMap: overview screen with hero call-to-action, KPI summary,
 * and individual progress bars for each of the 4 learning blocks.
 */
export default function DashboardMap({ metrics, onNavigate, onRequestResetAll }) {
  const bloco4Stats = metrics.blocks.find((b) => b.id === 'bloco4');

  return (
    <div className="stack">
      <div className="hero">
        <span className="hero-badge">
          Guia Vivo de Estudo • {metrics.totalLessons} Aulas • {metrics.totalQuestions} Questões • KaTeX
        </span>
        <h2>Caderno de Matemática e Física — Fundamentos Interativos</h2>
        <p>
          Todos os 4 blocos completos em ordem lógica — da aritmética básica até Geometria,
          Trigonometria, Vetores, Cinemática e Leis de Newton — com fórmulas em tipografia real,
          simulador interativo e área de rascunho otimizada para caneta de tablet.
        </p>
        <div className="hero-actions">
          <button
            type="button"
            className="btn btn-white"
            onClick={() => onNavigate('b4_1')}
          >
            <span>Explorar Bloco 4</span>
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
          <div className="kpi-label">Bloco 4 (Física)</div>
          <div className="kpi-value" style={{ color: 'var(--accent)' }}>
            {bloco4Stats ? bloco4Stats.readCount : 0}
            <span className="kpi-sub">/ {bloco4Stats ? bloco4Stats.totalLessons : 5}</span>
          </div>
        </div>
      </div>

      <div className="stack-sm">
        <h3 style={{ fontSize: '19px', fontWeight: 800 }}>
          Mapa de Diagnóstico: Jornada Completa (4 Blocos)
        </h3>
        <p style={{ fontSize: '14.5px' }}>
          Clique em qualquer bloco abaixo para começar ou continuar seus estudos. Cada aula possui
          teoria sem decoreba, exemplos resolvidos e 2 questões com rascunho para caneta.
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
