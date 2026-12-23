import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Menu, Moon, Sun } from 'lucide-react';
import { getHeaderMeta, getLessonById, TOTAL_QUESTIONS } from './data';
import { useProgress } from './hooks/useProgress';
import Sidebar from './components/Sidebar';
import DashboardMap from './components/DashboardMap';
import LessonView from './components/LessonView';
import SimuladoView from './components/SimuladoView';
import ConfirmModal from './components/ConfirmModal';
import Toast from './components/Toast';
import { BlurSwap, ContentFade } from './components/MotionPrimitives';

export default function App() {
  const {
    state,
    sketches,
    metrics,
    navigateTo,
    selectSubject,
    selectSubSubject,
    toggleTheme,
    togglePenOnlyMode,
    toggleReadTopic,
    toggleBridgeStep,
    answerQuestion,
    retryQuestion,
    setSimuladoFilter,
    resetSimulado,
    saveSketch,
    resetAll,
  } = useProgress();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [modal, setModal] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((msg) => {
    setToastMsg(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMsg('');
    }, 2200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handleNavigate = useCallback(
    (viewId) => {
      navigateTo(viewId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [navigateTo]
  );

  const handleSelectSubject = useCallback(
    (subjectId) => {
      selectSubject(subjectId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [selectSubject]
  );

  const handleSelectSubSubject = useCallback(
    (subSubjectId) => {
      selectSubSubject(subSubjectId);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [selectSubSubject]
  );

  const handleToggleReadTopic = useCallback(
    (topicId) => {
      const wasRead = state.readTopics.includes(topicId);
      toggleReadTopic(topicId);
      showToast(wasRead ? 'Tópico desmarcado' : 'Tópico concluído!');
    },
    [state.readTopics, toggleReadTopic, showToast]
  );

  const handleToggleBridgeStep = useCallback(
    (stepId) => {
      toggleBridgeStep(stepId);
      showToast('Checklist salvo');
    },
    [toggleBridgeStep, showToast]
  );

  const requestResetSimulado = useCallback(() => {
    setModal({
      title: 'Refazer Simulado Geral?',
      message: `Isso limpará todas as suas respostas das ${TOTAL_QUESTIONS} questões para praticar novamente do zero.`,
      confirmLabel: 'Limpar respostas',
      onConfirm: () => {
        resetSimulado();
        showToast('Respostas limpas');
        setModal(null);
      },
    });
  }, [resetSimulado, showToast]);

  const requestResetAll = useCallback(() => {
    setModal({
      title: 'Resetar todo o progresso?',
      message: 'Isso apagará tópicos lidos, checklist do Bloco 2, rascunhos salvos e respostas.',
      confirmLabel: 'Resetar tudo',
      onConfirm: () => {
        resetAll();
        showToast('Progresso resetado');
        setModal(null);
      },
    });
  }, [resetAll, showToast]);

  const headerMeta = getHeaderMeta(
    state.currentView,
    state.activeSubjectId,
    state.activeSubSubjectId
  );
  const currentLesson =
    state.currentView !== 'inicio' && state.currentView !== 'simulado'
      ? getLessonById(state.currentView)
      : null;

  const activeSubjectMetrics =
    metrics.subjects.find((s) => s.id === state.activeSubjectId) || metrics.subjects[0];
  const activeSubSubjectMetrics =
    activeSubjectMetrics.subSubjects?.find((sub) => sub.id === state.activeSubSubjectId) ||
    activeSubjectMetrics.subSubjects?.[0] ||
    null;

  const displayedMetrics = activeSubSubjectMetrics || activeSubjectMetrics;

  const viewKey =
    state.currentView === 'inicio'
      ? `inicio-${state.activeSubjectId}-${state.activeSubSubjectId || ''}`
      : state.currentView;

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
        activeSubjectId={state.activeSubjectId}
        activeSubSubjectId={state.activeSubSubjectId}
        onSelectSubject={handleSelectSubject}
        onSelectSubSubject={handleSelectSubSubject}
        currentView={state.currentView}
        readTopics={state.readTopics}
        onNavigate={handleNavigate}
        subjectLabel={displayedMetrics.name}
        subjectPercent={displayedMetrics.percent}
        subjectReadCount={displayedMetrics.readCount}
        subjectTotalLessons={displayedMetrics.totalLessons}
        theme={state.theme}
        onToggleTheme={toggleTheme}
      />

      <div className="main-area">
        <header className="topbar">
          <div className="topbar-inner">
            <div className="topbar-left">
              <button
                type="button"
                className="icon-btn menu-btn"
                onClick={() => setSidebarOpen(true)}
                aria-label="Abrir menu"
              >
                <Menu size={20} />
              </button>
              <div style={{ minWidth: 0 }}>
                <span className="topbar-breadcrumb">{headerMeta.breadcrumb}</span>
                <h1 className="topbar-title">{headerMeta.title}</h1>
              </div>
            </div>

            <div className="topbar-right">
              <div className="progress-pill">
                <span>{displayedMetrics.shortName || displayedMetrics.name}:</span>
                <strong>{displayedMetrics.percent}%</strong>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                title="Alternar tema Claro/Escuro"
                aria-label="Alternar tema"
              >
                <BlurSwap swapKey={state.theme}>
                  {state.theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </BlurSwap>
              </button>
            </div>
          </div>

          <div className="progress-track square">
            <div
              className="progress-fill"
              style={{ width: `${displayedMetrics.percent}%` }}
            />
          </div>
        </header>

        <main className="content-wrap">
          <ContentFade fadeKey={viewKey}>
            {state.currentView === 'simulado' ? (
              <SimuladoView
                filter={state.simuladoFilter}
                onFilterChange={setSimuladoFilter}
                answers={state.answers}
                onAnswer={answerQuestion}
                onRetry={retryQuestion}
                onRequestResetAllAnswers={requestResetSimulado}
                sketches={sketches}
                onSaveSketch={saveSketch}
                penOnlyMode={state.penOnlyMode}
                onTogglePenOnly={togglePenOnlyMode}
                theme={state.theme}
                onNotify={showToast}
              />
            ) : currentLesson ? (
              <LessonView
                key={currentLesson.id}
                lesson={currentLesson}
                isRead={state.readTopics.includes(currentLesson.id)}
                onToggleRead={handleToggleReadTopic}
                bridgeDone={state.bridgeDone}
                onToggleBridgeStep={handleToggleBridgeStep}
                answers={state.answers}
                onAnswer={answerQuestion}
                onRetry={retryQuestion}
                sketches={sketches}
                onSaveSketch={saveSketch}
                penOnlyMode={state.penOnlyMode}
                onTogglePenOnly={togglePenOnlyMode}
                theme={state.theme}
                onNavigate={handleNavigate}
                onNotify={showToast}
              />
            ) : (
              <DashboardMap
                metrics={metrics}
                activeSubjectId={state.activeSubjectId}
                activeSubSubjectId={state.activeSubSubjectId}
                onSelectSubject={handleSelectSubject}
                onSelectSubSubject={handleSelectSubSubject}
                onNavigate={handleNavigate}
                onRequestResetAll={requestResetAll}
              />
            )}
          </ContentFade>
        </main>
      </div>

      <ConfirmModal
        open={Boolean(modal)}
        title={modal?.title}
        message={modal?.message}
        confirmLabel={modal?.confirmLabel}
        onConfirm={() => modal?.onConfirm?.()}
        onCancel={() => setModal(null)}
      />

      <Toast message={toastMsg} />
      </div>
    </MotionConfig>
  );
}
