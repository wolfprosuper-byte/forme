import { motion, useReducedMotion } from 'motion/react'
import type { ReactNode } from 'react'

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion()
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.72, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function ImageReveal({ children, className = '', variant = 'clip' }: { children: ReactNode; className?: string; variant?: 'clip' | 'soft' }) {
  const reduce = useReducedMotion()
  const soft = variant === 'soft'

  return (
    <motion.div
      className={`image-reveal ${className}`}
      initial={reduce ? false : soft ? { scale: 1.025 } : { clipPath: 'inset(0 0 100% 0)' }}
      whileInView={soft ? { scale: 1 } : { clipPath: 'inset(0 0 0% 0)' }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: soft ? 1.2 : 1.05, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  )
}
