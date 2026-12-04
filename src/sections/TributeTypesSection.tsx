import { motion } from 'motion/react'
import {
  EASE_CINEMATIC,
  FloatingElement,
  StaggerContainer,
  StaggerItem,
  TextReveal,
  useMotionCapability,
} from '@/animations'
import { HandDrawnHeart } from '@/components/decorative/BrandDecorations'

interface TributeTypeCard {
  id: string
  title: string
  image: string
  alt: string
  hearts: 'amor' | 'amizade' | 'desculpas' | 'none'
}

const tributeTypes: TributeTypeCard[] = [
  {
    id: 'amor-relacionamentos',
    title: 'Amor e relacionamentos',
    image: '/images/type-amor.jpg',
    alt: 'Casal apaixonado encostando as testas',
    hearts: 'amor',
  },
  {
    id: 'aniversarios',
    title: 'Aniversários',
    image: '/images/type-aniversario.jpg',
    alt: 'Bolo de aniversário com velas acesas',
    hearts: 'none',
  },
  {
    id: 'familia',
    title: 'Família',
    image: '/images/type-familia.jpg',
    alt: 'Família reunida sorrindo no sofá',
    hearts: 'none',
  },
  {
    id: 'amizade',
    title: 'Amizade',
    image: '/images/type-amizade.jpg',
    alt: 'Duas amigas se abraçando ao pôr do sol',
    hearts: 'amizade',
  },
  {
    id: 'casamento',
    title: 'Casamento',
    image: '/images/type-casamento.jpg',
    alt: 'Noivos caminhando de mãos dadas em jardim',
    hearts: 'none',
  },
  {
    id: 'pedidos-desculpas',
    title: 'Pedidos de desculpas',
    image: '/images/type-desculpas.jpg',
    alt: 'Casal se reconciliando com carinho',
    hearts: 'desculpas',
  },
]

export function TributeTypesSection() {
  const { prefersReduced } = useMotionCapability()

  return (
    <section id="tipos-homenagens" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Tipos de Homenagens']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        <StaggerContainer
          stagger={0.08}
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {tributeTypes.map((card) => (
            <StaggerItem key={card.id}>
              <motion.div
                whileHover={prefersReduced ? undefined : { y: -4 }}
                transition={{ duration: 0.25, ease: EASE_CINEMATIC }}
                className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F6E4EE] shadow-[0_14px_32px_-16px_rgba(47,25,38,0.22)] transition-shadow duration-300 hover:shadow-[0_24px_46px_-16px_rgba(225,29,122,0.28)]"
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  className="size-full object-cover object-center transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
                />

                {/* Gradiente inferior para leitura nítida */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240E1A]/85 via-[#240E1A]/20 to-transparent transition-opacity duration-300 group-hover:opacity-95"
                />

                {/* Corações desenhados sutis com leve flutuação */}
                {card.hearts === 'amor' && (
                  <>
                    <FloatingElement
                      amplitude={3}
                      rotate={6}
                      duration={5.4}
                      className="pointer-events-none absolute top-[34%] left-4"
                    >
                      <HandDrawnHeart className="size-7 -rotate-12 text-[#3B1729]/75 transition-transform duration-300 group-hover:scale-110" />
                    </FloatingElement>
                    <FloatingElement
                      amplitude={3}
                      rotate={8}
                      duration={4.8}
                      delay={0.4}
                      className="pointer-events-none absolute top-[24%] right-4"
                    >
                      <HandDrawnHeart className="size-6 rotate-12 text-[#3B1729]/75 transition-transform duration-300 group-hover:scale-110" />
                    </FloatingElement>
                  </>
                )}
                {card.hearts === 'amizade' && (
                  <FloatingElement
                    amplitude={3}
                    rotate={5}
                    duration={5.2}
                    className="pointer-events-none absolute top-3 left-3"
                  >
                    <HandDrawnHeart className="size-8 -rotate-12 text-[#3B1729]/75 transition-transform duration-300 group-hover:scale-110" />
                  </FloatingElement>
                )}
                {card.hearts === 'desculpas' && (
                  <>
                    <FloatingElement
                      amplitude={3}
                      rotate={6}
                      duration={5.0}
                      className="pointer-events-none absolute top-3 left-4"
                    >
                      <HandDrawnHeart className="size-7 -rotate-12 text-[#3B1729]/75" />
                    </FloatingElement>
                    <FloatingElement
                      amplitude={2}
                      rotate={8}
                      duration={4.4}
                      delay={0.3}
                      className="pointer-events-none absolute top-11 left-11"
                    >
                      <HandDrawnHeart className="size-5 rotate-6 text-[#3B1729]/65" />
                    </FloatingElement>
                    <FloatingElement
                      amplitude={3}
                      rotate={7}
                      duration={5.5}
                      delay={0.6}
                      className="pointer-events-none absolute top-8 right-5"
                    >
                      <HandDrawnHeart className="size-6 rotate-12 text-[#3B1729]/75" />
                    </FloatingElement>
                  </>
                )}

                <div className="absolute inset-x-4 bottom-3.5 text-center">
                  <h3 className="font-sans text-[15px] font-medium leading-tight tracking-tight text-white drop-shadow-xs transition-transform duration-300 group-hover:-translate-y-0.5 sm:text-base">
                    {card.title}
                  </h3>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
