import { useEffect, useRef, type PropsWithChildren } from 'react'
import { getGsap } from '../config/gsap'
import { MOTION_DISTANCES } from '../config/motion-config'
import { useMotionCapability } from '../hooks/useReducedMotion'

interface ParallaxProps extends PropsWithChildren {
  className?: string
  offsetY?: number
  scrub?: number | boolean
}

export function Parallax({
  children,
  className,
  offsetY = MOTION_DISTANCES.parallaxDesktop,
  scrub = 0.9,
}: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { canUseHeavyParallax } = useMotionCapability()

  useEffect(() => {
    const el = ref.current
    if (!el || !canUseHeavyParallax) return

    const { gsap } = getGsap()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: -offsetY * 0.5 },
        {
          y: offsetY * 0.5,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top bottom',
            end: 'bottom top',
            scrub,
          },
        },
      )
    }, ref)

    return () => {
      ctx.revert()
    }
  }, [canUseHeavyParallax, offsetY, scrub])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
