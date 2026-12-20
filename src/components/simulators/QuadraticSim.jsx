import React, { useMemo, useState } from 'react';
import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import MathText from '../MathText';

const VIEW_W = 460;
const VIEW_H = 340;
const X_MIN = -6;
const X_MAX = 6;
const Y_MIN = -6;
const Y_MAX = 6;

const PRESETS = [
  { label: 'Δ > 0 (2 raízes)', a: 1, b: -5, c: 6 },
  { label: 'Δ = 0 (1 raiz)', a: 1, b: -4, c: 4 },
  { label: 'Δ < 0 (sem raízes)', a: 1, b: -2, c: 3 },
  { label: 'a < 0 (máximo)', a: -1, b: 2, c: 3 },
];

function fmt(n) {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace('.', '{,}');
}

function fmtPlain(n) {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(2).replace('.', ',');
}

function buildEquationLatex(a, b, c) {
  const parts = [];
  if (a !== 0) {
    if (a === 1) parts.push('x^2');
    else if (a === -1) parts.push('-x^2');
    else parts.push(`${fmt(a)}x^2`);
  }
  if (b !== 0) {
    const absB = Math.abs(b);
    const term = absB === 1 ? 'x' : `${fmt(absB)}x`;
    if (parts.length === 0) parts.push(b < 0 ? `-${term}` : term);
    else parts.push(b < 0 ? `- ${term}` : `+ ${term}`);
  }
  if (c !== 0 || parts.length === 0) {
    const absC = Math.abs(c);
    if (parts.length === 0) parts.push(c < 0 ? `-${fmt(absC)}` : fmt(absC));
    else parts.push(c < 0 ? `- ${fmt(absC)}` : `+ ${fmt(absC)}`);
  }
  return `f(x) = ${parts.join(' ')}`;
}

function toSvgX(x) {
  return ((x - X_MIN) / (X_MAX - X_MIN)) * VIEW_W;
}

function toSvgY(y) {
  return VIEW_H - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * VIEW_H;
}

/**
 * QuadraticSim: interactive SVG simulator for f(x) = ax² + bx + c
 * with real-time parabola curve, concavity, Δ, vertex, and roots.
 */
export default function QuadraticSim({ title, subtitle }) {
  const [a, setA] = useState(1);
  const [b, setB] = useState(-2);
  const [c, setC] = useState(-3);

  const math = useMemo(() => {
    const isLinear = Math.abs(a) < 1e-6;
    const equation = buildEquationLatex(a, b, c);

    // Sample curve polyline
    const pts = [];
    const steps = 180;
    for (let i = 0; i <= steps; i++) {
      const x = X_MIN + (i / steps) * (X_MAX - X_MIN);
      const y = a * x * x + b * x + c;
      // Clamp slightly outside viewport so SVG path stays clean
      const clampedY = Math.max(Y_MIN - 4, Math.min(Y_MAX + 4, y));
      pts.push(`${toSvgX(x).toFixed(2)},${toSvgY(clampedY).toFixed(2)}`);
    }

    if (isLinear) {
      const linearRoot = Math.abs(b) > 1e-6 ? -c / b : null;
      return {
        isLinear: true,
        equation,
        polyline: pts.join(' '),
        concavity: b > 0 ? 'Reta crescente (a = 0)' : b < 0 ? 'Reta decrescente (a = 0)' : 'Reta constante (a = 0)',
        concavityColor: 'var(--accent)',
        delta: null,
        deltaStatus: 'Com a = 0, vira função afim (1º grau).',
        roots: linearRoot !== null ? [linearRoot] : [],
        vertex: null,
      };
    }

    const delta = b * b - 4 * a * c;
    const xv = -b / (2 * a);
    const yv = -delta / (4 * a);

    let roots = [];
    let deltaStatus = '';
    if (delta > 1e-6) {
      const sqrtD = Math.sqrt(delta);
      const r1 = (-b - sqrtD) / (2 * a);
      const r2 = (-b + sqrtD) / (2 * a);
      roots = [Math.min(r1, r2), Math.max(r1, r2)];
      deltaStatus = '2 raízes reais distintas (corta o eixo x em 2 pontos)';
    } else if (Math.abs(delta) <= 1e-6) {
      roots = [xv];
      deltaStatus = '1 raiz real dupla (tangencia o eixo x)';
    } else {
      deltaStatus = 'Sem raízes reais (não cruza o eixo x)';
    }

    return {
      isLinear: false,
      equation,
      polyline: pts.join(' '),
      concavity: a > 0 ? 'Abre para cima (ponto mínimo)' : 'Abre para baixo (ponto máximo)',
      concavityColor: a > 0 ? 'var(--emerald-text)' : 'var(--rose-text)',
      delta: Math.abs(delta) < 1e-6 ? 0 : delta,
      deltaStatus,
      roots,
      vertex: { x: xv, y: yv },
    };
  }, [a, b, c]);

  const gridLines = [];
  for (let gx = X_MIN; gx <= X_MAX; gx++) {
    gridLines.push(gx);
  }
  const yGridLines = [];
  for (let gy = Y_MIN; gy <= Y_MAX; gy++) {
    yGridLines.push(gy);
  }

  const originX = toSvgX(0);
  const originY = toSvgY(0);

  return (
    <div className="sim-card stack-sm">
      <div className="lesson-header-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <SlidersHorizontal size={18} className="text-brand" />
          <h3 className="lesson-card-title">
            {title || 'Simulador Interativo: Função Quadrática'}
          </h3>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setA(1);
            setB(-2);
            setC(-3);
          }}
        >
          <RotateCcw size={13} />
          <span>Resetar</span>
        </button>
      </div>

      {subtitle && (
        <MathText text={subtitle} as="p" className="lesson-card-body text-muted" />
      )}

      <div className="card-subtle" style={{ textAlign: 'center', fontSize: '18px' }}>
        <MathText text={`$$${math.equation}$$`} />
      </div>

      <div className="sim-layout">
        <div>
          <div className="sim-svg-box">
            <svg
              viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
              className="sim-svg"
              role="img"
              aria-label={`Gráfico de ${math.equation}`}
            >
              {/* Grid lines */}
              {gridLines.map((gx) => (
                <line
                  key={`vx-${gx}`}
                  x1={toSvgX(gx)}
                  y1={0}
                  x2={toSvgX(gx)}
                  y2={VIEW_H}
                  stroke="var(--sim-grid)"
                  strokeWidth={1}
                />
              ))}
              {yGridLines.map((gy) => (
                <line
                  key={`hy-${gy}`}
                  x1={0}
                  y1={toSvgY(gy)}
                  x2={VIEW_W}
                  y2={toSvgY(gy)}
                  stroke="var(--sim-grid)"
                  strokeWidth={1}
                />
              ))}

              {/* Main axes */}
              <line
                x1={0}
                y1={originY}
                x2={VIEW_W}
                y2={originY}
                stroke="var(--sim-axis)"
                strokeWidth={1.8}
              />
              <line
                x1={originX}
                y1={0}
                x2={originX}
                y2={VIEW_H}
                stroke="var(--sim-axis)"
                strokeWidth={1.8}
              />

              {/* Axis ticks & labels */}
              {gridLines
                .filter((gx) => gx !== 0 && gx % 2 === 0)
                .map((gx) => (
                  <text
                    key={`tx-${gx}`}
                    x={toSvgX(gx)}
                    y={originY + 14}
                    textAnchor="middle"
                    fontSize="10"
                    fill="var(--text-muted)"
                    fontWeight="600"
                  >
                    {gx}
                  </text>
                ))}
              {yGridLines
                .filter((gy) => gy !== 0 && gy % 2 === 0)
                .map((gy) => (
                  <text
                    key={`ty-${gy}`}
                    x={originX - 8}
                    y={toSvgY(gy) + 3.5}
                    textAnchor="end"
                    fontSize="10"
                    fill="var(--text-muted)"
                    fontWeight="600"
                  >
                    {gy}
                  </text>
                ))}
              <text x={VIEW_W - 12} y={originY - 6} fontSize="11" fontWeight="800" fill="var(--text-main)">
                x
              </text>
              <text x={originX + 8} y={14} fontSize="11" fontWeight="800" fill="var(--text-main)">
                y
              </text>

              {/* Axis of symmetry */}
              {math.vertex && math.vertex.x >= X_MIN && math.vertex.x <= X_MAX && (
                <line
                  x1={toSvgX(math.vertex.x)}
                  y1={0}
                  x2={toSvgX(math.vertex.x)}
                  y2={VIEW_H}
                  stroke="var(--sim-vertex)"
                  strokeWidth={1.2}
                  strokeDasharray="4 4"
                  opacity={0.55}
                />
              )}

              {/* Parabola / line curve */}
              <polyline
                fill="none"
                stroke="var(--sim-curve)"
                strokeWidth={3}
                strokeLinejoin="round"
                strokeLinecap="round"
                points={math.polyline}
              />

              {/* Y-intercept (0, c) */}
              {c >= Y_MIN && c <= Y_MAX && (
                <circle
                  cx={toSvgX(0)}
                  cy={toSvgY(c)}
                  r={5}
                  fill="var(--sim-intercept)"
                  stroke="var(--bg-surface)"
                  strokeWidth={1.8}
                />
              )}

              {/* Real roots */}
              {math.roots.map((r, i) =>
                r >= X_MIN && r <= X_MAX ? (
                  <g key={`root-${i}`}>
                    <circle
                      cx={toSvgX(r)}
                      cy={originY}
                      r={5.5}
                      fill="var(--sim-root)"
                      stroke="var(--bg-surface)"
                      strokeWidth={1.8}
                    />
                  </g>
                ) : null
              )}

              {/* Vertex point */}
              {math.vertex &&
                math.vertex.x >= X_MIN &&
                math.vertex.x <= X_MAX &&
                math.vertex.y >= Y_MIN &&
                math.vertex.y <= Y_MAX && (
                  <g>
                    <circle
                      cx={toSvgX(math.vertex.x)}
                      cy={toSvgY(math.vertex.y)}
                      r={5.5}
                      fill="var(--sim-vertex)"
                      stroke="var(--bg-surface)"
                      strokeWidth={1.8}
                    />
                  </g>
                )}
            </svg>
          </div>

          <div className="sim-legend">
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-root)' }} />
              Raízes (eixo x)
            </span>
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-vertex)' }} />
              Vértice (V)
            </span>
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-intercept)' }} />
              Corte no eixo y (0, c)
            </span>
          </div>
        </div>

        <div className="stack-sm">
          <div className="sim-slider-group">
            <div className="sim-slider-head">
              <label htmlFor="sim-a">
                Coeficiente <MathText text="$a$" /> (concavidade / abertura)
              </label>
              <span className="sim-slider-val">{fmtPlain(a)}</span>
            </div>
            <input
              id="sim-a"
              type="range"
              className="sim-range"
              min={-3}
              max={3}
              step={0.25}
              value={a}
              onChange={(e) => setA(parseFloat(e.target.value))}
            />
          </div>

          <div className="sim-slider-group">
            <div className="sim-slider-head">
              <label htmlFor="sim-b">
                Coeficiente <MathText text="$b$" /> (inclinação no eixo y)
              </label>
              <span className="sim-slider-val">{fmtPlain(b)}</span>
            </div>
            <input
              id="sim-b"
              type="range"
              className="sim-range"
              min={-10}
              max={10}
              step={0.5}
              value={b}
              onChange={(e) => setB(parseFloat(e.target.value))}
            />
          </div>

          <div className="sim-slider-group">
            <div className="sim-slider-head">
              <label htmlFor="sim-c">
                Coeficiente <MathText text="$c$" /> (corte no eixo y)
              </label>
              <span className="sim-slider-val">{fmtPlain(c)}</span>
            </div>
            <input
              id="sim-c"
              type="range"
              className="sim-range"
              min={-6}
              max={6}
              step={0.5}
              value={c}
              onChange={(e) => setC(parseFloat(e.target.value))}
            />
          </div>

          <div className="sim-presets">
            {PRESETS.map((preset) => (
              <button
                key={preset.label}
                type="button"
                className="sim-preset-btn"
                onClick={() => {
                  setA(preset.a);
                  setB(preset.b);
                  setC(preset.c);
                }}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="sim-metrics">
            <div className="sim-metric-box full">
              <div className="sim-metric-label">Concavidade</div>
              <div className="sim-metric-val" style={{ color: math.concavityColor }}>
                {math.concavity}
              </div>
            </div>

            <div className="sim-metric-box">
              <div className="sim-metric-label">
                Discriminante (<MathText text="$\Delta$" />)
              </div>
              <div className="sim-metric-val">
                {math.delta === null ? 'N/A' : fmtPlain(math.delta)}
              </div>
            </div>

            <div className="sim-metric-box">
              <div className="sim-metric-label">Vértice</div>
              <div className="sim-metric-val">
                {math.vertex
                  ? `(${fmtPlain(math.vertex.x)}; ${fmtPlain(math.vertex.y)})`
                  : 'Não se aplica'}
              </div>
            </div>

            <div className="sim-metric-box full">
              <div className="sim-metric-label">Raízes (onde cruza o eixo x)</div>
              <div className="sim-metric-val">
                {math.roots.length === 0
                  ? 'Nenhuma raiz real'
                  : math.roots.length === 1
                    ? `x = ${fmtPlain(math.roots[0])}`
                    : `x₁ = ${fmtPlain(math.roots[0])}  e  x₂ = ${fmtPlain(math.roots[1])}`}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {math.deltaStatus}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
