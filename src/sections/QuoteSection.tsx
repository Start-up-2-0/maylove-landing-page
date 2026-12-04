import { HandDrawnHeart, SparkleFour } from '@/components/decorative/BrandDecorations'

interface PolaroidItem {
  src: string
  alt: string
  className: string
}

const leftPolaroids: PolaroidItem[] = [
  {
    src: '/images/couple-kiss.jpg',
    alt: 'Casal em momento carinhoso',
    className:
      'relative z-10 w-[132px] lg:w-[152px] -rotate-[8deg] translate-x-6',
  },
  {
    src: '/images/type-amizade.jpg',
    alt: 'Sorrisos compartilhados ao ar livre',
    className:
      'relative z-20 -mt-3 w-[108px] lg:w-[126px] rotate-[4deg] -translate-x-8',
  },
  {
    src: '/images/couple-hero.jpg',
    alt: 'Abraço ao pôr do sol',
    className:
      'relative z-30 -mt-8 ml-16 w-[114px] lg:w-[134px] rotate-[7deg]',
  },
]

const rightPolaroids: PolaroidItem[] = [
  {
    src: '/images/type-amor.jpg',
    alt: 'Olhar apaixonado do casal',
    className:
      'relative z-10 w-[126px] lg:w-[146px] rotate-[7deg] -translate-x-6',
  },
  {
    src: '/images/type-casamento.jpg',
    alt: 'Noivos celebrando o amor',
    className:
      'relative z-20 -mt-12 ml-auto w-[102px] lg:w-[120px] rotate-[10deg]',
  },
  {
    src: '/images/couple-hero.jpg',
    alt: 'Casal sorrindo junto',
    className:
      'relative z-30 -mt-2 mr-6 w-[132px] lg:w-[152px] -rotate-[6deg]',
  },
]

export function QuoteSection() {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 lg:py-28">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-6 sm:px-10 md:grid-cols-12 lg:px-14">
        {/* Grupo Esquerdo de Polaroids */}
        <div className="relative hidden flex-col items-center md:col-span-3 md:flex">
          <HandDrawnHeart className="absolute top-12 left-0 size-5 -rotate-12 text-[#C9A467]" />
          <SparkleFour className="absolute bottom-2 left-8 size-4 text-[#D9A441]" />
          {leftPolaroids.map((item, idx) => (
            <div
              key={idx}
              className={`border border-[#F0EAEF] bg-white p-2 pb-5 shadow-[0_16px_34px_-12px_rgba(47,25,38,0.16)] ${item.className}`}
            >
              <div className="aspect-square overflow-hidden bg-[#F7EFF4]">
                <img src={item.src} alt={item.alt} className="size-full object-cover" />
              </div>
            </div>
          ))}
        </div>

        {/* Centro: Guirlanda Dourada Fina + Frase Editorial */}
        <div className="relative mx-auto flex max-w-[560px] items-center justify-center px-10 py-12 text-center md:col-span-6 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
          <svg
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

          <SparkleFour className="absolute top-3 right-14 size-4 text-[#D9A441]" />
          <HandDrawnHeart className="absolute right-8 bottom-3 size-4 rotate-12 text-[#C9A467]" />

          <h2 className="relative z-10 font-display text-[1.35rem] font-bold leading-snug text-[#2F1926] sm:text-[2rem] lg:text-[2.15rem]">
            Alguns sentimentos merecem mais do que uma simples mensagem
          </h2>
        </div>

        {/* Grupo Direito de Polaroids */}
        <div className="relative hidden flex-col items-center md:col-span-3 md:flex">
          <HandDrawnHeart className="absolute top-6 right-0 size-5 rotate-12 text-[#C9A467]" />
          {rightPolaroids.map((item, idx) => (
            <div
              key={idx}
              className={`border border-[#F0EAEF] bg-white p-2 pb-5 shadow-[0_16px_34px_-12px_rgba(47,25,38,0.16)] ${item.className}`}
            >
              <div className="aspect-square overflow-hidden bg-[#F7EFF4]">
                <img src={item.src} alt={item.alt} className="size-full object-cover" />
              </div>
            </div>
          ))}
        </div>

        {/* Versão mobile compacta das Polaroids abaixo da citação */}
        <div className="grid grid-cols-3 gap-4 pt-2 md:hidden">
          {[
            { src: '/images/couple-kiss.jpg', alt: 'Casal em momento carinhoso', rot: '-rotate-3' },
            { src: '/images/couple-hero.jpg', alt: 'Casal sorrindo junto', rot: 'rotate-2' },
            { src: '/images/type-amor.jpg', alt: 'Olhar apaixonado', rot: '-rotate-2' },
          ].map((item, idx) => (
            <div
              key={idx}
              className={`border border-[#F0EAEF] bg-white p-1.5 pb-4 shadow-md ${item.rot}`}
            >
              <div className="aspect-square overflow-hidden bg-[#F7EFF4]">
                <img src={item.src} alt={item.alt} className="size-full object-cover" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
