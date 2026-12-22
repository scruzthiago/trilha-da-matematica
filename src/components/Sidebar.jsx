import React, { useEffect, useState } from 'react';
import {
  Atom,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Moon,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import { SUBJECTS, TOTAL_QUESTIONS, getBlocksBySubject } from '../data';

function SubjectIcon({ icon, size = 16 }) {
  if (icon === 'atom') return <Atom size={size} />;
  if (icon === 'book') return <BookOpen size={size} />;
  return <Sigma size={size} />;
}

/**
 * Sidebar: multi-subject switcher, collapsible block navigation for the active subject,
 * progress bar, theme toggle, Dashboard Map link, and Simulado Geral shortcut.
 */
export default function Sidebar({
  open,
  onClose,
  activeSubjectId,
  onSelectSubject,
  currentView,
  readTopics,
  onNavigate,
  subjectPercent,
  subjectReadCount,
  subjectTotalLessons,
  theme,
  onToggleTheme,
}) {
  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0];
  const activeBlocks = getBlocksBySubject(activeSubject.id);

  const [expandedBlocks, setExpandedBlocks] = useState(() => {
    const initial = {};
    SUBJECTS.forEach((s) => {
      s.blocks.forEach((b) => {
        initial[b.id] = true;
      });
    });
    return initial;
  });

  useEffect(() => {
    const activeBlock = activeBlocks.find((b) => b.lessons.some((l) => l.id === currentView));
    if (activeBlock) {
      setExpandedBlocks((prev) =>
        prev[activeBlock.id] ? prev : { ...prev, [activeBlock.id]: true }
      );
    }
  }, [currentView, activeBlocks]);

  const toggleBlock = (blockId) => {
    setExpandedBlocks((prev) => ({ ...prev, [blockId]: !prev[blockId] }));
  };

  return (
    <>
      {open && <div className="mobile-overlay" onClick={onClose} aria-hidden="true" />}

      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Navegação do caderno">
        <div className="sidebar-header">
          <button
            type="button"
            className="brand-btn"
            onClick={() => {
              onNavigate('inicio');
              onClose();
            }}
          >
            <div className="brand-logo" aria-hidden="true">
              <SubjectIcon icon={activeSubject.icon} size={20} />
            </div>
            <div>
              <div className="brand-title">Caderno de Estudos</div>
              <div className="brand-sub">{activeSubject.name} • Hub</div>
            </div>
          </button>

          <button
            type="button"
            className="icon-btn close-sidebar-btn"
            onClick={onClose}
            aria-label="Fechar menu"
          >
            <X size={18} />
          </button>
        </div>

        {/* Seletor rápido de Matérias */}
        <div className="subject-switcher" role="tablist" aria-label="Escolher matéria">
          {SUBJECTS.map((subj) => {
            const isActive = subj.id === activeSubject.id;
            return (
              <button
                key={subj.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`subject-tab ${isActive ? 'active' : ''}`}
                onClick={() => {
                  onSelectSubject(subj.id);
                  onClose();
                }}
              >
                <SubjectIcon icon={subj.icon} size={15} />
                <span>{subj.shortName}</span>
              </button>
            );
          })}
        </div>

        <div className="sidebar-progress">
          <div className="sidebar-progress-head">
            <span>
              {activeSubject.name} ({subjectReadCount}/{subjectTotalLessons} aulas)
            </span>
            <strong>{subjectPercent}%</strong>
          </div>
          <div className="progress-track md">
            <div className="progress-fill" style={{ width: `${subjectPercent}%` }} />
          </div>
        </div>

        <nav className="sidebar-nav">
          <div className="nav-group">
            <button
              type="button"
              className={`nav-item ${currentView === 'inicio' ? 'active' : ''}`}
              onClick={() => {
                onNavigate('inicio');
                onClose();
              }}
            >
              <span className="nav-item-left">
                <Compass size={16} />
                <span className="nav-label">Hub e Mapa de {activeSubject.name}</span>
              </span>
              <span className="nav-badge">Início</span>
            </button>
          </div>

          {activeBlocks.length === 0 ? (
            <div
              className="card-subtle"
              style={{ margin: '8px 6px', fontSize: '12.5px', color: 'var(--text-muted)' }}
            >
              Nenhuma aula adicionada ainda em <strong>{activeSubject.name}</strong>. Caderno pronto
              para receber o primeiro material!
            </div>
          ) : (
            activeBlocks.map((block) => {
              const isExpanded = Boolean(expandedBlocks[block.id]);
              const blockRead = block.lessons.filter((l) => readTopics.includes(l.id)).length;
              return (
                <div key={block.id} className="nav-group">
                  <button
                    type="button"
                    className="nav-group-toggle"
                    onClick={() => toggleBlock(block.id)}
                    aria-expanded={isExpanded}
                  >
                    <span
                      style={{
                        overflow: 'hidden',
                        textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {block.navTitle}
                    </span>
                    <span className="nav-group-meta">
                      <span>
                        {blockRead}/{block.lessons.length}
                      </span>
                      {isExpanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                    </span>
                  </button>

                  {isExpanded && (
                    <div className="nav-group-items">
                      {block.lessons.map((lesson) => {
                        const active = currentView === lesson.id;
                        const isRead = readTopics.includes(lesson.id);
                        return (
                          <button
                            key={lesson.id}
                            type="button"
                            className={`nav-item ${active ? 'active' : ''}`}
                            onClick={() => {
                              onNavigate(lesson.id);
                              onClose();
                            }}
                          >
                            <span className="nav-label">{lesson.navLabel}</span>
                            {isRead && (
                              <span className="nav-check" title="Aula concluída">
                                <Check size={15} strokeWidth={3} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-full btn-primary"
            onClick={() => {
              onNavigate('simulado');
              onClose();
            }}
          >
            <ClipboardCheck size={16} />
            <span>Simulado Geral ({TOTAL_QUESTIONS})</span>
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-full btn-sm"
            onClick={onToggleTheme}
            aria-label="Alternar tema Claro e Escuro"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
            <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
