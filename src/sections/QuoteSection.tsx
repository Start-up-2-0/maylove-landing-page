import { useEffect, useRef } from 'react'
import {
  FloatingElement,
  ImageReveal,
  TextReveal,
  getGsap,
  useMotionCapability,
} from '@/animations'
import { HandDrawnHeart, SparkleFour } from '@/components/decorative/BrandDecorations'

interface PolaroidItem {
  src: string
  alt: string
  className: string
  delay: number
}

const leftPolaroids: PolaroidItem[] = [
  {
    src: '/images/couple-kiss.jpg',
    alt: 'Casal em momento carinhoso',
    className:
      'relative z-10 w-[132px] lg:w-[152px] -rotate-[8deg] translate-x-6 transition-transform duration-300 hover:rotate-[-3deg] hover:scale-[1.04]',
    delay: 0.08,
  },
  {
    src: '/images/type-amizade.jpg',
    alt: 'Sorrisos compartilhados ao ar livre',
    className:
      'relative z-20 -mt-3 w-[108px] lg:w-[126px] rotate-[4deg] -translate-x-8 transition-transform duration-300 hover:rotate-[1deg] hover:scale-[1.04]',
    delay: 0.18,
  },
  {
    src: '/images/couple-hero.jpg',
    alt: 'Abraço ao pôr do sol',
    className:
      'relative z-30 -mt-8 ml-16 w-[114px] lg:w-[134px] rotate-[7deg] transition-transform duration-300 hover:rotate-[3deg] hover:scale-[1.04]',
    delay: 0.28,
  },
]

const rightPolaroids: PolaroidItem[] = [
  {
    src: '/images/type-amor.jpg',
    alt: 'Olhar apaixonado do casal',
    className:
      'relative z-10 w-[126px] lg:w-[146px] rotate-[7deg] -translate-x-6 transition-transform duration-300 hover:rotate-[3deg] hover:scale-[1.04]',
    delay: 0.12,
  },
  {
    src: '/images/type-casamento.jpg',
    alt: 'Noivos celebrando o amor',
    className:
      'relative z-20 -mt-12 ml-auto w-[102px] lg:w-[120px] rotate-[10deg] transition-transform duration-300 hover:rotate-[5deg] hover:scale-[1.04]',
    delay: 0.22,
  },
  {
    src: '/images/couple-hero.jpg',
    alt: 'Casal sorrindo junto',
    className:
      'relative z-30 -mt-2 mr-6 w-[132px] lg:w-[152px] -rotate-[6deg] transition-transform duration-300 hover:rotate-[-2deg] hover:scale-[1.04]',
    delay: 0.32,
  },
]

export function QuoteSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftClusterRef = useRef<HTMLDivElement>(null)
  const rightClusterRef = useRef<HTMLDivElement>(null)
  const wreathSvgRef = useRef<SVGSVGElement>(null)
  const { canUseHeavyParallax } = useMotionCapability()

  useEffect(() => {
    if (!canUseHeavyParallax || !sectionRef.current) return

    const { gsap } = getGsap()
    const ctx = gsap.context(() => {
      // Desenho contínuo da guirlanda dourada sincronizado ao scroll
      if (wreathSvgRef.current) {
        const paths = wreathSvgRef.current.querySelectorAll('path')
        paths.forEach((path) => {
          const length = path.getTotalLength()
          gsap.set(path, { strokeDasharray: length, strokeDashoffset: length })
          gsap.to(path, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 82%',
              end: 'center 52%',
              scrub: 0.7,
            },
          })
        })
      }

      // Parallax oposto entre grupos de polaroids
      if (leftClusterRef.current) {
        gsap.fromTo(
          leftClusterRef.current,
          { y: 18 },
          {
            y: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        )
      }

      if (rightClusterRef.current) {
        gsap.fromTo(
          rightClusterRef.current,
          { y: -16 },
          {
            y: 20,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.9,
            },
          },
        )
      }
    }, sectionRef)

    return () => {
      ctx.revert()
    }
  }, [canUseHeavyParallax])

  return (
    <section id="sobre" ref={sectionRef} className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-6 sm:px-10 md:grid-cols-12 lg:px-14">
        {/* Grupo Esquerdo de Polaroids */}
        <div
          ref={leftClusterRef}
          className="relative hidden flex-col items-center md:col-span-3 md:flex"
        >
          <FloatingElement amplitude={4} rotate={7} duration={5.2} className="absolute top-12 left-0 z-10">
            <HandDrawnHeart className="size-5 -rotate-12 text-[#C9A467]" />
          </FloatingElement>
          <FloatingElement amplitude={3} rotate={10} duration={4.5} delay={0.4} className="absolute bottom-2 left-8 z-10">
            <SparkleFour className="size-4 text-[#D9A441]" />
          </FloatingElement>
          {leftPolaroids.map((item, idx) => (
            <ImageReveal
              key={idx}
              delay={item.delay}
              className={`border border-[#F0EAEF] bg-white p-2 pb-5 shadow-[0_16px_34px_-12px_rgba(47,25,38,0.16)] ${item.className}`}
            >
              <div className="aspect-square overflow-hidden bg-[#F7EFF4]">
                <img src={item.src} alt={item.alt} className="size-full object-cover" />
              </div>
            </ImageReveal>
          ))}
        </div>

        {/* Centro: Guirlanda Dourada Desenhada no Scroll + Frase Editorial */}
        <div className="relative mx-auto flex max-w-[560px] items-center justify-center px-10 py-12 text-center md:col-span-6 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <svg
            ref={wreathSvgRef}
            viewBox="0 0 460 220"
            preserveAspectRatio="none"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 size-full text-[#C9A467]"
          >
            <path
              d="M235 28C335 24 432 58 432 112C432 168 338 202 228 202C118 202 26 168 26 112C26 56 128 22 232 24"
              stroke="currentColor"
              strokeWidth="1.2"
              strokeOpacity="0.85"
            />
            <path
              d="M225 22C344 20 444 58 444 114C444 170 342 198 225 196C110 194 18 160 18 106C18 52 120 26 226 26"
              stroke="currentColor"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <path
              d="M228 24C224 12 236 6 244 13C248 18 240 26 232 25"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>

          <FloatingElement amplitude={3} rotate={12} duration={4.6} className="absolute top-3 right-14">
            <SparkleFour className="size-4 text-[#D9A441]" />
          </FloatingElement>
          <FloatingElement amplitude={4} rotate={8} duration={5.4} delay={0.3} className="absolute right-8 bottom-3">
            <HandDrawnHeart className="size-4 rotate-12 text-[#C9A467]" />
          </FloatingElement>

          <TextReveal
            as="h2"
            lines={['Alguns sentimentos merecem', 'mais do que uma simples mensagem']}
            stagger={0.1}
            className="relative z-10 font-display text-[1.35rem] font-bold leading-snug text-[#2F1926] sm:text-[2rem] lg:text-[2.15rem]"
          />
        </div>

        {/* Grupo Direito de Polaroids */}
        <div
          ref={rightClusterRef}
          className="relative hidden flex-col items-center md:col-span-3 md:flex"
        >
          <FloatingElement amplitude={4} rotate={8} duration={5.0} delay={0.2} className="absolute top-6 right-0 z-10">
            <HandDrawnHeart className="size-5 rotate-12 text-[#C9A467]" />
          </FloatingElement>
          {rightPolaroids.map((item, idx) => (
            <ImageReveal
              key={idx}
              delay={item.delay}
              className={`border border-[#F0EAEF] bg-white p-2 pb-5 shadow-[0_16px_34px_-12px_rgba(47,25,38,0.16)] ${item.className}`}
            >
              <div className="aspect-square overflow-hidden bg-[#F7EFF4]">
                <img src={item.src} alt={item.alt} className="size-full object-cover" />
              </div>
            </ImageReveal>
          ))}
        </div>

        {/* Versão mobile compacta das Polaroids abaixo da citação */}
        <div className="grid grid-cols-3 gap-4 pt-2 md:hidden">
          {[
            { src: '/images/couple-kiss.jpg', alt: 'Casal em momento carinhoso', rot: '-rotate-3', delay: 0.08 },
            { src: '/images/couple-hero.jpg', alt: 'Casal sorrindo junto', rot: 'rotate-2', delay: 0.16 },
            { src: '/images/type-amor.jpg', alt: 'Olhar apaixonado', rot: '-rotate-2', delay: 0.24 },
          ].map((item, idx) => (
            <ImageReveal
              key={idx}
              delay={item.delay}
              className={`border border-[#F0EAEF] bg-white p-1.5 pb-4 shadow-md ${item.rot}`}
            >
              <div className="aspect-square overflow-hidden bg-[#F7EFF4]">
                <img src={item.src} alt={item.alt} className="size-full object-cover" />
              </div>
            </ImageReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
