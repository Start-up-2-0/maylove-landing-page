import { useState } from 'react'
import { motion } from 'motion/react'
import { Heart, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from 'lucide-react'
import {
  FloatingElement,
  StaggerContainer,
  StaggerItem,
  TextReveal,
  useMotionCapability,
} from '@/animations'
import {
  PhoneCoverflowCarousel,
  type CarouselSlide,
} from '@/components/carousel/PhoneCoverflowCarousel'
import {
  GlossyHeart,
  HandDrawnHeart,
  SparkleFour,
  SwirlDoodle,
} from '@/components/decorative/BrandDecorations'

export function PersonalizationSection() {
  const [isPlayingPreview, setIsPlayingPreview] = useState(false)
  const { prefersReduced } = useMotionCapability()

  const slides: CarouselSlide[] = [
    {
      id: 'polaroid-blush',
      label: 'Álbum Polaroid',
      render: () => (
        <div className="flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FCEFF5] to-[#F9DFEC] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="my-auto w-[86%] -rotate-[4deg] border border-[#EFE6EB] bg-white p-1.5 pb-4 shadow-md">
            <img
              src="/images/couple-hero.jpg"
              alt="Álbum Polaroid do casal"
              className="aspect-square w-full object-cover"
            />
          </div>
          <p className="mb-1 font-display text-[9.5px] font-semibold text-[#2F1926]">
            Memórias em Polaroid
          </p>
        </div>
      ),
    },
    {
      id: 'envelope-carta',
      label: 'Envelope com carta',
      render: () => (
        <div className="relative flex aspect-[9/17] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FDE8F2] to-[#FCE0EE] px-3 sm:rounded-[27px]">
          <div className="mx-auto mt-2 mb-auto h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="relative my-auto w-full px-1">
            <div className="mx-auto -mb-3 w-[78%] rounded-t-md bg-white p-2.5 shadow-xs">
              <div className="h-1.5 w-12 rounded-full bg-[#EFE0E8]" />
              <div className="mt-1.5 h-1.5 w-16 rounded-full bg-[#EFE0E8]" />
              <div className="mt-1.5 h-1.5 w-10 rounded-full bg-[#EFE0E8]" />
            </div>
            <div className="relative flex h-16 items-center justify-center rounded-b-lg bg-[#F9BDD7] shadow-sm">
              <GlossyHeart className="size-5" />
            </div>
          </div>
          <div className="mt-auto mb-3 flex gap-1 text-[#C9A467]">
            <HandDrawnHeart className="size-4" />
          </div>
        </div>
      ),
    },
    {
      id: 'carta-manuscrita',
      label: 'Nossa história',
      render: () => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-[#FAF6F0] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square overflow-hidden rounded-xl border border-[#EDE3DA]">
            <img src="/images/couple-kiss.jpg" alt="Nossa história" className="size-full object-cover" />
          </div>
          <div className="space-y-1 px-1">
            <p className="font-display text-[10px] font-semibold text-[#2F1926]">
              Nossa história
            </p>
            <p className="text-[8px] leading-tight text-[#7D6472]">
              Cada instante guardado em palavras e memórias.
            </p>
          </div>
          <Heart className="mx-auto mb-1.5 size-4 fill-[#E11D7A] text-[#E11D7A]" />
        </div>
      ),
    },
    {
      id: 'buque-tulipas',
      label: 'Buquê digital',
      render: () => (
        <div className="relative flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FCE7F3] via-[#F7E8FA] to-[#FCE2EF] sm:rounded-[27px]">
          <img
            src="/images/bouquet-tulips.jpg"
            alt="Buquê de tulipas em envelope rosa"
            className="absolute inset-0 size-full object-cover object-center"
          />
          <div className="relative z-10 mx-auto mt-2.5 h-2.5 w-14 rounded-full bg-[#1A1217]" />
          <div className="relative z-10 mb-5 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold text-[#2F1926] shadow-md backdrop-blur-xs">
            Buquê digital
          </div>
        </div>
      ),
    },
    {
      id: 'trilha-dourada',
      label: 'Trilha escolhida',
      render: () => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#DFB775] via-[#EBD09E] to-[#DFB977] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square overflow-hidden rounded-xl border border-white/60 shadow-xs">
            <img src="/images/type-amizade.jpg" alt="Trilha escolhida" className="size-full object-cover" />
          </div>
          <div className="pb-1">
            <p className="text-[9.5px] font-semibold text-[#2F1926]">Trilha escolhida</p>
            <div className="mx-auto mt-2 h-1 w-4/5 rounded-full bg-[#2F1926]/20">
              <div className="h-full w-1/2 rounded-full bg-[#2F1926]" />
            </div>
            <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[#2F1926]">
              <SkipBack className="size-3.5" />
              <Pause className="size-4 fill-[#2F1926]" />
              <SkipForward className="size-3.5" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'editorial-escuro',
      label: 'Aniversário editorial',
      render: () => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#2A1D1B] to-[#3B2A26] p-3 text-center sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="rounded-xl bg-[#FAF4EF] p-2.5">
            <div className="aspect-[4/3] overflow-hidden rounded-lg">
              <img src="/images/couple-hero.jpg" alt="Aniversário editorial" className="size-full object-cover" />
            </div>
            <p className="mt-2 font-display text-[9.5px] font-semibold text-[#2F1926]">
              Aniversário
            </p>
            <div className="mx-auto mt-1.5 h-1 w-12 rounded-full bg-[#E5D5CB]" />
          </div>
          <div className="mx-auto mb-1.5 h-2.5 w-14 rounded-full border border-white/30" />
        </div>
      ),
    },
    {
      id: 'player-minimalista',
      label: 'Player acústico',
      render: () => (
        <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-[#5B504E] p-3 text-center text-white sm:rounded-[27px]">
          <div className="mx-auto mt-1 h-2 w-12 rounded-full bg-[#1A1217]" />
          <div className="aspect-square overflow-hidden rounded-xl border border-white/20">
            <img src="/images/avatar-2.jpg" alt="Player acústico" className="size-full object-cover" />
          </div>
          <div className="space-y-1">
            <p className="font-display text-[9.5px] font-semibold">Voz e violão</p>
            <div className="mx-auto flex size-7 items-center justify-center rounded-full bg-white/15">
              <Play className="size-3.5 fill-white" />
            </div>
          </div>
        </div>
      ),
    },
  ]

  return (
    <section id="experiencias" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Experiências e Personalização']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        {/* Carrossel Coverflow interativo de experiências */}
        <PhoneCoverflowCarousel
          slides={slides}
          initialIndex={3}
          ariaLabel="Carrossel de experiências e personalização"
          dotLayoutId="personalization-dot-ring"
        />

        {/* Faixa de transição com 3 tiles rosa (Álbum, Envelope, Player + Buquê) */}
        <div className="relative mx-auto mt-20 max-w-[1140px] pt-6">
          <div aria-hidden="true" className="pointer-events-none relative mb-5 flex items-center justify-center gap-16">
            <FloatingElement amplitude={3} rotate={6} duration={5.4}>
              <SwirlDoodle className="h-7 w-24 text-[#D9B69C]" />
            </FloatingElement>
            <FloatingElement amplitude={4} rotate={12} duration={4.5} delay={0.3}>
              <SparkleFour className="size-4 text-[#D9A441]" />
            </FloatingElement>
          </div>

          <StaggerContainer stagger={0.12} className="grid grid-cols-1 gap-7 sm:grid-cols-3 lg:gap-9">
            {/* Tile 1: Caderno / Álbum rosa inclinado */}
            <StaggerItem>
              <div className="group flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#FCE7F3]/85 p-6 transition-colors duration-300 hover:bg-[#FCE7F3]">
                <div className="relative w-32 -rotate-[8deg] rounded-xl border border-[#F3CEDF] bg-[#FAD7E7] p-3 shadow-[0_14px_28px_-10px_rgba(190,24,93,0.25)] transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-[3deg] group-hover:scale-[1.05]">
                  <div className="border border-[#F5E6ED] bg-white p-1.5 pb-4 shadow-xs">
                    <img
                      src="/images/couple-hero.jpg"
                      alt="Álbum de fotos"
                      className="aspect-square w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Tile 2: Envelope aberto com carta e selo de coração */}
            <StaggerItem>
              <div className="group relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#FCE7F3]/85 p-6 transition-colors duration-300 hover:bg-[#FCE7F3]">
                <FloatingElement amplitude={4} rotate={10} duration={4.8} className="absolute top-6 right-9">
                  <GlossyHeart className="size-4 rotate-12" />
                </FloatingElement>
                <div className="relative w-36">
                  <div className="mx-auto -mb-5 w-[78%] rounded-t-lg border border-[#F2E2EA] bg-white px-3 py-3.5 shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-2">
                    <div className="h-1.5 w-full rounded-full bg-[#F2E3EC]" />
                    <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-[#F2E3EC]" />
                    <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#F2E3EC]" />
                  </div>
                  <div className="relative flex h-16 items-center justify-center rounded-b-xl border border-[#F6BFD6] bg-gradient-to-b from-[#FFCEE2] to-[#F7B2CE] shadow-md transition-transform duration-300 group-hover:scale-[1.03]">
                    <GlossyHeart className="size-6" />
                  </div>
                </div>
              </div>
            </StaggerItem>

            {/* Tile 3: Widget Player Musical com Buquê de Rosas */}
            <StaggerItem>
              <div className="group relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#FCE7F3]/85 p-4 transition-colors duration-300 hover:bg-[#FCE7F3]">
                <FloatingElement amplitude={5} rotate={8} duration={5.2} delay={0.3} className="absolute right-3 bottom-9 z-20">
                  <GlossyHeart className="size-5 rotate-12" />
                </FloatingElement>
                <div className="relative z-10 w-44 rounded-2xl border border-white/80 bg-white/90 p-3 text-center shadow-[0_18px_35px_-12px_rgba(47,25,38,0.18)] backdrop-blur-sm transition-transform duration-300 group-hover:-translate-y-1">
                  <div className="mx-auto -mt-7 aspect-square w-24 overflow-hidden rounded-xl border-2 border-white bg-[#FCE7F3] shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <img
                      src="/images/bouquet-roses.jpg"
                      alt="Buquê de rosas"
                      className="size-full object-cover"
                    />
                  </div>
                  <p className="mt-2 font-display text-xs font-bold text-[#2F1926]">Nossa música</p>
                  <p className="text-[9.5px] text-[#7D6472]">
                    {isPlayingPreview ? 'Tocando agora' : 'Para sempre nós'}
                  </p>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-[#EFE2E9]">
                    <motion.div
                      animate={
                        isPlayingPreview && !prefersReduced
                          ? { width: ['35%', '85%', '35%'] }
                          : { width: '60%' }
                      }
                      transition={
                        isPlayingPreview
                          ? { duration: 4, repeat: Infinity, ease: 'easeInOut' }
                          : { duration: 0.3 }
                      }
                      className="h-full rounded-full bg-[#4A263A]"
                    />
                  </div>
                  <div className="mt-2.5 flex items-center justify-center gap-3 text-[#4A263A]">
                    <Shuffle className="size-3 text-[#9B7E8E]" />
                    <SkipBack className="size-3" />
                    <button
                      type="button"
                      onClick={() => setIsPlayingPreview((prev) => !prev)}
                      aria-label={isPlayingPreview ? 'Pausar prévia' : 'Reproduzir prévia'}
                      className="flex size-7 items-center justify-center rounded-full bg-[#4A263A] text-white transition-transform duration-150 hover:scale-110 active:scale-95 cursor-pointer"
                    >
                      {isPlayingPreview ? (
                        <Pause className="size-3 fill-white" />
                      ) : (
                        <Play className="size-3 fill-white" />
                      )}
                    </button>
                    <SkipForward className="size-3" />
                    <Repeat className="size-3 text-[#9B7E8E]" />
                  </div>
                </div>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </div>
    </section>
  )
}
