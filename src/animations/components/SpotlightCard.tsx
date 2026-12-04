import { useState, type MouseEvent, type PropsWithChildren } from 'react'
import { cn } from '@/lib/utils'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface SpotlightCardProps extends PropsWithChildren {
  className?: string
  spotlightColor?: string
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = 'rgba(225, 29, 122, 0.08)',
}: SpotlightCardProps) {
  const { canUseCursorEffects } = useMotionCapability()
  const [coords, setCoords] = useState({ x: 0, y: 0, visible: false })

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!canUseCursorEffects) return
    const rect = event.currentTarget.getBoundingClientRect()
    setCoords({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
      visible: true,
    })
  }

  const handleMouseLeave = () => {
    if (!canUseCursorEffects) return
    setCoords((prev) => ({ ...prev, visible: false }))
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn('relative overflow-hidden', className)}
    >
      {canUseCursorEffects && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.visible ? 1 : 0,
            background: `radial-gradient(240px circle at ${coords.x}px ${coords.y}px, ${spotlightColor}, transparent 75%)`,
          }}
        />
      )}
      {children}
    </div>
  )
}
