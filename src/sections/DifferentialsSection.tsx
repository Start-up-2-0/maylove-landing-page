import { Gift, HandHeart, Link2, Music2, Palette, Sparkles } from 'lucide-react'

const differentials = [
  {
    icon: Sparkles,
    title: 'Fácil de criar',
    description: 'Monte sua homenagem em poucos minutos, sem precisar saber design ou código.',
  },
  {
    icon: Palette,
    title: 'Personalização completa',
    description: 'Escolha temas, cores, fontes, sequências de fotos e textos com total liberdade.',
  },
  {
    icon: Link2,
    title: 'Link exclusivo',
    description: 'Receba um endereço único para enviar pelo WhatsApp e emocionar em qualquer celular.',
  },
  {
    icon: HandHeart,
    title: 'Pedido e emoções',
    description: 'Perfeito para declarações, pedidos de namoro ou casamento e datas especiais.',
  },
  {
    icon: Gift,
    title: 'Brindes digitais',
    description: 'Adicione envelopes interativos, cartas, buquês virtuais e álbuns personalizados.',
  },
  {
    icon: Music2,
    title: 'Músicas e animações',
    description: 'Trilhas sonoras especiais e efeitos visuais suaves para envolver quem recebe.',
  },
]

export function DifferentialsSection() {
  return (
    <section className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1260px] px-6 sm:px-10 lg:px-14">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          Diferenciais
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {differentials.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="interactive-lift flex flex-col items-center rounded-2xl border border-[#F3E6ED] bg-white px-7 py-8 text-center shadow-[0_14px_30px_-16px_rgba(47,25,38,0.12)] sm:py-9"
              >
                <div className="flex size-13 items-center justify-center rounded-full bg-[#FBF1DC] text-[#C88E2B]">
                  <Icon className="size-6" />
                </div>
                <h3 className="mt-5 font-sans text-base font-bold text-[#2F1926]">
                  {item.title}
                </h3>
                <p className="mt-2.5 max-w-[280px] text-[13.5px] leading-relaxed text-[#6E5664]">
                  {item.description}
                </p>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
