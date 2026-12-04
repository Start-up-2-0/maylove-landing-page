import type { PropsWithChildren } from 'react'
import { motion } from 'motion/react'
import { MOTION_TIMINGS } from '../config/motion-config'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface FloatingElementProps extends PropsWithChildren {
  className?: string
  amplitude?: number
  rotate?: number
  duration?: number
  delay?: number
}

export function FloatingElement({
  children,
  className,
  amplitude = 6,
  rotate = 3,
  duration = MOTION_TIMINGS.floatLoop,
  delay = 0,
}: FloatingElementProps) {
  const { prefersReduced, isDesktop } = useMotionCapability()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  const activeAmplitude = isDesktop ? amplitude : amplitude * 0.5

  return (
    <motion.div
      className={className}
      initial={{ y: 0, rotate: 0 }}
      whileInView={{
        y: [-activeAmplitude, activeAmplitude * 0.65, -activeAmplitude],
        rotate: [-rotate * 0.5, rotate * 0.5, -rotate * 0.5],
      }}
      viewport={{ once: false, amount: 0.05 }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  )
}
