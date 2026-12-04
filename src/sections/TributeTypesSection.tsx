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
  return (
    <section id="tipos-homenagens" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          Tipos de Homenagens
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
          {tributeTypes.map((card) => (
            <div
              key={card.id}
              className="group relative aspect-[16/10] overflow-hidden rounded-2xl bg-[#F6E4EE] shadow-[0_14px_32px_-16px_rgba(47,25,38,0.22)]"
            >
              <img
                src={card.image}
                alt={card.alt}
                className="size-full object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.04]"
              />

              {/* Gradiente inferior para leitura nítida */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#240E1A]/85 via-[#240E1A]/20 to-transparent"
              />

              {/* Corações desenhados sutis idênticos à referência */}
              {card.hearts === 'amor' && (
                <>
                  <HandDrawnHeart className="pointer-events-none absolute top-[34%] left-4 size-7 -rotate-12 text-[#3B1729]/75" />
                  <HandDrawnHeart className="pointer-events-none absolute top-[24%] right-4 size-6 rotate-12 text-[#3B1729]/75" />
                </>
              )}
              {card.hearts === 'amizade' && (
                <HandDrawnHeart className="pointer-events-none absolute top-3 left-3 size-8 -rotate-12 text-[#3B1729]/75" />
              )}
              {card.hearts === 'desculpas' && (
                <>
                  <HandDrawnHeart className="pointer-events-none absolute top-3 left-4 size-7 -rotate-12 text-[#3B1729]/75" />
                  <HandDrawnHeart className="pointer-events-none absolute top-11 left-11 size-5 rotate-6 text-[#3B1729]/65" />
                  <HandDrawnHeart className="pointer-events-none absolute top-8 right-5 size-6 rotate-12 text-[#3B1729]/75" />
                </>
              )}

              <div className="absolute inset-x-4 bottom-3.5 text-center">
                <h3 className="font-sans text-[15px] font-medium leading-tight tracking-tight text-white drop-shadow-xs sm:text-base">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
