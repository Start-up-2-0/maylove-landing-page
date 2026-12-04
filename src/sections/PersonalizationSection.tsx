import { useState } from 'react'
import { Heart, Pause, Play, Repeat, Shuffle, SkipBack, SkipForward } from 'lucide-react'
import {
  GlossyHeart,
  HandDrawnHeart,
  SparkleFour,
  SwirlDoodle,
} from '@/components/decorative/BrandDecorations'

export function PersonalizationSection() {
  const [activeDot, setActiveDot] = useState(0)

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-14">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          Experiências e Personalização
        </h2>

        {/* Vitrine horizontal de smartphones (com iPhone central em destaque) */}
        <div className="mt-14 flex items-center justify-center gap-2.5 sm:gap-5 lg:gap-7">
          {/* Card lateral esquerdo suavizado (desktop) */}
          <div className="hidden w-[112px] shrink-0 overflow-hidden rounded-[22px] border border-[#EFE2EA] bg-[#FCEFF5] p-2 opacity-55 shadow-sm xl:block">
            <div className="aspect-[9/16] overflow-hidden rounded-[16px] bg-white p-1.5">
              <div className="mt-4 rotate-[-4deg] border border-[#EFE6EB] bg-white p-1 pb-3 shadow-xs">
                <img
                  src="/images/couple-hero.jpg"
                  alt=""
                  className="aspect-square w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Phone 2: Envelope com carta aberta */}
          <div className="hidden w-[144px] shrink-0 rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 shadow-xl md:block lg:w-[158px]">
            <div className="relative flex aspect-[9/17] flex-col items-center justify-center overflow-hidden rounded-[20px] bg-gradient-to-b from-[#FDE8F2] to-[#FCE0EE] px-2.5">
              <div className="mx-auto mb-auto mt-1.5 h-2 w-10 rounded-full bg-[#1A1217]" />
              <div className="relative my-auto w-full">
                <div className="mx-auto mb-[-10px] w-[76%] rounded-t-md bg-white p-2 shadow-xs">
                  <div className="h-1 w-10 rounded-full bg-[#EFE0E8]" />
                  <div className="mt-1 h-1 w-12 rounded-full bg-[#EFE0E8]" />
                  <div className="mt-1 h-1 w-8 rounded-full bg-[#EFE0E8]" />
                </div>
                <div className="relative flex h-14 items-center justify-center rounded-b-lg bg-[#F9BDD7] shadow-sm">
                  <GlossyHeart className="size-4" />
                </div>
              </div>
              <div className="mt-auto mb-2 flex gap-1 text-[#C9A467]">
                <HandDrawnHeart className="size-3.5" />
              </div>
            </div>
          </div>

          {/* Phone 3: Foto casal + Carta manuscrita */}
          <div className="w-[96px] shrink-0 rounded-[20px] border-[3px] border-[#1A1217] bg-[#1A1217] p-0.5 shadow-xl sm:w-[156px] sm:rounded-[28px] sm:border-[4px] sm:p-1 lg:w-[170px]">
            <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[18px] bg-[#FAF6F0] p-2.5 text-center sm:rounded-[22px]">
              <div className="mx-auto h-2 w-10 rounded-full bg-[#1A1217]" />
              <div className="aspect-square overflow-hidden rounded-xl border border-[#EDE3DA]">
                <img src="/images/couple-kiss.jpg" alt="" className="size-full object-cover" />
              </div>
              <div className="space-y-1 px-1">
                <p className="font-display text-[9px] font-semibold text-[#2F1926]">
                  Nossa história
                </p>
                <p className="text-[7.5px] leading-tight text-[#7D6472]">
                  Cada instante guardado em palavras e memórias.
                </p>
              </div>
              <Heart className="mx-auto mb-1 size-3.5 fill-[#E11D7A] text-[#E11D7A]" />
            </div>
          </div>

          {/* Phone 4 (Destaque Central): Buquê de Tulipas + Pill "Buquê digital" */}
          <div className="relative z-20 w-[144px] shrink-0 rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 shadow-[0_28px_60px_-14px_rgba(47,25,38,0.42)] sm:w-[205px] sm:rounded-[34px] sm:border-[5px] lg:w-[222px]">
            <div className="relative flex aspect-[9/17] flex-col items-center justify-between overflow-hidden rounded-[23px] bg-gradient-to-b from-[#FCE7F3] via-[#F7E8FA] to-[#FCE2EF] sm:rounded-[27px]">
              <img
                src="/images/bouquet-tulips.jpg"
                alt="Buquê de tulipas em envelope rosa"
                className="absolute inset-0 size-full object-cover object-center"
              />
              <div className="relative z-10 mx-auto mt-2 h-2.5 w-14 rounded-full bg-[#1A1217]" />
              <div className="relative z-10 mb-5 rounded-full bg-white/95 px-3.5 py-1.5 text-[10px] font-semibold text-[#2F1926] shadow-md backdrop-blur-xs">
                Buquê digital
              </div>
            </div>
          </div>

          {/* Phone 5: Tema Dourado com Player Musical */}
          <div className="w-[96px] shrink-0 rounded-[20px] border-[3px] border-[#1A1217] bg-[#1A1217] p-0.5 shadow-xl sm:w-[156px] sm:rounded-[28px] sm:border-[4px] sm:p-1 lg:w-[170px]">
            <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[18px] bg-gradient-to-b from-[#DFB775] via-[#EBD09E] to-[#DFB977] p-2.5 text-center sm:rounded-[22px]">
              <div className="mx-auto h-2 w-10 rounded-full bg-[#1A1217]" />
              <div className="aspect-square overflow-hidden rounded-xl border border-white/60 shadow-xs">
                <img src="/images/type-amizade.jpg" alt="" className="size-full object-cover" />
              </div>
              <div>
                <p className="text-[8.5px] font-semibold text-[#2F1926]">Trilha escolhida</p>
                <div className="mx-auto mt-1.5 h-1 w-4/5 rounded-full bg-[#2F1926]/20">
                  <div className="h-full w-1/2 rounded-full bg-[#2F1926]" />
                </div>
                <div className="mt-2 flex items-center justify-center gap-2 text-[#2F1926]">
                  <SkipBack className="size-3" />
                  <Pause className="size-3.5 fill-[#2F1926]" />
                  <SkipForward className="size-3" />
                </div>
              </div>
            </div>
          </div>

          {/* Phone 6: Tema Editorial Escuro */}
          <div className="hidden w-[144px] shrink-0 rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 shadow-xl md:block lg:w-[158px]">
            <div className="flex aspect-[9/17] flex-col justify-between overflow-hidden rounded-[20px] bg-gradient-to-b from-[#2A1D1B] to-[#3B2A26] p-2.5 text-center">
              <div className="mx-auto h-2 w-10 rounded-full bg-[#1A1217]" />
              <div className="rounded-xl bg-[#FAF4EF] p-2">
                <div className="aspect-[4/3] overflow-hidden rounded-lg">
                  <img src="/images/couple-hero.jpg" alt="" className="size-full object-cover" />
                </div>
                <p className="mt-1.5 font-display text-[8px] font-semibold text-[#2F1926]">
                  Aniversário
                </p>
                <div className="mx-auto mt-1 h-1 w-10 rounded-full bg-[#E5D5CB]" />
              </div>
              <div className="mx-auto mb-1 h-2.5 w-12 rounded-full border border-white/30" />
            </div>
          </div>

          {/* Card lateral direito suavizado (desktop) */}
          <div className="hidden w-[112px] shrink-0 overflow-hidden rounded-[22px] border border-[#EFE2EA] bg-[#665A58] p-2 opacity-50 shadow-sm xl:block">
            <div className="flex aspect-[9/16] flex-col justify-between rounded-[16px] bg-[#5B504E] p-2 text-center text-white">
              <div className="mt-2 aspect-square overflow-hidden rounded-lg">
                <img src="/images/avatar-2.jpg" alt="" className="size-full object-cover" />
              </div>
              <div className="mb-2 flex justify-center">
                <Play className="size-4 fill-white" />
              </div>
            </div>
          </div>
        </div>

        {/* Dots de paginação */}
        <div className="mt-9 flex items-center justify-center gap-2.5" role="tablist" aria-label="Páginas de experiência">
          {[0, 1, 2, 3, 4].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setActiveDot(dot)}
              aria-label={`Visualizar estilo ${dot + 1}`}
              className={`size-2 rounded-full transition-colors cursor-pointer ${
                activeDot === dot ? 'bg-[#E11D7A]' : 'bg-[#DCC7D2] hover:bg-[#C39EB1]'
              }`}
            />
          ))}
        </div>

        {/* Faixa de transição com 3 tiles rosa (Álbum, Envelope, Player + Buquê) */}
        <div className="relative mx-auto mt-20 max-w-[1140px] pt-6">
          {/* Rabiscos delicados acima */}
          <div aria-hidden="true" className="pointer-events-none relative mb-5 flex items-center justify-center gap-16">
            <SwirlDoodle className="h-7 w-24 text-[#D9B69C]" />
            <SparkleFour className="size-4 text-[#D9A441]" />
          </div>

          <div className="grid grid-cols-1 gap-7 sm:grid-cols-3 lg:gap-9">
            {/* Tile 1: Caderno / Álbum rosa inclinado */}
            <div className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#FCE7F3]/85 p-6">
              <div className="relative w-32 -rotate-[8deg] rounded-xl border border-[#F3CEDF] bg-[#FAD7E7] p-3 shadow-[0_14px_28px_-10px_rgba(190,24,93,0.25)]">
                <div className="border border-[#F5E6ED] bg-white p-1.5 pb-4 shadow-xs">
                  <img
                    src="/images/couple-hero.jpg"
                    alt="Álbum de fotos"
                    className="aspect-square w-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Tile 2: Envelope aberto com carta e selo de coração */}
            <div className="relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#FCE7F3]/85 p-6">
              <GlossyHeart className="absolute top-6 right-9 size-4 rotate-12" />
              <div className="relative w-36">
                <div className="mx-auto -mb-5 w-[78%] rounded-t-lg border border-[#F2E2EA] bg-white px-3 py-3.5 shadow-xs">
                  <div className="h-1.5 w-full rounded-full bg-[#F2E3EC]" />
                  <div className="mt-1.5 h-1.5 w-4/5 rounded-full bg-[#F2E3EC]" />
                  <div className="mt-1.5 h-1.5 w-3/4 rounded-full bg-[#F2E3EC]" />
                </div>
                <div className="relative flex h-16 items-center justify-center rounded-b-xl border border-[#F6BFD6] bg-gradient-to-b from-[#FFCEE2] to-[#F7B2CE] shadow-md">
                  <GlossyHeart className="size-6" />
                </div>
              </div>
            </div>

            {/* Tile 3: Widget Player Musical com Buquê de Rosas */}
            <div className="relative flex aspect-[4/3] items-center justify-center rounded-2xl bg-[#FCE7F3]/85 p-4">
              <GlossyHeart className="absolute right-3 bottom-9 z-20 size-5 rotate-12" />
              <div className="relative z-10 w-44 rounded-2xl border border-white/80 bg-white/90 p-3 text-center shadow-[0_18px_35px_-12px_rgba(47,25,38,0.18)] backdrop-blur-sm">
                <div className="mx-auto -mt-7 aspect-square w-24 overflow-hidden rounded-xl border-2 border-white bg-[#FCE7F3] shadow-sm">
                  <img
                    src="/images/bouquet-roses.jpg"
                    alt="Buquê de rosas"
                    className="size-full object-cover"
                  />
                </div>
                <p className="mt-2 font-display text-xs font-bold text-[#2F1926]">Nossa música</p>
                <p className="text-[9.5px] text-[#7D6472]">Para sempre nós</p>
                <div className="mt-2 h-1 w-full rounded-full bg-[#EFE2E9]">
                  <div className="h-full w-3/5 rounded-full bg-[#4A263A]" />
                </div>
                <div className="mt-2.5 flex items-center justify-center gap-3 text-[#4A263A]">
                  <Shuffle className="size-3 text-[#9B7E8E]" />
                  <SkipBack className="size-3" />
                  <span className="flex size-7 items-center justify-center rounded-full bg-[#4A263A] text-white">
                    <Play className="size-3 fill-white" />
                  </span>
                  <SkipForward className="size-3" />
                  <Repeat className="size-3 text-[#9B7E8E]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
