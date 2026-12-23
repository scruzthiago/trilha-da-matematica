import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { AnimatedCheckmark, EASE_OUT } from './MotionPrimitives';

export default function Toast({ message }) {
  const reduce = useReducedMotion();

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          key={message}
          className="toast"
          role="status"
          aria-live="polite"
          initial={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(12px) scale(0.97)' }}
          animate={reduce ? { opacity: 1 } : { opacity: 1, transform: 'translateY(0px) scale(1)' }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, transform: 'translateY(10px) scale(0.97)' }}
          transition={{ duration: 0.24, ease: EASE_OUT }}
        >
          <AnimatedCheckmark size={15} strokeWidth={2.8} />
          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
