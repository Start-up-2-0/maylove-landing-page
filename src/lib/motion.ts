import type { Transition } from 'motion/react'

export const EASE_OUT_EXPO = [0.23, 1, 0.32, 1] as const
export const EASE_DRAWER = [0.32, 0.72, 0, 1] as const

export const SPRING_CRITICALLY_DAMPED: Transition = {
  type: 'spring',
  bounce: 0,
  duration: 0.35,
}

export const SPRING_PILL: Transition = {
  type: 'spring',
  bounce: 0,
  duration: 0.28,
}

export const TRANSITION_UI_FAST: Transition = {
  duration: 0.18,
  ease: EASE_OUT_EXPO,
}
