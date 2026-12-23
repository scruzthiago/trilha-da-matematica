import React, { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import {
  ALL_LESSONS,
  ALL_QUESTIONS,
  BLOCKS,
  SUBJECTS,
  SUB_SUBJECTS,
  TOTAL_QUESTIONS,
} from '../data';
import QuizCard from './QuizCard';

/**
 * SimuladoView: gathers all questions across all subjects with filtering by
 * Subject, Sub-Subject, Block, or Lesson and a button to reset/retry the exam.
 */
export default function SimuladoView({
  filter,
  onFilterChange,
  answers,
  onAnswer,
  onRetry,
  onRequestResetAllAnswers,
  sketches,
  onSaveSketch,
  penOnlyMode,
  onTogglePenOnly,
  theme,
  onNotify,
}) {
  const filtered = useMemo(() => {
    return ALL_QUESTIONS.filter((q) => {
      if (filter === 'all') return true;
      if (filter.startsWith('subject:')) {
        return q.subjectId === filter.slice('subject:'.length);
      }
      if (filter.startsWith('subsubject:')) {
        return q.subSubjectId === filter.slice('subsubject:'.length);
      }
      if (filter.startsWith('block:')) {
        return q.blockId === filter.slice('block:'.length);
      }
      if (BLOCKS.some((b) => b.name === filter)) return q.block === filter;
      return q.topicId === filter;
    });
  }, [filter]);

  const { answered, correct, pct } = useMemo(() => {
    let ans = 0;
    let cor = 0;
    filtered.forEach((q) => {
      if (answers[q.id] !== undefined) {
        ans++;
        if (answers[q.id] === q.correctIndex) cor++;
      }
    });
    const percent = filtered.length > 0 ? Math.round((ans / filtered.length) * 100) : 0;
    return { answered: ans, correct: cor, pct: percent };
  }, [filtered, answers]);

  return (
    <div className="stack">
      <div className="lesson-header-row" style={{ gap: '12px' }}>
        <div>
          <span className="section-kicker">Avaliação Interativa • Multi-Matérias</span>
          <h2 className="page-title">Simulado Geral</h2>
        </div>

        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={onRequestResetAllAnswers}
        >
          <RotateCcw size={15} />
          <span>Refazer Simulado</span>
        </button>
      </div>

      <div className="card stack-sm">
        <div className="lesson-header-row" style={{ gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            <label
              htmlFor="simulado-filter"
              style={{
                fontSize: '12px',
                fontWeight: 800,
                textTransform: 'uppercase',
                color: 'var(--text-muted)',
              }}
            >
              Filtrar:
            </label>
            <select
              id="simulado-filter"
              className="select-input"
              value={filter}
              onChange={(e) => onFilterChange(e.target.value)}
            >
              <option value="all">Todas as Matérias ({TOTAL_QUESTIONS} Q)</option>
              <optgroup label="Por Matéria">
                {SUBJECTS.filter((s) => s.blocks.length > 0).map((s) => {
                  const count = ALL_QUESTIONS.filter((q) => q.subjectId === s.id).length;
                  return (
                    <option key={s.id} value={`subject:${s.id}`}>
                      Apenas {s.name} ({count} Q)
                    </option>
                  );
                })}
              </optgroup>
              {SUB_SUBJECTS.length > 0 && (
                <optgroup label="Por Submatéria">
                  {SUB_SUBJECTS.filter((sub) => sub.blocks.length > 0).map((sub) => {
                    const count = ALL_QUESTIONS.filter((q) => q.subSubjectId === sub.id).length;
                    return (
                      <option key={sub.id} value={`subsubject:${sub.id}`}>
                        {sub.parentSubjectName} • {sub.name} ({count} Q)
                      </option>
                    );
                  })}
                </optgroup>
              )}
              <optgroup label="Por Bloco / Parte">
                {BLOCKS.map((b) => (
                  <option key={b.id} value={`block:${b.id}`}>
                    {b.filterLabel}
                  </option>
                ))}
              </optgroup>
              <optgroup label="Por Aula / Capítulo">
                {ALL_LESSONS.map((lesson) => (
                  <option key={lesson.id} value={lesson.id}>
                    [{lesson.subSubjectName || lesson.subjectName}] {lesson.navLabel}
                  </option>
                ))}
              </optgroup>
            </select>
          </div>

          <div style={{ fontSize: '14px', fontWeight: 800 }}>
            Acertos:{' '}
            <span style={{ color: 'var(--emerald-solid)' }}>{correct}</span> / {answered}{' '}
            respondidas ({filtered.length} no filtro)
          </div>
        </div>

        <div className="progress-track md">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>
      </div>

      <div className="stack">
        {filtered.map((q, idx) => (
          <QuizCard
            key={q.id}
            question={q}
            indexLabel={`Questão ${idx + 1} de ${filtered.length}`}
            showTopicName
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
    </div>
  );
}
