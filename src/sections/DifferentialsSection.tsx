import { Gift, HandHeart, Link2, Music2, Palette, Sparkles } from 'lucide-react'
import {
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '@/animations'

const differentials = [
  {
    icon: Sparkles,
    title: 'Fácil de criar',
    description: 'Monte sua homenagem em poucos minutos, sem precisar saber design ou código.',
  },
  {
    icon: Palette,
    title: 'Personalização completa',
    description: 'Ajuste temas, textos, cores, fontes, fotos e músicas do seu jeito.',
  },
  {
    icon: Link2,
    title: 'Link exclusivo',
    description: 'Compartilhe um endereço único para abrir direto no celular ou computador.',
  },
  {
    icon: HandHeart,
    title: 'Pedido e emoções',
    description: 'Ideal para declarações, pedidos especiais, surpresas e datas marcantes.',
  },
  {
    icon: Gift,
    title: 'Brindes digitais',
    description: 'Combine cartas interativas, buquês virtuais, envelopes e álbuns de memórias.',
  },
  {
    icon: Music2,
    title: 'Músicas e animações',
    description: 'Escolha a trilha sonora perfeita e efeitos delicados para emocionar na abertura.',
  },
]

export function DifferentialsSection() {
  return (
    <section id="diferenciais" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Diferenciais']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        <StaggerContainer
          stagger={0.075}
          className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7"
        >
          {differentials.map((item) => {
            const Icon = item.icon
            return (
              <StaggerItem key={item.title}>
                <SpotlightCard
                  spotlightColor="rgba(225, 29, 122, 0.08)"
                  className="group interactive-lift flex h-full flex-col items-center rounded-2xl border border-[#F3E6ED] bg-white px-7 py-8 text-center shadow-[0_14px_30px_-16px_rgba(47,25,38,0.12)] transition-shadow duration-300 hover:shadow-[0_22px_44px_-16px_rgba(225,29,122,0.16)] sm:py-9"
                >
                  <div className="relative z-10 flex size-13 items-center justify-center rounded-full bg-[#FBF1DC] text-[#C88E2B] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-3">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="relative z-10 mt-5 font-sans text-base font-bold text-[#2F1926]">
                    {item.title}
                  </h3>
                  <p className="relative z-10 mt-2.5 max-w-[280px] text-[13.5px] leading-relaxed text-[#6E5664]">
                    {item.description}
                  </p>
                </SpotlightCard>
              </StaggerItem>
            )
          })}
        </StaggerContainer>
      </div>
    </section>
  )
}
