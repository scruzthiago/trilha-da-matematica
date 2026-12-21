import React, { useMemo, useState } from 'react';
import { RotateCcw, TrendingUp } from 'lucide-react';
import MathText from '../MathText';

const W = 440;
const H = 300;
const X_MIN = -1;
const X_MAX = 4.5;
const Y_MIN = -1;
const Y_MAX = 17;

function sx(x) {
  return ((x - X_MIN) / (X_MAX - X_MIN)) * W;
}

function sy(y) {
  return H - ((y - Y_MIN) / (Y_MAX - Y_MIN)) * H;
}

function fmt(n) {
  return (Math.round(n * 100) / 100).toFixed(2).replace('.', ',');
}

/**
 * DerivativeSim: interactive SVG visualizer for f(x) = x² showing how the
 * secant line through (x0, f(x0)) and (x0 + h, f(x0 + h)) becomes the tangent
 * line as the step h shrinks toward 0!
 */
export default function DerivativeSim({ title, subtitle }) {
  const [x0, setX0] = useState(1.5);
  const [h, setH] = useState(1.5);

  const calc = useMemo(() => {
    const f = (x) => x * x;
    const y0 = f(x0);
    const x1 = x0 + h;
    const y1 = f(x1);
    const tangentSlope = 2 * x0;
    const isNearZero = Math.abs(h) < 0.03;
    const secantSlope = isNearZero ? tangentSlope : (y1 - y0) / h;

    // Curve points for f(x) = x²
    const curvePts = [];
    for (let i = 0; i <= 120; i++) {
      const x = X_MIN + (i / 120) * (X_MAX - X_MIN);
      curvePts.push(`${sx(x).toFixed(2)},${sy(f(x)).toFixed(2)}`);
    }

    // Line endpoints across viewport
    const tanYStart = y0 + tangentSlope * (X_MIN - x0);
    const tanYEnd = y0 + tangentSlope * (X_MAX - x0);
    const secYStart = y0 + secantSlope * (X_MIN - x0);
    const secYEnd = y0 + secantSlope * (X_MAX - x0);

    return {
      y0,
      x1,
      y1,
      tangentSlope,
      secantSlope,
      isNearZero,
      curvePolyline: curvePts.join(' '),
      tanLine: { x1: sx(X_MIN), y1: sy(tanYStart), x2: sx(X_MAX), y2: sy(tanYEnd) },
      secLine: { x1: sx(X_MIN), y1: sy(secYStart), x2: sx(X_MAX), y2: sy(secYEnd) },
    };
  }, [x0, h]);

  return (
    <div className="sim-card stack-sm">
      <div className="lesson-header-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <TrendingUp size={18} className="text-brand" />
          <h3 className="lesson-card-title">
            {title || 'Laboratório Visual da Derivada: Da Reta Secante à Tangente'}
          </h3>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => {
            setX0(1.5);
            setH(1.5);
          }}
        >
          <RotateCcw size={13} />
          <span>Resetar</span>
        </button>
      </div>

      {subtitle && (
        <MathText text={subtitle} as="p" className="lesson-card-body text-muted" />
      )}

      <div className="sim-layout">
        <div>
          <div className="sim-svg-box">
            <svg
              viewBox={`0 0 ${W} ${H}`}
              className="sim-svg"
              role="img"
              aria-label="Simulador da reta secante convergindo para a reta tangente em f(x) = x²"
            >
              {/* Grid */}
              {[0, 1, 2, 3, 4].map((gx) => (
                <line
                  key={`gx-${gx}`}
                  x1={sx(gx)}
                  y1={0}
                  x2={sx(gx)}
                  y2={H}
                  stroke="var(--sim-grid)"
                />
              ))}
              {[0, 4, 8, 12, 16].map((gy) => (
                <line
                  key={`gy-${gy}`}
                  x1={0}
                  y1={sy(gy)}
                  x2={W}
                  y2={sy(gy)}
                  stroke="var(--sim-grid)"
                />
              ))}

              {/* Axes */}
              <line x1={0} y1={sy(0)} x2={W} y2={sy(0)} stroke="var(--sim-axis)" strokeWidth={1.6} />
              <line x1={sx(0)} y1={0} x2={sx(0)} y2={H} stroke="var(--sim-axis)" strokeWidth={1.6} />

              {/* True Tangent line (dashed green) */}
              <line
                x1={calc.tanLine.x1}
                y1={calc.tanLine.y1}
                x2={calc.tanLine.x2}
                y2={calc.tanLine.y2}
                stroke="var(--sim-root)"
                strokeWidth={2.2}
                strokeDasharray="6 4"
              />

              {/* Parabola f(x) = x² */}
              <polyline
                fill="none"
                stroke="var(--sim-curve)"
                strokeWidth={3}
                points={calc.curvePolyline}
              />

              {/* Secant line (coral/rose, turns solid green when h -> 0!) */}
              {!calc.isNearZero && (
                <>
                  <line
                    x1={calc.secLine.x1}
                    y1={calc.secLine.y1}
                    x2={calc.secLine.x2}
                    y2={calc.secLine.y2}
                    stroke="var(--sim-vertex)"
                    strokeWidth={2.4}
                  />
                  {/* Δx and Δy triangle */}
                  <line
                    x1={sx(x0)}
                    y1={sy(calc.y0)}
                    x2={sx(calc.x1)}
                    y2={sy(calc.y0)}
                    stroke="var(--sim-intercept)"
                    strokeWidth={1.8}
                    strokeDasharray="3 3"
                  />
                  <line
                    x1={sx(calc.x1)}
                    y1={sy(calc.y0)}
                    x2={sx(calc.x1)}
                    y2={sy(calc.y1)}
                    stroke="var(--sim-intercept)"
                    strokeWidth={1.8}
                    strokeDasharray="3 3"
                  />
                  <circle
                    cx={sx(calc.x1)}
                    cy={sy(calc.y1)}
                    r={5.5}
                    fill="var(--sim-vertex)"
                    stroke="var(--bg-surface)"
                    strokeWidth={1.8}
                  />
                </>
              )}

              {/* Fixed point P(x0, f(x0)) */}
              <circle
                cx={sx(x0)}
                cy={sy(calc.y0)}
                r={6.5}
                fill="var(--sim-root)"
                stroke="var(--bg-surface)"
                strokeWidth={2}
              />
            </svg>
          </div>

          <div className="sim-legend">
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-curve)' }} />
              Curva f(x) = x²
            </span>
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-vertex)' }} />
              Reta Secante (2 pontos)
            </span>
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-root)' }} />
              Reta Tangente (Derivada!)
            </span>
          </div>
        </div>

        <div className="stack-sm">
          <div className="sim-slider-group">
            <div className="sim-slider-head">
              <label htmlFor="der-h">
                Tamanho do passo <MathText text="$h$" /> (arraste até <MathText text="$0$" />!)
              </label>
              <span className="sim-slider-val">{calc.isNearZero ? '→ 0' : fmt(h)}</span>
            </div>
            <input
              id="der-h"
              type="range"
              className="sim-range"
              min={0.01}
              max={2.0}
              step={0.01}
              value={h}
              onChange={(e) => setH(parseFloat(e.target.value))}
            />
          </div>

          <div className="sim-slider-group">
            <div className="sim-slider-head">
              <label htmlFor="der-x0">
                Ponto escolhido <MathText text="$x_0$" />
              </label>
              <span className="sim-slider-val">{fmt(x0)}</span>
            </div>
            <input
              id="der-x0"
              type="range"
              className="sim-range"
              min={0.5}
              max={2.5}
              step={0.25}
              value={x0}
              onChange={(e) => setX0(parseFloat(e.target.value))}
            />
          </div>

          <div className="sim-presets">
            <button type="button" className="sim-preset-btn" onClick={() => setH(1.5)}>
              h = 1,50 (longe)
            </button>
            <button type="button" className="sim-preset-btn" onClick={() => setH(0.5)}>
              h = 0,50 (perto)
            </button>
            <button type="button" className="sim-preset-btn" onClick={() => setH(0.01)}>
              h → 0 (Tangente!)
            </button>
          </div>

          <div className="sim-metrics">
            <div className="sim-metric-box">
              <div className="sim-metric-label" style={{ color: 'var(--rose-text)' }}>
                Inclinação Secante (Δy/h)
              </div>
              <div className="sim-metric-val">{fmt(calc.secantSlope)}</div>
            </div>

            <div className="sim-metric-box">
              <div className="sim-metric-label" style={{ color: 'var(--emerald-text)' }}>
                Derivada Exata f'(x₀) = 2x₀
              </div>
              <div className="sim-metric-val">{fmt(calc.tangentSlope)}</div>
            </div>

            <div className="sim-metric-box full">
              <div className="sim-metric-label">O que está acontecendo?</div>
              <div style={{ fontSize: '12.5px', marginTop: '3px', color: 'var(--text-body)' }}>
                {calc.isNearZero
                  ? `Os dois pontos se fundiram! A secante virou a Reta Tangente com inclinação exata 2 · ${fmt(x0)} = ${fmt(calc.tangentSlope)}.`
                  : `Taxa média = 2x₀ + h = ${fmt(calc.tangentSlope)} + ${fmt(h)} = ${fmt(calc.secantSlope)}. Diminua h até zero para ver o "+ h" desaparecer!`}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
