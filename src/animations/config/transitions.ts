import type { Transition } from 'motion/react'
import { MOTION_TIMINGS } from './motion-config'

export const EASE_OUT_EXPO = [0.23, 1, 0.32, 1] as const
export const EASE_CINEMATIC = [0.22, 1, 0.36, 1] as const
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const

export const TRANSITION_CINEMATIC: Transition = {
  duration: MOTION_TIMINGS.cinematic,
  ease: EASE_CINEMATIC,
}

export const TRANSITION_BASE: Transition = {
  duration: MOTION_TIMINGS.base,
  ease: EASE_OUT_EXPO,
}

export const TRANSITION_FAST: Transition = {
  duration: MOTION_TIMINGS.fast,
  ease: EASE_OUT_EXPO,
}

export const SPRING_GENTLE: Transition = {
  type: 'spring',
  stiffness: 210,
  damping: 26,
  mass: 0.9,
}

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  stiffness: 360,
  damping: 28,
}

export const SPRING_PILL: Transition = {
  type: 'spring',
  bounce: 0,
  duration: 0.3,
}
