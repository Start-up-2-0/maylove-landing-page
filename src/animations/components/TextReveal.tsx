import type { ElementType } from 'react'
import { motion } from 'motion/react'
import { MOTION_STAGGER, MOTION_TIMINGS, VIEWPORT_CONFIG } from '../config/motion-config'
import { EASE_CINEMATIC } from '../config/transitions'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface TextRevealProps {
  lines: string[]
  as?: ElementType
  className?: string
  lineClassName?: string
  delay?: number
  stagger?: number
  immediate?: boolean
}

export function TextReveal({
  lines,
  as: Tag = 'h2',
  className,
  lineClassName,
  delay = 0,
  stagger = MOTION_STAGGER.normal,
  immediate = false,
}: TextRevealProps) {
  const { prefersReduced } = useMotionCapability()

  if (prefersReduced) {
    return (
      <Tag className={className}>
        {lines.map((line, index) => (
          <span key={index} className={lineClassName ?? 'block'}>
            {line}
          </span>
        ))}
      </Tag>
    )
  }

  return (
    <Tag className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.06em]">
          <motion.span
            className={lineClassName ?? 'block'}
            initial={{ y: '108%', opacity: 0 }}
            animate={immediate ? { y: '0%', opacity: 1 } : undefined}
            whileInView={immediate ? undefined : { y: '0%', opacity: 1 }}
            viewport={immediate ? undefined : VIEWPORT_CONFIG}
            transition={{
              duration: MOTION_TIMINGS.cinematic,
              delay: delay + index * stagger,
              ease: EASE_CINEMATIC,
            }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
