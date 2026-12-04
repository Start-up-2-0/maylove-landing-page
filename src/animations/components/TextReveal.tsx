import { useRef, type ElementType } from 'react'
import { motion, useInView } from 'motion/react'
import { MOTION_STAGGER, MOTION_TIMINGS } from '../config/motion-config'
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
  const ref = useRef<HTMLElement>(null)
  // O gatilho observa o contêiner (que nunca é transladado), e não o texto
  // escondido dentro da máscara, que nunca seria considerado visível.
  const inView = useInView(ref, { once: true, amount: 0.1 })
  const visible = immediate || inView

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
    <Tag ref={ref} className={className}>
      {lines.map((line, index) => (
        <span key={index} className="block overflow-hidden pb-[0.08em]">
          <motion.span
            className={lineClassName ?? 'block'}
            initial={{ y: '108%', opacity: 0 }}
            animate={visible ? { y: '0%', opacity: 1 } : { y: '108%', opacity: 0 }}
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
