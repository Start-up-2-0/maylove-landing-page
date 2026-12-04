import type { PropsWithChildren } from 'react'
import { motion } from 'motion/react'
import { MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion-config'
import { EASE_CINEMATIC } from '../config/transitions'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface ImageRevealProps extends PropsWithChildren {
  className?: string
  delay?: number
  immediate?: boolean
}

export function ImageReveal({
  children,
  className,
  delay = 0,
  immediate = false,
}: ImageRevealProps) {
  const { prefersReduced } = useMotionCapability()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      initial={{
        opacity: 0,
        clipPath: 'inset(10% 0% 10% 0% round 16px)',
        scale: 1.05,
      }}
      animate={
        immediate
          ? { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1 }
          : undefined
      }
      whileInView={
        immediate
          ? undefined
          : { opacity: 1, clipPath: 'inset(0% 0% 0% 0% round 16px)', scale: 1 }
      }
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
      transition={{
        duration: MOTION_TIMINGS.slow,
        delay,
        ease: EASE_CINEMATIC,
      }}
    >
      {children}
    </motion.div>
  )
}
