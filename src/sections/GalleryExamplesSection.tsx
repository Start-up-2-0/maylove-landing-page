import { useState } from 'react'
import { motion } from 'motion/react'
import { Heart, Pause, Play, SkipBack, SkipForward } from 'lucide-react'
import {
  EASE_CINEMATIC,
  SPRING_PILL,
  StaggerContainer,
  StaggerItem,
  TextReveal,
  useMotionCapability,
} from '@/animations'

export function GalleryExamplesSection() {
  const [activeExample, setActiveExample] = useState(0)
  const [playingTrack, setPlayingTrack] = useState(true)
  const { prefersReduced } = useMotionCapability()

  return (
    <section id="exemplos" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Galeria / Exemplos']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        {/* Vitrine de 5 celulares de exemplos reais */}
        <StaggerContainer
          stagger={0.09}
          className="mt-14 flex items-center justify-center gap-2.5 sm:gap-6 lg:gap-7"
        >
          {/* Phone 1 (Peek esquerdo) */}
          <StaggerItem className="hidden lg:block">
            <div
              onClick={() => setActiveExample(1)}
              className={`w-[132px] shrink-0 cursor-pointer rounded-[24px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 opacity-80 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:opacity-100 xl:w-[152px] ${
                activeExample === 1 ? 'opacity-100 ring-2 ring-[#E11D7A]/60 ring-offset-2' : ''
              }`}
            >
              <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[18px] bg-[#FFF5F8] p-2.5 text-center">
                <div className="mx-auto h-2 w-8 rounded-full bg-[#1A1217]" />
                <div className="aspect-square overflow-hidden rounded-xl">
                  <img src="/images/type-amizade.jpg" alt="" className="size-full object-cover" />
                </div>
                <div className="space-y-1 pb-2">
                  <div className="mx-auto h-1.5 w-14 rounded-full bg-[#4A263A]/30" />
                  <div className="mx-auto h-1 w-10 rounded-full bg-[#4A263A]/15" />
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Phone 2: Tema Floral Claro */}
          <StaggerItem>
            <div
              onClick={() => setActiveExample(2)}
              className={`w-[96px] shrink-0 cursor-pointer rounded-[20px] border-[3px] border-[#1A1217] bg-[#1A1217] p-0.5 shadow-xl transition-transform duration-300 hover:-translate-y-1.5 sm:w-[162px] sm:rounded-[28px] sm:border-[4px] sm:p-1 lg:w-[182px] ${
                activeExample === 2 ? 'ring-2 ring-[#E11D7A]/60 ring-offset-2' : ''
              }`}
            >
              <div className="flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FFF4F8] via-white to-[#FCECF3] p-3 text-center sm:rounded-[22px]">
                <div className="mx-auto h-2 w-10 rounded-full bg-[#1A1217]" />
                <div className="aspect-square w-full overflow-hidden rounded-xl border border-[#F3DCE7] shadow-xs">
                  <img src="/images/couple-hero.jpg" alt="Exemplo declaração" className="size-full object-cover" />
                </div>
                <div className="space-y-1">
                  <p className="font-display text-[9.5px] font-bold text-[#2F1926]">
                    Com todo meu amor
                  </p>
                  <p className="text-[7.5px] leading-tight text-[#7D6472]">
                    Para lembrar sempre do nosso começo.
                  </p>
                </div>
                <Heart className="mb-1 size-4 fill-[#E11D7A] text-[#E11D7A]" />
              </div>
            </div>
          </StaggerItem>

          {/* Phone 3 (Central Destaque): Gradiente Pêssego + Azul */}
          <StaggerItem>
            <motion.div
              whileHover={prefersReduced ? undefined : { y: -6, scale: 1.02 }}
              transition={{ duration: 0.3, ease: EASE_CINEMATIC }}
              onClick={() => setActiveExample(0)}
              className={`relative z-20 w-[144px] shrink-0 cursor-pointer rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 shadow-[0_28px_60px_-14px_rgba(47,25,38,0.42)] sm:w-[205px] sm:rounded-[34px] sm:border-[5px] lg:w-[224px] ${
                activeExample === 0 ? 'ring-2 ring-[#E11D7A]/40 ring-offset-2' : ''
              }`}
            >
              <div className="flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[23px] bg-gradient-to-b from-[#F4C89E] via-[#F7DFD8] to-[#2563EB]/85 p-3.5 text-center sm:rounded-[27px]">
                <div className="mx-auto h-2.5 w-14 rounded-full bg-[#1A1217]" />

                <p className="font-display text-[11px] font-bold leading-tight text-[#2F1926]">
                  Nosso álbum especial
                </p>

                <div className="aspect-square w-full overflow-hidden rounded-2xl border-2 border-white/80 shadow-md">
                  <img
                    src="/images/type-amor.jpg"
                    alt="Exemplo casal"
                    className="size-full object-cover transition-transform duration-500 hover:scale-105"
                  />
                </div>

                <div className="space-y-1 pb-2 text-white">
                  <p className="text-[9px] font-medium leading-snug drop-shadow-xs">
                    Cada sorriso ao seu lado vira memória eterna.
                  </p>
                </div>
              </div>
            </motion.div>
          </StaggerItem>

          {/* Phone 4: Tema Player Minimalista */}
          <StaggerItem>
            <div
              onClick={() => setActiveExample(3)}
              className={`w-[96px] shrink-0 cursor-pointer rounded-[20px] border-[3px] border-[#1A1217] bg-[#1A1217] p-0.5 shadow-xl transition-transform duration-300 hover:-translate-y-1.5 sm:w-[162px] sm:rounded-[28px] sm:border-[4px] sm:p-1 lg:w-[182px] ${
                activeExample === 3 ? 'ring-2 ring-[#E11D7A]/60 ring-offset-2' : ''
              }`}
            >
              <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#EDE6E3] via-[#F7F3F1] to-[#E6DEDC] p-3 text-center sm:rounded-[22px]">
                <div className="mx-auto h-2 w-10 rounded-full bg-[#1A1217]" />
                <div className="aspect-square w-full overflow-hidden rounded-xl shadow-xs">
                  <img src="/images/avatar-1.jpg" alt="Exemplo música" className="size-full object-cover" />
                </div>
                <div>
                  <p className="font-display text-[9px] font-bold text-[#2F1926]">Nossa trilha</p>
                  <div className="mt-2 h-1 w-full rounded-full bg-[#D5C9C4]">
                    <div className="h-full w-2/5 rounded-full bg-[#3A222E]" />
                  </div>
                  <div className="mt-2.5 flex items-center justify-center gap-2.5 text-[#3A222E]">
                    <SkipBack className="size-3" />
                    <button
                      type="button"
                      onClick={(event) => {
                        event.stopPropagation()
                        setPlayingTrack((prev) => !prev)
                      }}
                      aria-label={playingTrack ? 'Pausar exemplo' : 'Reproduzir exemplo'}
                      className="flex size-6 items-center justify-center rounded-full bg-[#3A222E] text-white transition-transform hover:scale-110 cursor-pointer"
                    >
                      {playingTrack ? (
                        <Pause className="size-3 fill-white" />
                      ) : (
                        <Play className="size-3 fill-white" />
                      )}
                    </button>
                    <SkipForward className="size-3" />
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>

          {/* Phone 5 (Peek direito escuro) */}
          <StaggerItem className="hidden lg:block">
            <div
              onClick={() => setActiveExample(4)}
              className={`w-[132px] shrink-0 cursor-pointer rounded-[24px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 opacity-85 shadow-lg transition-all duration-300 hover:-translate-y-1.5 hover:opacity-100 xl:w-[152px] ${
                activeExample === 4 ? 'opacity-100 ring-2 ring-[#E11D7A]/60 ring-offset-2' : ''
              }`}
            >
              <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[18px] bg-[#2D1F1D] p-2.5 text-center text-white">
                <div className="mx-auto h-2 w-8 rounded-full bg-[#1A1217]" />
                <div className="aspect-square overflow-hidden rounded-xl">
                  <img src="/images/type-casamento.jpg" alt="" className="size-full object-cover" />
                </div>
                <div className="pb-2">
                  <div className="mx-auto flex size-6 items-center justify-center rounded-full bg-[#D9A441]/30">
                    <Play className="size-3 fill-white text-white" />
                  </div>
                </div>
              </div>
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Dots de paginação animados */}
        <div className="mt-9 flex items-center justify-center gap-2.5" role="tablist" aria-label="Exemplos de galeria">
          {[0, 1, 2, 3, 4].map((dot) => {
            const isSelected = activeExample === dot
            return (
              <button
                key={dot}
                type="button"
                onClick={() => setActiveExample(dot)}
                aria-label={`Exemplo ${dot + 1}`}
                className="relative flex size-4 items-center justify-center cursor-pointer"
              >
                <span
                  className={`block size-2 rounded-full transition-colors ${
                    isSelected ? 'bg-[#E11D7A]' : 'bg-[#DCC7D2] hover:bg-[#C39EB1]'
                  }`}
                />
                {isSelected && (
                  <motion.span
                    layoutId="gallery-dot-ring"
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
