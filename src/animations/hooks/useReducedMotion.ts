import { useEffect, useState } from 'react'
import { useReducedMotion as useMotionReduced } from 'motion/react'

export function useReducedMotion(): boolean {
  return Boolean(useMotionReduced())
}

export function useMotionCapability() {
  const prefersReduced = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState(false)
  const [hasFinePointer, setHasFinePointer] = useState(false)

  useEffect(() => {
    const desktopQuery = window.matchMedia('(min-width: 768px)')
    const pointerQuery = window.matchMedia('(pointer: fine)')

    const update = () => {
      setIsDesktop(desktopQuery.matches)
      setHasFinePointer(pointerQuery.matches)
    }

    update()
    desktopQuery.addEventListener('change', update)
    pointerQuery.addEventListener('change', update)

    return () => {
      desktopQuery.removeEventListener('change', update)
      pointerQuery.removeEventListener('change', update)
    }
  }, [])

  return {
    prefersReduced,
    isDesktop,
    hasFinePointer,
    canUseHeavyParallax: !prefersReduced && isDesktop,
    canUseCursorEffects: !prefersReduced && hasFinePointer,
  }
}
