import type { Variants } from 'motion/react'
import { MOTION_DISTANCES, MOTION_STAGGER, MOTION_TIMINGS } from './motion-config'
import { EASE_CINEMATIC, TRANSITION_CINEMATIC } from './transitions'

export const fadeSlideUp = (distance: number = MOTION_DISTANCES.revealY): Variants => ({
  hidden: {
    opacity: 0,
    y: distance,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: TRANSITION_CINEMATIC,
  },
})

export const scaleSettleVariants: Variants = {
  hidden: {
    opacity: 0,
    scale: 0.94,
    y: MOTION_DISTANCES.subtleY,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: TRANSITION_CINEMATIC,
  },
}

export const staggerParentVariants = (
  staggerChildren: number = MOTION_STAGGER.normal,
  delayChildren: number = 0.05,
): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren,
      delayChildren,
    },
  },
})

export const staggerChildVariants: Variants = {
  hidden: {
    opacity: 0,
    y: MOTION_DISTANCES.subtleY,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: MOTION_TIMINGS.cinematic * 0.85,
      ease: EASE_CINEMATIC,
    },
  },
}

export const maskLineRevealVariants: Variants = {
  hidden: {
    y: '108%',
    opacity: 0,
  },
  visible: {
    y: '0%',
    opacity: 1,
    transition: {
      duration: MOTION_TIMINGS.cinematic,
      ease: EASE_CINEMATIC,
    },
  },
}

export const clipImageRevealVariants: Variants = {
  hidden: {
    opacity: 0,
    clipPath: 'inset(10% 0% 10% 0% round 16px)',
    scale: 1.05,
  },
  visible: {
    opacity: 1,
    clipPath: 'inset(0% 0% 0% 0% round 16px)',
    scale: 1,
    transition: {
      duration: MOTION_TIMINGS.slow,
      ease: EASE_CINEMATIC,
    },
  },
}
