import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Compass, RotateCcw } from 'lucide-react';
import MathText from '../MathText';

const SIZE = 340;
const CX = SIZE / 2;
const CY = SIZE / 2;
const R = 122;

const NOTABLE_ANGLES = [
  { deg: 0, radLatex: '0' },
  { deg: 30, radLatex: '\\frac{\\pi}{6}' },
  { deg: 45, radLatex: '\\frac{\\pi}{4}' },
  { deg: 60, radLatex: '\\frac{\\pi}{3}' },
  { deg: 90, radLatex: '\\frac{\\pi}{2}' },
  { deg: 120, radLatex: '\\frac{2\\pi}{3}' },
  { deg: 135, radLatex: '\\frac{3\\pi}{4}' },
  { deg: 150, radLatex: '\\frac{5\\pi}{6}' },
  { deg: 180, radLatex: '\\pi' },
  { deg: 270, radLatex: '\\frac{3\\pi}{2}' },
  { deg: 360, radLatex: '2\\pi' },
];

const PRESET_DEGS = [0, 30, 45, 60, 90, 120, 150, 180, 270];

function fmtDec(val) {
  if (Math.abs(val) < 1e-6) return '0';
  return val.toFixed(2).replace('.', ',');
}

/**
 * UnitCircleSim: interactive SVG unit circle simulator (R = 1)
 * allowing slider or direct touch/stylus/mouse dragging on the circle.
 */
export default function UnitCircleSim({ title, subtitle }) {
  const [deg, setDeg] = useState(30);
  const svgRef = useRef(null);
  const draggingRef = useRef(false);

  const updateAngleFromPointer = useCallback((clientX, clientY) => {
    const svg = svgRef.current;
    if (!svg) return;
    const rect = svg.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;
    const sx = ((clientX - rect.left) / rect.width) * SIZE - CX;
    const sy = CY - ((clientY - rect.top) / rect.height) * SIZE;
    let angle = (Math.atan2(sy, sx) * 180) / Math.PI;
    if (angle < 0) angle += 360;
    // Snap gently to notable angles when within 2 degrees for smooth tablet feel
    const rounded = Math.round(angle);
    const snap = NOTABLE_ANGLES.find((n) => Math.abs(n.deg - rounded) <= 2);
    setDeg(snap ? snap.deg : rounded);
  }, []);

  const data = useMemo(() => {
    const rad = (deg * Math.PI) / 180;
    const cosVal = Math.cos(rad);
    const sinVal = Math.sin(rad);
    const isVerticalAsymptote = deg === 90 || deg === 270;
    const tanVal = isVerticalAsymptote ? null : Math.tan(rad);

    const px = CX + R * cosVal;
    const py = CY - R * sinVal;

    // Arc path for angle visualization (inner small arc + unit circle arc!)
    const arcR = 34;
    const endArcX = CX + arcR * cosVal;
    const endArcY = CY - arcR * sinVal;
    const largeArc = deg > 180 ? 1 : 0;

    const innerArcPath =
      deg === 0
        ? ''
        : deg >= 360
          ? `M ${CX + arcR} ${CY} A ${arcR} ${arcR} 0 1 0 ${CX - arcR} ${CY} A ${arcR} ${arcR} 0 1 0 ${CX + arcR} ${CY}`
          : `M ${CX + arcR} ${CY} A ${arcR} ${arcR} 0 ${largeArc} 0 ${endArcX.toFixed(2)} ${endArcY.toFixed(2)}`;

    const outerArcPath =
      deg === 0
        ? ''
        : deg >= 360
          ? `M ${CX + R} ${CY} A ${R} ${R} 0 1 0 ${CX - R} ${CY} A ${R} ${R} 0 1 0 ${CX + R} ${CY}`
          : `M ${CX + R} ${CY} A ${R} ${R} 0 ${largeArc} 0 ${px.toFixed(2)} ${py.toFixed(2)}`;

    const notable = NOTABLE_ANGLES.find((n) => n.deg === deg);
    const cosSq = cosVal * cosVal;
    const sinSq = sinVal * sinVal;

    let quadrant = 'Sobre um dos eixos';
    if (deg > 0 && deg < 90) quadrant = '1º Quadrante (cos +, sen +)';
    else if (deg > 90 && deg < 180) quadrant = '2º Quadrante (cos −, sen +)';
    else if (deg > 180 && deg < 270) quadrant = '3º Quadrante (cos −, sen −)';
    else if (deg > 270 && deg < 360) quadrant = '4º Quadrante (cos +, sen −)';

    return {
      rad,
      cosVal,
      sinVal,
      tanVal,
      px,
      py,
      innerArcPath,
      outerArcPath,
      notableLatex: notable ? notable.radLatex : null,
      cosSq,
      sinSq,
      quadrant,
    };
  }, [deg]);

  return (
    <div className="sim-card stack-sm">
      <div className="lesson-header-row">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Compass size={18} className="text-brand" />
          <h3 className="lesson-card-title">
            {title || 'Laboratório Interativo: O Ciclo Trigonométrico (Raio = 1)'}
          </h3>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => setDeg(30)}
        >
          <RotateCcw size={13} />
          <span>30°</span>
        </button>
      </div>

      {subtitle && (
        <MathText text={subtitle} as="p" className="lesson-card-body text-muted" />
      )}

      <div className="sim-layout">
        <div>
          <div className="sim-svg-box">
            <svg
              ref={svgRef}
              viewBox={`0 0 ${SIZE} ${SIZE}`}
              className="sim-svg"
              style={{ touchAction: 'none', cursor: 'grab' }}
              role="img"
              aria-label={`Ciclo trigonométrico em ${deg} graus`}
              onPointerDown={(e) => {
                draggingRef.current = true;
                try {
                  e.currentTarget.setPointerCapture(e.pointerId);
                } catch {
                  // ignore
                }
                updateAngleFromPointer(e.clientX, e.clientY);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updateAngleFromPointer(e.clientX, e.clientY);
              }}
              onPointerUp={(e) => {
                draggingRef.current = false;
                try {
                  e.currentTarget.releasePointerCapture(e.pointerId);
                } catch {
                  // ignore
                }
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
            >
              {/* Subtle background grid */}
              <line x1={CX - R} y1={0} x2={CX - R} y2={SIZE} stroke="var(--sim-grid)" strokeDasharray="3 3" />
              <line x1={CX + R} y1={0} x2={CX + R} y2={SIZE} stroke="var(--sim-grid)" strokeDasharray="3 3" />
              <line x1={0} y1={CY - R} x2={SIZE} y2={CY - R} stroke="var(--sim-grid)" strokeDasharray="3 3" />
              <line x1={0} y1={CY + R} x2={SIZE} y2={CY + R} stroke="var(--sim-grid)" strokeDasharray="3 3" />

              {/* Main axes */}
              <line x1={14} y1={CY} x2={SIZE - 14} y2={CY} stroke="var(--sim-axis)" strokeWidth={1.6} />
              <line x1={CX} y1={14} x2={CX} y2={SIZE - 14} stroke="var(--sim-axis)" strokeWidth={1.6} />

              {/* Axis labels */}
              <text x={SIZE - 16} y={CY - 7} textAnchor="end" fontSize="10.5" fontWeight="800" fill="var(--accent)">
                cos (x)
              </text>
              <text x={CX + 8} y={24} fontSize="10.5" fontWeight="800" fill="var(--sim-root)">
                sen (y)
              </text>
              <text x={CX + R + 6} y={CY + 14} fontSize="10" fontWeight="700" fill="var(--text-muted)">
                1
              </text>
              <text x={CX - R - 14} y={CY + 14} fontSize="10" fontWeight="700" fill="var(--text-muted)">
                −1
              </text>
              <text x={CX - 14} y={CY - R + 4} fontSize="10" fontWeight="700" fill="var(--text-muted)">
                1
              </text>
              <text x={CX - 18} y={CY + R + 4} fontSize="10" fontWeight="700" fill="var(--text-muted)">
                −1
              </text>

              {/* Base unit circle */}
              <circle
                cx={CX}
                cy={CY}
                r={R}
                fill="none"
                stroke="var(--border-strong)"
                strokeWidth={2}
              />

              {/* Highlighted outer arc = radian length */}
              {data.outerArcPath && (
                <path
                  d={data.outerArcPath}
                  fill="none"
                  stroke="var(--sim-curve)"
                  strokeWidth={3.5}
                  strokeLinecap="round"
                />
              )}

              {/* Inner angle wedge arc */}
              {data.innerArcPath && (
                <path
                  d={data.innerArcPath}
                  fill="none"
                  stroke="var(--sim-curve)"
                  strokeWidth={2}
                />
              )}

              {/* Shaded right triangle */}
              <polygon
                points={`${CX},${CY} ${data.px.toFixed(2)},${CY} ${data.px.toFixed(2)},${data.py.toFixed(2)}`}
                fill="rgba(99, 102, 241, 0.11)"
              />

              {/* Dashed projection to Y-axis */}
              <line
                x1={data.px}
                y1={data.py}
                x2={CX}
                y2={data.py}
                stroke="var(--sim-root)"
                strokeWidth={1.3}
                strokeDasharray="4 4"
                opacity={0.7}
              />

              {/* Cosine segment (horizontal shadow) */}
              <line
                x1={CX}
                y1={CY}
                x2={data.px}
                y2={CY}
                stroke="var(--accent)"
                strokeWidth={3.8}
                strokeLinecap="round"
              />

              {/* Sine segment (vertical height) */}
              <line
                x1={data.px}
                y1={CY}
                x2={data.px}
                y2={data.py}
                stroke="var(--sim-root)"
                strokeWidth={3.8}
                strokeLinecap="round"
              />

              {/* Radius = 1 hypotenuse */}
              <line
                x1={CX}
                y1={CY}
                x2={data.px}
                y2={data.py}
                stroke="var(--sim-vertex)"
                strokeWidth={2.6}
              />

              {/* Draggable point P */}
              <circle
                cx={data.px}
                cy={data.py}
                r={7.5}
                fill="var(--sim-vertex)"
                stroke="var(--bg-surface)"
                strokeWidth={2.2}
              />
            </svg>
          </div>

          <div className="sim-legend">
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--accent)' }} />
              Sombra no chão = cos(θ)
            </span>
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-root)' }} />
              Altura = sen(θ)
            </span>
            <span className="sim-legend-item">
              <span className="sim-dot" style={{ background: 'var(--sim-curve)' }} />
              Arco = θ rad
            </span>
          </div>
        </div>

        <div className="stack-sm">
          <div className="sim-slider-group">
            <div className="sim-slider-head">
              <label htmlFor="unit-deg-slider">
                Ângulo <MathText text="$\theta$" /> (arraste a bolinha ou o controle)
              </label>
              <span className="sim-slider-val">{deg}°</span>
            </div>
            <input
              id="unit-deg-slider"
              type="range"
              className="sim-range"
              min={0}
              max={360}
              step={1}
              value={deg}
              onChange={(e) => setDeg(parseInt(e.target.value, 10))}
            />
          </div>

          <div className="sim-presets">
            {PRESET_DEGS.map((p) => (
              <button
                key={p}
                type="button"
                className="sim-preset-btn"
                style={
                  deg === p
                    ? { borderColor: 'var(--brand-600)', background: 'var(--brand-50)' }
                    : undefined
                }
                onClick={() => setDeg(p)}
              >
                {p}°
              </button>
            ))}
          </div>

          <div className="sim-metrics">
            <div className="sim-metric-box">
              <div className="sim-metric-label">Em Graus</div>
              <div className="sim-metric-val">{deg}°</div>
            </div>

            <div className="sim-metric-box">
              <div className="sim-metric-label">Arco em Radianos</div>
              <div className="sim-metric-val">
                {data.notableLatex ? (
                  <>
                    <MathText text={`$${data.notableLatex}$`} />{' '}
                    <span className="text-muted" style={{ fontSize: '12px' }}>
                      ({fmtDec(data.rad)} rad)
                    </span>
                  </>
                ) : (
                  `${fmtDec(data.rad)} rad`
                )}
              </div>
            </div>

            <div className="sim-metric-box">
              <div className="sim-metric-label" style={{ color: 'var(--accent)' }}>
                Cosseno — cos(θ)
              </div>
              <div className="sim-metric-val">{fmtDec(data.cosVal)}</div>
            </div>

            <div className="sim-metric-box">
              <div className="sim-metric-label" style={{ color: 'var(--emerald-text)' }}>
                Seno — sen(θ)
              </div>
              <div className="sim-metric-val">{fmtDec(data.sinVal)}</div>
            </div>

            <div className="sim-metric-box full">
              <div className="sim-metric-label">Posição e Tangente (sen ÷ cos)</div>
              <div className="sim-metric-val">
                {data.tanVal === null
                  ? 'tg(θ) não existe (divisão por cos = 0!)'
                  : `tg(${deg}°) = ${fmtDec(data.tanVal)}`}
              </div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
                {data.quadrant}
              </div>
            </div>

            <div className="sim-metric-box full">
              <div className="sim-metric-label">
                Pitágoras no Ciclo (<MathText text="$\operatorname{sen}^2\theta + \cos^2\theta$" />)
              </div>
              <div className="sim-metric-val">
                {fmtDec(data.sinSq)} + {fmtDec(data.cosSq)} = <strong>1,00</strong> (Raio²)
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
