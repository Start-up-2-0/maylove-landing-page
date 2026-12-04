import { useEffect, useRef } from 'react'
import {
  MagneticButton,
  MOTION_DELAYS,
  Reveal,
  TextReveal,
  getGsap,
  useMotionCapability,
} from '@/animations'
import { Button } from '@/components/ui/button'
import { getAppAuthUrl } from '@/config/env'

export function CtaBannerSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const glowRef = useRef<HTMLDivElement>(null)
  const { canUseHeavyParallax } = useMotionCapability()

  useEffect(() => {
    if (!canUseHeavyParallax || !sectionRef.current || !glowRef.current) return

    const { gsap } = getGsap()
    const ctx = gsap.context(() => {
      gsap.fromTo(
        glowRef.current,
        { x: -30, y: 18, scale: 0.96 },
        {
          x: 30,
          y: -18,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.9,
          },
        },
      )
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [canUseHeavyParallax])

  return (
    <section id="comecar" ref={sectionRef} className="relative pt-4 pb-24 sm:pt-8 sm:pb-28 lg:pb-32">
      <div className="mx-auto max-w-[1020px] px-6 sm:px-10">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#8B2FC9] to-[#E11D7A] px-6 py-12 text-center text-white shadow-[0_24px_50px_-16px_rgba(29,78,216,0.35)] sm:px-12 sm:py-16">
          {/* Camada de profundidade parallax interna */}
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/3 size-72 rounded-full bg-white/15 blur-3xl"
          />

          <TextReveal
            as="h2"
            lines={['O próximo momento especial', 'pode começar aqui']}
            stagger={0.1}
            className="relative z-10 mx-auto max-w-lg font-display text-2xl font-bold leading-snug sm:text-[2rem]"
          />

          <Reveal delay={MOTION_DELAYS.medium} y={16} className="relative z-10 mt-7">
            <MagneticButton>
              <a href={getAppAuthUrl('register')}>
                <Button
                  size="lg"
                  className="h-12 bg-white px-8 text-[15px] font-bold text-[#2F1926] shadow-md hover:bg-[#FFF8FB]"
                >
                  Criar minha homenagem
                </Button>
              </a>
            </MagneticButton>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
