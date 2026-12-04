import type { PropsWithChildren } from 'react'
import { motion } from 'motion/react'
import { MOTION_TIMINGS } from '../config/motion-config'
import { EASE_CINEMATIC } from '../config/transitions'
import { useScrollReveal } from '../hooks/useScrollReveal'

interface RevealProps extends PropsWithChildren {
  className?: string
  delay?: number
  y?: number
  duration?: number
  immediate?: boolean
}

export function Reveal({
  children,
  className,
  delay = 0,
  y,
  duration = MOTION_TIMINGS.cinematic,
  immediate = false,
}: RevealProps) {
  const { prefersReduced, distance, viewport } = useScrollReveal(delay)
  const offset = y ?? distance

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: offset }}
      animate={immediate ? { opacity: 1, y: 0 } : undefined}
      whileInView={immediate ? undefined : { opacity: 1, y: 0 }}
      viewport={immediate ? undefined : viewport}
      transition={{ duration, delay, ease: EASE_CINEMATIC }}
    >
      {children}
    </motion.div>
  )
}
