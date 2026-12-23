import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Eraser,
  Maximize2,
  Minimize2,
  PenLine,
  PenTool,
  Trash2,
  Undo2,
} from 'lucide-react';
import { CollapsibleContent } from './MotionPrimitives';

const MAX_UNDO_STEPS = 20;

const STROKE_SIZES = [
  { val: 1.8, px: 6, label: 'Fino' },
  { val: 2.8, px: 10, label: 'Médio' },
  { val: 4.8, px: 14, label: 'Grosso' },
];

/**
 * PenScratchpad: HTML5 Canvas scratchpad using Pointer Events, optimized for
 * tablet styluses (e.g. Samsung S Pen) as well as mouse and touch input.
 */
export default function PenScratchpad({
  questionId,
  savedDataUrl,
  onSave,
  penOnlyMode,
  onTogglePenOnly,
  theme,
  onNotify,
}) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [tool, setTool] = useState('pen'); // 'pen' | 'eraser'
  const [color, setColor] = useState('auto'); // 'auto' | hex
  const [size, setSize] = useState(2.8);
  const [undoCount, setUndoCount] = useState(0);

  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const undoStackRef = useRef([]);
  const latestDataRef = useRef(savedDataUrl || '');
  const drawingRef = useRef({
    active: false,
    pointerId: null,
    lastX: 0,
    lastY: 0,
    midX: 0,
    midY: 0,
  });

  // Refs for latest props/state inside native pointer handlers
  const configRef = useRef({ tool, color, size, penOnlyMode, theme });
  useEffect(() => {
    configRef.current = { tool, color, size, penOnlyMode, theme };
  }, [tool, color, size, penOnlyMode, theme]);

  // Keep latest saved sketch in sync when changed externally (e.g. reset all)
  useEffect(() => {
    if ((savedDataUrl || '') !== latestDataRef.current) {
      latestDataRef.current = savedDataUrl || '';
      if (!savedDataUrl) {
        undoStackRef.current = [];
        setUndoCount(0);
      }
      if (open && canvasRef.current) {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        if (ctx && rect.width > 0 && rect.height > 0) {
          ctx.clearRect(0, 0, rect.width, rect.height);
          if (savedDataUrl) {
            const img = new Image();
            img.onload = () => {
              ctx.clearRect(0, 0, rect.width, rect.height);
              ctx.drawImage(img, 0, 0, rect.width, rect.height);
            };
            img.src = savedDataUrl;
          }
        }
      }
    }
  }, [savedDataUrl, open]);

  const drawSnapshot = useCallback((dataUrl) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    if (!ctx || rect.width === 0 || rect.height === 0) return;

    ctx.clearRect(0, 0, rect.width, rect.height);
    if (!dataUrl) return;

    const img = new Image();
    img.onload = () => {
      const currentRect = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, currentRect.width, currentRect.height);
      ctx.drawImage(img, 0, 0, currentRect.width, currentRect.height);
    };
    img.src = dataUrl;
  }, []);

  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const targetW = Math.floor(rect.width * dpr);
    const targetH = Math.floor(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      // Capture current image before resizing clears the canvas buffer
      const snapshot = latestDataRef.current;
      canvas.width = targetW;
      canvas.height = targetH;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        if (snapshot) {
          drawSnapshot(snapshot);
        }
      }
    }
  }, [drawSnapshot]);

  // Initialize and observe size changes when open or expanded changes
  useEffect(() => {
    if (!open) return;

    const rafId = window.requestAnimationFrame(() => {
      syncCanvasSize();
      if (latestDataRef.current) {
        drawSnapshot(latestDataRef.current);
      }
    });

    let resizeObserver = null;
    if (typeof ResizeObserver !== 'undefined' && wrapRef.current) {
      resizeObserver = new ResizeObserver(() => {
        syncCanvasSize();
      });
      resizeObserver.observe(wrapRef.current);
    }

    const handleWindowResize = () => syncCanvasSize();
    window.addEventListener('resize', handleWindowResize);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (resizeObserver) resizeObserver.disconnect();
      window.removeEventListener('resize', handleWindowResize);
    };
  }, [open, expanded, syncCanvasSize, drawSnapshot]);

  const pushUndoSnapshot = useCallback(() => {
    const stack = undoStackRef.current;
    stack.push(latestDataRef.current || '');
    if (stack.length > MAX_UNDO_STEPS) {
      stack.shift();
    }
    setUndoCount(stack.length);
  }, []);

  const getStrokeColor = (cfg) => {
    if (cfg.color === 'auto') {
      return cfg.theme === 'dark' ? '#f8fafc' : '#0f172a';
    }
    return cfg.color;
  };

  const getPointerCoords = (canvas, e) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const getEffectiveWidth = (cfg, e, isEraser) => {
    if (isEraser) return cfg.size * 5;
    const pressure =
      e.pointerType === 'pen' && typeof e.pressure === 'number' && e.pressure > 0
        ? e.pressure
        : 0.55;
    return cfg.size * (0.5 + pressure * 0.95);
  };

  // Native pointer listeners for best S Pen responsiveness & coalesced events
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handlePointerDown = (e) => {
      const cfg = configRef.current;
      // Palm rejection: ignore touch when Pen-Only mode is active
      if (cfg.penOnlyMode && e.pointerType === 'touch') return;
      if (e.pointerType === 'mouse' && e.button !== 0) return;

      e.preventDefault();
      try {
        canvas.setPointerCapture(e.pointerId);
      } catch {
        // ignore capture errors on unsupported devices
      }

      pushUndoSnapshot();

      const pos = getPointerCoords(canvas, e);
      // Support S Pen barrel eraser button (buttons === 32 or button === 5)
      const isStylusEraser = e.pointerType === 'pen' && (e.buttons === 32 || e.button === 5);
      const isEraser = cfg.tool === 'eraser' || isStylusEraser;

      drawingRef.current = {
        active: true,
        pointerId: e.pointerId,
        lastX: pos.x,
        lastY: pos.y,
        midX: pos.x,
        midY: pos.y,
        isStylusEraser,
      };

      const width = getEffectiveWidth(cfg, e, isEraser);
      ctx.save();
      ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
      ctx.fillStyle = getStrokeColor(cfg);
      ctx.beginPath();
      ctx.arc(pos.x, pos.y, width / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    const drawSegment = (ev, cfg, isEraser) => {
      const d = drawingRef.current;
      const pos = getPointerCoords(canvas, ev);
      const newMidX = (d.lastX + pos.x) / 2;
      const newMidY = (d.lastY + pos.y) / 2;
      const width = getEffectiveWidth(cfg, ev, isEraser);

      ctx.save();
      ctx.globalCompositeOperation = isEraser ? 'destination-out' : 'source-over';
      ctx.strokeStyle = getStrokeColor(cfg);
      ctx.lineWidth = width;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(d.midX, d.midY);
      ctx.quadraticCurveTo(d.lastX, d.lastY, newMidX, newMidY);
      ctx.stroke();
      ctx.restore();

      d.lastX = pos.x;
      d.lastY = pos.y;
      d.midX = newMidX;
      d.midY = newMidY;
    };

    const handlePointerMove = (e) => {
      const d = drawingRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;
      e.preventDefault();

      const cfg = configRef.current;
      const isEraser = cfg.tool === 'eraser' || d.isStylusEraser;

      // Use coalesced events when supported for ultra-smooth S Pen strokes
      const events =
        typeof e.getCoalescedEvents === 'function' ? e.getCoalescedEvents() : [e];
      const list = events && events.length > 0 ? events : [e];
      for (const ev of list) {
        drawSegment(ev, cfg, isEraser);
      }
    };

    const finishStroke = (e) => {
      const d = drawingRef.current;
      if (!d.active || e.pointerId !== d.pointerId) return;
      d.active = false;
      d.pointerId = null;

      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // ignore
      }

      try {
        const dataUrl = canvas.toDataURL('image/png');
        latestDataRef.current = dataUrl;
        onSave(questionId, dataUrl);
      } catch {
        // ignore serialization issues
      }
    };

    canvas.addEventListener('pointerdown', handlePointerDown);
    canvas.addEventListener('pointermove', handlePointerMove);
    canvas.addEventListener('pointerup', finishStroke);
    canvas.addEventListener('pointercancel', finishStroke);

    return () => {
      canvas.removeEventListener('pointerdown', handlePointerDown);
      canvas.removeEventListener('pointermove', handlePointerMove);
      canvas.removeEventListener('pointerup', finishStroke);
      canvas.removeEventListener('pointercancel', finishStroke);
    };
  }, [open, onSave, questionId, pushUndoSnapshot]);

  const handleUndo = () => {
    const stack = undoStackRef.current;
    if (stack.length === 0) return;
    const prev = stack.pop();
    setUndoCount(stack.length);
    latestDataRef.current = prev || '';
    drawSnapshot(prev || '');
    onSave(questionId, prev || '');
  };

  const handleClear = () => {
    if (!latestDataRef.current) return;
    pushUndoSnapshot();
    latestDataRef.current = '';
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      const rect = canvas.getBoundingClientRect();
      if (ctx) ctx.clearRect(0, 0, rect.width, rect.height);
    }
    onSave(questionId, '');
    onNotify?.('Rascunho limpo');
  };

  const handleTogglePenOnly = () => {
    const next = !penOnlyMode;
    onTogglePenOnly();
    onNotify?.(
      next
        ? 'Modo Só Caneta ativado (rejeição de palma)'
        : 'Desenho com dedo/mouse liberado'
    );
  };

  const hasSaved = Boolean(savedDataUrl);
  const colors = [
    { id: 'auto', label: 'Padrão', hex: theme === 'dark' ? '#f8fafc' : '#0f172a' },
    { id: '#2563eb', label: 'Azul', hex: '#2563eb' },
    { id: '#dc2626', label: 'Vermelho', hex: '#dc2626' },
    { id: '#16a34a', label: 'Verde', hex: '#16a34a' },
  ];

  return (
    <div>
      <div className="pad-toggle-row">
        <button
          type="button"
          className={`pad-toggle-btn ${open ? 'active' : ''}`}
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
        >
          <PenTool size={15} />
          <span>{open ? 'Ocultar Rascunho' : 'Abrir Rascunho'}</span>
          {hasSaved && <span className="saved-dot" title="Rascunho salvo" />}
        </button>
        {hasSaved && !open && (
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--emerald-text)' }}>
            Rascunho salvo
          </span>
        )}
      </div>

      <CollapsibleContent isOpen={open}>
        <div className="pad-panel">
          <div className="pad-toolbar">
            <div className="pad-tools-group">
              {colors.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  className={`tool-chip ${tool === 'pen' && color === c.id ? 'selected' : ''}`}
                  onClick={() => {
                    setColor(c.id);
                    setTool('pen');
                  }}
                  title={`Cor ${c.label}`}
                  aria-label={`Cor ${c.label}`}
                >
                  <span className="color-dot" style={{ background: c.hex }} />
                </button>
              ))}

              {STROKE_SIZES.map((s) => (
                <button
                  key={s.val}
                  type="button"
                  className={`tool-chip ${size === s.val ? 'selected' : ''}`}
                  onClick={() => setSize(s.val)}
                  title={`Traço ${s.label}`}
                  aria-label={`Traço ${s.label}`}
                >
                  <span
                    className="size-dot"
                    style={{ width: `${s.px}px`, height: `${s.px}px` }}
                  />
                </button>
              ))}

              <button
                type="button"
                className={`tool-chip ${tool === 'eraser' ? 'eraser-on' : ''}`}
                onClick={() => setTool((t) => (t === 'eraser' ? 'pen' : 'eraser'))}
                title="Alternar borracha"
              >
                <Eraser size={14} />
                <span>Borracha</span>
              </button>

              <button
                type="button"
                className="tool-chip"
                onClick={handleUndo}
                disabled={undoCount === 0}
                title={`Desfazer (${undoCount} passos disponíveis)`}
              >
                <Undo2 size={14} />
                <span>Desfazer</span>
              </button>

              <button
                type="button"
                className="tool-chip danger"
                onClick={handleClear}
                disabled={!hasSaved}
                title="Limpar rascunho"
              >
                <Trash2 size={14} />
                <span>Limpar</span>
              </button>
            </div>

            <div className="pad-tools-group">
              <button
                type="button"
                className={`tool-chip ${penOnlyMode ? 'pen-only-on' : ''}`}
                onClick={handleTogglePenOnly}
                title="Ignora dedo/palma ao desenhar e permite rolar a página com o dedo"
              >
                <PenLine size={14} />
                <span>Só Caneta {penOnlyMode ? 'ON' : 'OFF'}</span>
              </button>

              <button
                type="button"
                className="tool-chip"
                onClick={() => setExpanded((v) => !v)}
                title={expanded ? 'Reduzir altura' : 'Expandir altura'}
              >
                {expanded ? <Minimize2 size={14} /> : <Maximize2 size={14} />}
                <span>{expanded ? 'Reduzir' : 'Expandir'}</span>
              </button>
            </div>
          </div>

          <div ref={wrapRef} className={`pad-canvas-wrap ${expanded ? 'expanded' : ''}`}>
            <canvas
              ref={canvasRef}
              className="pad-canvas"
              style={{ touchAction: penOnlyMode ? 'pan-y' : 'none' }}
              aria-label={`Área de rascunho da questão ${questionId}`}
            />
            <div className="pad-hint">
              {penOnlyMode
                ? 'Só Caneta ativo (palma rejeitada • role com o dedo)'
                : 'Desenho livre (caneta, dedo ou mouse)'}
            </div>
          </div>
        </div>
      </CollapsibleContent>
    </div>
  );
}
