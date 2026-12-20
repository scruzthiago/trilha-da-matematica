import React, { useEffect, useState } from 'react';
import {
  Check,
  ChevronDown,
  ChevronRight,
  ClipboardCheck,
  Compass,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { BLOCKS, TOTAL_QUESTIONS } from '../data';

/**
 * Sidebar: collapsible block navigation, global progress bar, theme toggle,
 * Dashboard Map link, and Simulado Geral shortcut.
 */
export default function Sidebar({
  open,
  onClose,
  currentView,
  readTopics,
  onNavigate,
  globalPercent,
  readCount,
  totalLessons,
  theme,
  onToggleTheme,
}) {
  const [expandedBlocks, setExpandedBlocks] = useState(() => {
    const initial = {};
    BLOCKS.forEach((b) => {
      initial[b.id] = true;
    });
    return initial;
  });

  // Automatically expand the block containing the active lesson
  useEffect(() => {
    const activeBlock = BLOCKS.find((b) => b.lessons.some((l) => l.id === currentView));
    if (activeBlock) {
      setExpandedBlocks((prev) =>
        prev[activeBlock.id] ? prev : { ...prev, [activeBlock.id]: true }
      );
    }
  }, [currentView]);

  const toggleBlock = (blockId) => {
    setExpandedBlocks((prev) => ({ ...prev, [blockId]: !prev[blockId] }));
  };

  return (
    <>
      {open && <div className="mobile-overlay" onClick={onClose} aria-hidden="true" />}

      <aside className={`sidebar ${open ? 'open' : ''}`} aria-label="Navegação do curso">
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
              ∑
            </div>
            <div>
              <div className="brand-title">Matemática e Física</div>
              <div className="brand-sub">Fundamentos Interativos</div>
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

        <div className="sidebar-progress">
          <div className="sidebar-progress-head">
            <span>
              Progresso Global ({readCount}/{totalLessons} aulas)
            </span>
            <strong>{globalPercent}%</strong>
          </div>
          <div className="progress-track md">
            <div className="progress-fill" style={{ width: `${globalPercent}%` }} />
          </div>
        </div>

        <nav className="sidebar-nav">
          {/* Visão Geral */}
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
                <span className="nav-label">Mapa de Diagnóstico</span>
              </span>
              <span className="nav-badge">Início</span>
            </button>
          </div>

          {/* Blocos colapsáveis */}
          {BLOCKS.map((block) => {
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
                  <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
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
          })}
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
