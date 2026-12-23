import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  Atom,
  BookMarked,
  BookOpen,
  ChevronDown,
  ClipboardCheck,
  Compass,
  Layers,
  Moon,
  Sigma,
  Sun,
  X,
} from 'lucide-react';
import { BLOCKS, SUBJECTS, TOTAL_QUESTIONS, getBlocksBySubject } from '../data';
import { AnimatedCheckmark, CollapsibleContent, SPRING_TAB } from './MotionPrimitives';

function SubjectIcon({ icon, size = 16 }) {
  if (icon === 'atom') return <Atom size={size} />;
  if (icon === 'book') return <BookOpen size={size} />;
  return <Sigma size={size} />;
}

/**
 * Sidebar: multi-subject switcher, optional sub-subject switcher (e.g. Teologia -> Teologia Sistemática),
 * collapsible block navigation, progress bar, theme toggle, Dashboard Map link, and Simulado Geral shortcut.
 */
export default function Sidebar({
  open,
  onClose,
  activeSubjectId,
  activeSubSubjectId,
  onSelectSubject,
  onSelectSubSubject,
  currentView,
  readTopics,
  onNavigate,
  subjectLabel,
  subjectPercent,
  subjectReadCount,
  subjectTotalLessons,
  theme,
  onToggleTheme,
}) {
  const activeSubject = SUBJECTS.find((s) => s.id === activeSubjectId) || SUBJECTS[0];
  const subSubjects = activeSubject.subSubjects || [];
  const activeSubSubject =
    subSubjects.find((sub) => sub.id === activeSubSubjectId) || subSubjects[0] || null;

  const activeBlocks = getBlocksBySubject(
    activeSubject.id,
    activeSubSubject ? activeSubSubject.id : null
  );

  const [expandedBlocks, setExpandedBlocks] = useState(() => {
    const initial = {};
    BLOCKS.forEach((b) => {
      initial[b.id] = true;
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

  const itemNoun = activeSubject.id === 'teologia' ? 'cap.' : 'aulas';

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
              <div className="brand-sub">
                {activeSubSubject
                  ? `${activeSubject.name} • ${activeSubSubject.shortName || activeSubSubject.name}`
                  : `${activeSubject.name} • Hub`}
              </div>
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

        {/* Seletor rápido de Matérias Mãe */}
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
                {isActive && (
                  <motion.span
                    layoutId="sidebar-subject-pill"
                    className="sliding-pill"
                    transition={SPRING_TAB}
                    aria-hidden="true"
                  />
                )}
                <span className="pill-label subject-tab-inner">
                  <SubjectIcon icon={subj.icon} size={15} />
                  <span>{subj.shortName}</span>
                </span>
              </button>
            );
          })}
        </div>

        {/* Seletor de Submatérias (quando a matéria mãe possui subdisciplinas, ex: Teologia) */}
        {subSubjects.length > 0 && (
          <div className="subsubject-switcher" aria-label={`Disciplinas de ${activeSubject.name}`}>
            <div className="subsubject-switcher-label">
              <Layers size={12} />
              <span>Matérias em {activeSubject.name}</span>
            </div>
            <div className="subsubject-pill-list">
              {subSubjects.map((sub) => {
                const isSubActive = activeSubSubject?.id === sub.id;
                return (
                  <button
                    key={sub.id}
                    type="button"
                    className={`subsubject-pill ${isSubActive ? 'active' : ''}`}
                    onClick={() => {
                      onSelectSubSubject(sub.id);
                      onClose();
                    }}
                  >
                    <BookMarked size={13} />
                    <span>{sub.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        <div className="sidebar-progress">
          <div className="sidebar-progress-head">
            <span>
              {subjectLabel || activeSubject.name} ({subjectReadCount}/{subjectTotalLessons}{' '}
              {itemNoun})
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
                <span className="nav-label">
                  {activeSubSubject
                    ? `Mapa de ${activeSubSubject.name}`
                    : `Hub e Mapa de ${activeSubject.name}`}
                </span>
              </span>
              <span className="nav-badge">Início</span>
            </button>
          </div>

          {activeBlocks.length === 0 ? (
            <div
              className="card-subtle"
              style={{ margin: '8px 6px', fontSize: '12.5px', color: 'var(--text-muted)' }}
            >
              Nenhuma aula adicionada ainda em{' '}
              <strong>{activeSubSubject ? activeSubSubject.name : activeSubject.name}</strong>.
              Caderno pronto para receber o primeiro material!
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
                      <ChevronDown
                        size={14}
                        className={`nav-chevron ${isExpanded ? 'open' : ''}`}
                      />
                    </span>
                  </button>

                  <CollapsibleContent isOpen={isExpanded}>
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
                              <span className="nav-check" title="Concluído">
                                <AnimatedCheckmark size={14} strokeWidth={2.8} />
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </CollapsibleContent>
                </div>
              );
            })
          )}
        </nav>

        <div className="sidebar-footer">
          <button
            type="button"
            className="btn btn-secondary btn-full btn-sm"
            onClick={() => {
              onNavigate('simulado');
              onClose();
            }}
          >
            <ClipboardCheck size={15} />
            <span>Simulado Geral ({TOTAL_QUESTIONS})</span>
          </button>

          <button
            type="button"
            className="btn btn-ghost btn-full btn-sm"
            onClick={onToggleTheme}
            aria-label="Alternar tema Claro e Escuro"
          >
            {theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
            <span>{theme === 'dark' ? 'Modo Claro' : 'Modo Escuro'}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
