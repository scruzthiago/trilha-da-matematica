import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

/* Curva ease-out forte e mola contida (Emil Kowalski / Apple-style spring) */
export const EASE_OUT = [0.23, 1, 0.32, 1];
export const SPRING_TAB = { type: 'spring', duration: 0.3, bounce: 0.1 };

/**
 * Acordeão / colapso fluido e interrompível (altura + opacidade em 220ms ease-out).
 */
export function CollapsibleContent({ isOpen, children, className = '' }) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {isOpen && (
        <motion.div
          className={className}
          initial={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          animate={reduce ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
          exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
          transition={{ duration: reduce ? 0.14 : 0.22, ease: EASE_OUT }}
          style={{ overflow: 'hidden' }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Troca suave de ícone/estado usando técnica de blur(2px) + scale(0.92) + opacity
 * (mode="popLayout" garante interrupção imediata sem bloquear cliques rápidos).
 */
export function BlurSwap({ swapKey, children, className = '' }) {
  const reduce = useReducedMotion();

  return (
    <span className={`blur-swap-wrap ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={swapKey}
          className="blur-swap-item"
          initial={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, filter: 'blur(2px)', transform: 'scale(0.9)' }
          }
          animate={
            reduce
              ? { opacity: 1 }
              : { opacity: 1, filter: 'blur(0px)', transform: 'scale(1)' }
          }
          exit={
            reduce
              ? { opacity: 0 }
              : { opacity: 0, filter: 'blur(2px)', transform: 'scale(0.9)' }
          }
          transition={{ duration: 0.16, ease: EASE_OUT }}
        >
          {children}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/**
 * Entrada suave de conteúdo ao alternar abas ou vistas (sem bloquear cliques).
 */
export function ContentFade({ fadeKey, children, className = '' }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      key={fadeKey}
      className={className}
      initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(6px)' }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px)' }}
      transition={{ duration: 0.2, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Checkmark SVG animado (pathLength 0 -> 1) reservado para momentos de conclusão e acerto.
 */
export function AnimatedCheckmark({ size = 16, strokeWidth = 2.75, style }) {
  const reduce = useReducedMotion();

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{ flexShrink: 0, ...style }}
    >
      <motion.path
        d="M5 13l4.5 4.5L19 7"
        initial={reduce ? { pathLength: 1, opacity: 1 } : { pathLength: 0, opacity: 0.4 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 0.24, ease: EASE_OUT }}
      />
    </svg>
  );
}
