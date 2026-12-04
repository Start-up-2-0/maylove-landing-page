import type { PropsWithChildren } from 'react'
import { motion } from 'motion/react'
import { MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion-config'
import { EASE_CINEMATIC } from '../config/transitions'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface AnimatedSectionProps extends PropsWithChildren {
  id?: string
  className?: string
  delay?: number
}

export function AnimatedSection({ id, className, children, delay = 0 }: AnimatedSectionProps) {
  const { prefersReduced, isDesktop } = useMotionCapability()

  if (prefersReduced) {
    return (
      <section id={id} className={className}>
        {children}
      </section>
    )
  }

  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: isDesktop ? 20 : 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_CONFIG}
      transition={{ duration: MOTION_TIMINGS.cinematic, delay, ease: EASE_CINEMATIC }}
    >
      {children}
    </motion.section>
  )
}
