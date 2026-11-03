'use client'

import { motion, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  /** Retardo en segundos (para stagger manual). */
  delay?: number
  /** Desplazamiento vertical inicial en px. Por defecto 16. */
  y?: number
  className?: string
}

/**
 * Entrada editorial: fade + subida suave, usada en heroes y cards principales.
 *
 * El estado inicial es idéntico en servidor y cliente (no depende de
 * `prefers-reduced-motion`, que el servidor no puede conocer); con movimiento
 * reducido la transición dura 0 y el contenido aparece sin desplazarse.
 */
export function Reveal({ children, delay = 0, y = 16, className }: RevealProps) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px 0px' }}
      transition={
        reduceMotion
          ? { duration: 0 }
          : { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }
      }
    >
      {children}
    </motion.div>
  )
}
