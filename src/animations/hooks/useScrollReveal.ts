import { MOTION_DISTANCES, VIEWPORT_CONFIG } from '../config/motion-config'
import { useMotionCapability } from './useReducedMotion'

export function useScrollReveal(delay = 0) {
  const { prefersReduced, isDesktop } = useMotionCapability()

  const distance = isDesktop ? MOTION_DISTANCES.revealY : MOTION_DISTANCES.mobileRevealY

  return {
    prefersReduced,
    distance,
    initial: prefersReduced ? false : ('hidden' as const),
    whileInView: 'visible' as const,
    viewport: VIEWPORT_CONFIG,
    delay,
  }
}
