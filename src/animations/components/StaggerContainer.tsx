import type { PropsWithChildren } from 'react'
import { motion } from 'motion/react'
import { MOTION_STAGGER, VIEWPORT_CONFIG } from '../config/motion-config'
import { staggerChildVariants, staggerParentVariants } from '../config/variants'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface StaggerContainerProps extends PropsWithChildren {
  className?: string
  stagger?: number
  delayChildren?: number
  immediate?: boolean
}

export function StaggerContainer({
  children,
  className,
  stagger = MOTION_STAGGER.normal,
  delayChildren = 0.05,
  immediate = false,
}: StaggerContainerProps) {
  const { prefersReduced } = useMotionCapability()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      className={className}
      variants={staggerParentVariants(stagger, delayChildren)}
      initial="hidden"
      animate={immediate ? 'visible' : undefined}
      whileInView={immediate ? undefined : 'visible'}
      viewport={immediate ? undefined : VIEWPORT_CONFIG}
    >
      {children}
    </motion.div>
  )
}

export function StaggerItem({
  children,
  className,
}: PropsWithChildren<{ className?: string }>) {
  const { prefersReduced } = useMotionCapability()

  if (prefersReduced) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div className={className} variants={staggerChildVariants}>
      {children}
    </motion.div>
  )
}
