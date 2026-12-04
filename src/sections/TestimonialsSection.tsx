import { useState } from 'react'
import { motion } from 'motion/react'
import {
  FloatingElement,
  SPRING_PILL,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '@/animations'
import { GoldenStar } from '@/components/decorative/BrandDecorations'

const testimonials = [
  {
    id: 'camila',
    name: 'Camila R.',
    avatar: '/images/avatar-1.jpg',
    quote:
      'Preparei uma homenagem para o nosso aniversário de namoro em poucos minutos. Ele se emocionou muito ao abrir o link.',
    featured: false,
  },
  {
    id: 'julia',
    name: 'Júlia M.',
    avatar: '/images/avatar-2.jpg',
    quote:
      'A experiência com envelope, cartas e música transformou o meu pedido em uma memória que vamos guardar para sempre.',
    featured: true,
  },
  {
    id: 'rafael',
    name: 'Rafael S.',
    avatar: '/images/avatar-3.jpg',
    quote:
      'Muito fácil de personalizar pelo celular. Adicionei nossas fotos, escolhi a trilha sonora e ficou impecável.',
    featured: false,
  },
]

export function TestimonialsSection() {
  const [activeDot, setActiveDot] = useState(1)

  return (
    <section id="depoimentos" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Depoimentos']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        <StaggerContainer
          stagger={0.12}
          className="mt-20 grid grid-cols-1 items-center gap-12 md:grid-cols-3 md:gap-8 lg:gap-10"
        >
          {testimonials.map((item, idx) => {
            const isHighlighted = activeDot === idx || (activeDot > 2 && item.featured)
            return (
              <StaggerItem key={item.id}>
                <div
                  onClick={() => setActiveDot(idx)}
                  className={`relative cursor-pointer rounded-2xl transition-transform duration-300 ${
                    item.featured
                      ? 'z-10 md:scale-[1.04]'
                      : 'md:opacity-95 hover:-translate-y-1'
                  }`}
                >
                  {/* Avatar sobreposto no topo central */}
                  <div className="absolute -top-10 left-1/2 z-20 -translate-x-1/2">
                    <div
                      className={`overflow-hidden rounded-full border-4 border-white shadow-md transition-transform duration-300 hover:scale-105 ${
                        item.featured ? 'size-[84px]' : 'size-[72px]'
                      }`}
                    >
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="size-full scale-105 object-cover"
                      />
                    </div>
                  </div>

                  {/* Estrelas douradas flutuantes */}
                  {item.featured ? (
                    <>
                      <FloatingElement amplitude={4} rotate={8} duration={5.0} className="absolute -top-3 left-5 z-20">
                        <GoldenStar className="size-8 -rotate-12" />
                      </FloatingElement>
                      <FloatingElement amplitude={3} rotate={10} duration={4.5} delay={0.3} className="absolute top-3 right-4 z-20">
                        <GoldenStar className="size-4 rotate-12" />
                      </FloatingElement>
                    </>
                  ) : (
                    <FloatingElement
                      amplitude={3}
                      rotate={7}
                      duration={5.3}
                      delay={idx * 0.2}
                      className={`absolute top-3 z-20 ${
                        item.id === 'camila' ? 'right-5' : 'left-5'
                      }`}
                    >
                      <GoldenStar
                        className={`size-5 ${
                          item.id === 'camila' ? 'rotate-12' : '-rotate-12'
                        }`}
                      />
                    </FloatingElement>
                  )}

                  <SpotlightCard
                    spotlightColor="rgba(217, 164, 65, 0.08)"
                    className={`rounded-2xl border bg-white px-7 pt-14 pb-8 text-center transition-shadow duration-300 sm:px-8 ${
                      isHighlighted
                        ? 'border-[#E8CEDC] shadow-[0_24px_50px_-14px_rgba(47,25,38,0.18)]'
                        : 'border-[#F2E4EC] shadow-[0_14px_30px_-16px_rgba(47,25,38,0.1)]'
                    }`}
                  >
                    <p className="relative z-10 text-[13.5px] leading-relaxed text-[#5F4856] sm:text-sm">
                      {item.quote}
                    </p>

                    <div
                      aria-hidden="true"
                      className="relative z-10 mt-4 font-display text-3xl font-bold leading-none text-[#E11D7A]"
                    >
                      ”
                    </div>
                  </SpotlightCard>
                </div>
              </StaggerItem>
            )
          })}
        </StaggerContainer>

        {/* Dots de paginação animados */}
        <div className="mt-10 flex items-center justify-center gap-2.5" role="tablist" aria-label="Depoimentos">
          {[0, 1, 2, 3, 4].map((dot) => {
            const isSelected = activeDot === dot
            return (
              <button
                key={dot}
                type="button"
                onClick={() => setActiveDot(dot)}
                aria-label={`Depoimento ${dot + 1}`}
                className="relative flex size-4 items-center justify-center cursor-pointer"
              >
                <span
                  className={`block size-2 rounded-full transition-colors ${
                    isSelected ? 'bg-[#E11D7A]' : 'bg-[#DCC7D2] hover:bg-[#C39EB1]'
                  }`}
                />
                {isSelected && (
                  <motion.span
                    layoutId="testimonial-dot-ring"
                    transition={SPRING_PILL}
                    className="absolute inset-0 rounded-full border border-[#E11D7A]/45"
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
