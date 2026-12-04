import { useState } from 'react'
import { Heart, Pause, Play, SkipBack, SkipForward } from 'lucide-react'

export function GalleryExamplesSection() {
  const [activeExample, setActiveExample] = useState(0)

  return (
    <section id="exemplos" className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          Galeria / Exemplos
        </h2>

        {/* Vitrine de 5 celulares de exemplos reais */}
        <div className="mt-14 flex items-center justify-center gap-2.5 sm:gap-6 lg:gap-7">
          {/* Phone 1 (Peek esquerdo) */}
          <div className="hidden w-[132px] shrink-0 rounded-[24px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 opacity-80 shadow-lg lg:block xl:w-[152px]">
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

          {/* Phone 2: Tema Floral Claro */}
          <div className="w-[96px] shrink-0 rounded-[20px] border-[3px] border-[#1A1217] bg-[#1A1217] p-0.5 shadow-xl sm:w-[162px] sm:rounded-[28px] sm:border-[4px] sm:p-1 lg:w-[182px]">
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

          {/* Phone 3 (Central Destaque): Gradiente Pêssego + Azul */}
          <div className="relative z-20 w-[144px] shrink-0 rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 shadow-[0_28px_60px_-14px_rgba(47,25,38,0.42)] sm:w-[205px] sm:rounded-[34px] sm:border-[5px] lg:w-[224px]">
            <div className="flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[23px] bg-gradient-to-b from-[#F4C89E] via-[#F7DFD8] to-[#2563EB]/85 p-3.5 text-center sm:rounded-[27px]">
              <div className="mx-auto h-2.5 w-14 rounded-full bg-[#1A1217]" />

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
          </div>

          {/* Phone 4: Tema Player Minimalista */}
          <div className="w-[96px] shrink-0 rounded-[20px] border-[3px] border-[#1A1217] bg-[#1A1217] p-0.5 shadow-xl sm:w-[162px] sm:rounded-[28px] sm:border-[4px] sm:p-1 lg:w-[182px]">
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
                  <span className="flex size-6 items-center justify-center rounded-full bg-[#3A222E] text-white">
                    <Pause className="size-3 fill-white" />
                  </span>
                  <SkipForward className="size-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Phone 5 (Peek direito escuro) */}
          <div className="hidden w-[132px] shrink-0 rounded-[24px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 opacity-85 shadow-lg lg:block xl:w-[152px]">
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
        </div>

        {/* Dots de paginação */}
        <div className="mt-9 flex items-center justify-center gap-2.5" role="tablist" aria-label="Exemplos de galeria">
          {[0, 1, 2, 3, 4].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setActiveExample(dot)}
              aria-label={`Exemplo ${dot + 1}`}
              className={`size-2 rounded-full transition-colors cursor-pointer ${
                activeExample === dot ? 'bg-[#E11D7A]' : 'bg-[#DCC7D2] hover:bg-[#C39EB1]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
