import { useState } from 'react'
import { Heart, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import { TextReveal } from '@/animations'
import {
  PhoneCoverflowCarousel,
  type CarouselSlide,
} from '@/components/carousel/PhoneCoverflowCarousel'

export function GalleryExamplesSection() {
  const [playingTrack, setPlayingTrack] = useState(true)

  const slides: CarouselSlide[] = [
    {
      id: 'amizade-suave',
      label: 'Exemplo Amizade',
      render: () => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-[#FFF5F8] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square overflow-hidden rounded-xl border border-[#F3DCE7]">
            <img src="/images/type-amizade.jpg" alt="Exemplo amizade" className="size-full object-cover" />
          </div>
          <div className="space-y-1 pb-2">
            <p className="font-display text-[10px] font-bold text-[#2F1926]">Melhores momentos</p>
            <p className="text-[7.5px] leading-tight text-[#7D6472]">
              Amizade que o tempo só fortalece.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'floral-claro',
      label: 'Exemplo Declaração',
      render: () => (
        <div className="flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FFF4F8] via-white to-[#FCECF3] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#F3DCE7] shadow-xs">
            <img src="/images/couple-hero.jpg" alt="Exemplo declaração" className="size-full object-cover" />
          </div>
          <div className="space-y-1">
            <p className="font-display text-[10px] font-bold text-[#2F1926]">
              Com todo meu amor
            </p>
            <p className="text-[8px] leading-tight text-[#7D6472]">
              Para lembrar sempre do nosso começo.
            </p>
          </div>
          <Heart className="mb-1.5 size-4 fill-[#E11D7A] text-[#E11D7A]" />
        </div>
      ),
    },
    {
      id: 'album-especial',
      label: 'Nosso álbum especial',
      render: () => (
        <div className="flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#F4C89E] via-[#F7DFD8] to-[#2563EB]/85 p-3.5 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2.5 w-14 rounded-full bg-[#1A1217]" />

          <p className="font-display text-[11px] font-bold leading-tight text-[#2F1926]">
            Nosso álbum especial
          </p>

          <div className="aspect-square w-full overflow-hidden rounded-2xl border-2 border-white/80 shadow-md">
            <img
              src="/images/type-amor.jpg"
              alt="Exemplo casal"
              className="size-full object-cover"
            />
          </div>

          <div className="space-y-1 pb-2 text-white">
            <p className="text-[9px] font-medium leading-snug drop-shadow-xs">
              Cada sorriso ao seu lado vira memória eterna.
            </p>
          </div>
        </div>
      ),
    },
    {
      id: 'trilha-minimalista',
      label: 'Nossa trilha',
      render: (isCenter) => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#EDE6E3] via-[#F7F3F1] to-[#E6DEDC] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square w-full overflow-hidden rounded-xl shadow-xs">
            <img src="/images/avatar-1.jpg" alt="Exemplo música" className="size-full object-cover" />
          </div>
          <div className="pb-1">
            <p className="font-display text-[10px] font-bold text-[#2F1926]">Nossa trilha</p>
            <div className="mt-2 h-1 w-full rounded-full bg-[#D5C9C4]">
              <div className="h-full w-2/5 rounded-full bg-[#3A222E]" />
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[#3A222E]">
              <SkipBack className="size-3.5" />
              <button
                type="button"
                tabIndex={isCenter ? 0 : -1}
                onClick={(event) => {
                  event.stopPropagation()
                  setPlayingTrack((prev) => !prev)
                }}
                aria-label={playingTrack ? 'Pausar exemplo' : 'Reproduzir exemplo'}
                className="flex size-7 items-center justify-center rounded-full bg-[#3A222E] text-white transition-transform hover:scale-110 cursor-pointer"
              >
                {playingTrack ? (
                  <Pause className="size-3.5 fill-white" />
                ) : (
                  <Play className="size-3.5 fill-white" />
                )}
              </button>
              <SkipForward className="size-3.5" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'casamento-classico',
      label: 'Exemplo Casamento',
      render: () => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-[#2D1F1D] p-3 text-center text-white sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square overflow-hidden rounded-xl border border-white/15">
            <img src="/images/type-casamento.jpg" alt="Exemplo casamento" className="size-full object-cover" />
          </div>
          <div className="space-y-1.5 pb-1">
            <p className="font-display text-[10px] font-semibold">Nosso grande dia</p>
            <div className="mx-auto flex size-7 items-center justify-center rounded-full bg-[#D9A441]/30">
              <Play className="size-3.5 fill-white text-white" />
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section id="exemplos" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Galeria / Exemplos']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        {/* Carrossel Coverflow interativo de exemplos */}
        <PhoneCoverflowCarousel
          slides={slides}
          initialIndex={2}
          ariaLabel="Carrossel de exemplos da galeria"
          dotLayoutId="gallery-dot-ring"
        />
      </div>
    </section>
  )
}
