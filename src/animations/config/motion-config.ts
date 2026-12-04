export const MOTION_TIMINGS = {
  instant: 0.16,
  fast: 0.24,
  base: 0.48,
  cinematic: 0.72,
  slow: 0.95,
  floatLoop: 5.5,
} as const

export const MOTION_DELAYS = {
  none: 0,
  micro: 0.06,
  short: 0.12,
  medium: 0.22,
  long: 0.34,
} as const

export const MOTION_STAGGER = {
  tight: 0.055,
  normal: 0.09,
  relaxed: 0.13,
} as const

export const MOTION_DISTANCES = {
  subtleY: 16,
  revealY: 26,
  mobileRevealY: 16,
  slideX: 24,
  parallaxDesktop: 28,
} as const

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.15,
} as const
