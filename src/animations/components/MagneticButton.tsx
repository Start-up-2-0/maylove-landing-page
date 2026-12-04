import { useRef, type MouseEvent, type PropsWithChildren } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface MagneticButtonProps extends PropsWithChildren {
  className?: string
  strength?: number
}

export function MagneticButton({
  children,
  className,
  strength = 0.22,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { canUseCursorEffects } = useMotionCapability()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)

  const x = useSpring(rawX, { stiffness: 260, damping: 20, mass: 0.4 })
  const y = useSpring(rawY, { stiffness: 260, damping: 20, mass: 0.4 })

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canUseCursorEffects || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const deltaX = event.clientX - (rect.left + rect.width / 2)
    const deltaY = event.clientY - (rect.top + rect.height / 2)
    rawX.set(Math.max(-6, Math.min(6, deltaX * strength)))
    rawY.set(Math.max(-5, Math.min(5, deltaY * strength)))
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  if (!canUseCursorEffects) {
    return <div className={className}>{children}</div>
  }

  return (
    <motion.div
      ref={ref}
      style={{ x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className ?? 'inline-block'}
    >
      {children}
    </motion.div>
  )
}
