import { motion } from 'motion/react'
import { Heart } from 'lucide-react'
import {
  GlossyHeart,
  GoldenStar,
  HandDrawnHeart,
  SparkleFour,
} from '@/components/decorative/BrandDecorations'
import { Button } from '@/components/ui/button'
import { getAppAuthUrl } from '@/config/env'
import { EASE_OUT_EXPO, SPRING_CRITICALLY_DAMPED } from '@/lib/motion'

export function HeroSection() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-20 sm:pb-28 lg:pt-24 lg:pb-32">
      <div className="mx-auto grid max-w-[1380px] items-center gap-14 px-6 sm:px-10 lg:grid-cols-12 lg:gap-12 lg:px-14">
        {/* Coluna Esquerda: Headline + Subtítulo + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_CRITICALLY_DAMPED}
          className="relative z-10 lg:col-span-6"
        >
          <h1 className="font-display text-[2.75rem] font-bold leading-[1.06] tracking-[-0.025em] text-[#2F1926] sm:text-[3.65rem] lg:text-[4.2rem] xl:text-[4.5rem]">
            Transforme
            <br />
            sentimentos
            <br />
            em experiências
            <br />
            inesquecíveis
          </h1>

          <p className="mt-6 max-w-[490px] text-base leading-relaxed text-[#654E5B] sm:text-[18px]">
            Crie homenagens digitais únicas com fotos, músicas, mensagens e animações.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a href={getAppAuthUrl('register')}>
              <Button size="lg" className="h-12 px-7 text-[15px]">
                Criar minha homenagem
              </Button>
            </a>
            <a href="#exemplos">
              <Button variant="outline" size="lg" className="h-12 px-7 text-[15px]">
                Ver exemplos
              </Button>
            </a>
          </div>
        </motion.div>

        {/* Coluna Direita: Colagem Caderno Espiral + Polaroids + Envelope + iPhone + Corações & Estrelas */}
        <motion.div
          initial={{ opacity: 0, y: 16, scale: 0.985 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.48, ease: EASE_OUT_EXPO }}
          className="relative mx-auto flex w-full max-w-[560px] items-center justify-center py-6 lg:col-span-6 lg:max-w-none lg:justify-end"
        >
          {/* Mancha orgânica rosa suave ao fundo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2 rounded-[46%_54%_48%_52%/52%_44%_56%_48%] bg-gradient-to-br from-[#FCE7F3] via-[#FDF2F8] to-[#FBEAF2] opacity-90"
          />

          <div className="relative h-[410px] w-full max-w-[540px] sm:h-[470px]">
            {/* Decorações flutuantes ao redor */}
            <HandDrawnHeart className="absolute top-3 left-14 size-5 -rotate-12 text-[#E11D7A]/25" />
            <GoldenStar className="absolute top-8 left-[31%] z-20 size-8 -rotate-12" />
            <GlossyHeart className="absolute top-[22%] left-[12%] z-20 size-10 -rotate-[18deg]" />
            <GoldenStar className="absolute top-4 right-2 z-30 size-12 rotate-12" />
            <GlossyHeart className="absolute top-[33%] right-1 z-30 size-11 rotate-[14deg]" />
            <GlossyHeart className="absolute top-[52%] right-3 z-30 size-6 rotate-[20deg]" />
            <GoldenStar className="absolute right-[10%] bottom-10 z-20 size-6 rotate-6" />
            <GoldenStar className="absolute bottom-4 left-[4%] z-30 size-10 -rotate-12" />
            <SparkleFour className="absolute top-[16%] right-[14%] z-20 size-4 text-[#D9A441]/60" />

            {/* Caderno espiral branco com duas fotos Polaroid */}
            <div className="absolute top-6 right-5 z-10 w-[275px] rotate-[6deg] rounded-r-2xl rounded-l-md border border-[#EDE3E9] bg-white p-5 pl-8 shadow-[0_24px_56px_-15px_rgba(47,25,38,0.18)] sm:w-[325px]">
              {/* Argolas da espiral à esquerda */}
              <div
                aria-hidden="true"
                className="absolute top-4 bottom-4 -left-2 flex flex-col justify-between"
              >
                {Array.from({ length: 15 }).map((_, i) => (
                  <span
                    key={i}
                    className="h-2.5 w-4 rounded-full border-2 border-[#B9AFB5] bg-[#EFEAED]"
                  />
                ))}
              </div>

              {/* Polaroid superior */}
              <div className="relative z-10 ml-2 w-[155px] -rotate-[4deg] border border-[#F0EAEF] bg-white p-2 pb-5 shadow-md sm:w-[184px]">
                <div className="aspect-[4/3] overflow-hidden bg-[#F7EFF4]">
                  <img
                    src="/images/couple-hero.jpg"
                    alt="Casal sorrindo ao pôr do sol"
                    className="size-full object-cover"
                  />
                </div>
              </div>

              {/* Polaroid inferior direita */}
              <div className="relative z-10 -mt-5 ml-auto mr-1 w-[148px] rotate-[7deg] border border-[#F0EAEF] bg-white p-2 pb-5 shadow-md sm:w-[174px]">
                <div className="aspect-[4/3] overflow-hidden bg-[#F7EFF4]">
                  <img
                    src="/images/couple-kiss.jpg"
                    alt="Momento romântico do casal"
                    className="size-full object-cover"
                  />
                </div>
              </div>

              {/* Envelope rosa claro sobreposto à base do caderno */}
              <div className="relative z-20 -mt-11 ml-2 w-[196px] -rotate-[9deg] sm:w-[228px]">
                <div className="relative overflow-hidden rounded-xl border border-[#F5C5D9] bg-gradient-to-b from-[#FFDCEB] to-[#F9BDD7] pt-8 pb-5 shadow-[0_14px_28px_-10px_rgba(190,24,93,0.28)]">
                  {/* Carta branca saindo do topo */}
                  <div className="mx-3.5 -mt-6 mb-2 rounded-t-md border border-[#F5E6ED] bg-white px-3 py-3 shadow-xs">
                    <div className="h-1.5 w-16 rounded-full bg-[#F3DCE7]" />
                    <div className="mt-1.5 h-1.5 w-24 rounded-full bg-[#F7EBF1]" />
                  </div>
                  {/* Dobras triangulares do envelope */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 border-t border-[#F3B0CE]/80 bg-gradient-to-tr from-[#F7B2D0] via-[#FFCFE4] to-[#FBD1E4] opacity-90"
                    style={{ clipPath: 'polygon(0 100%, 50% 18%, 100% 100%)' }}
                  />
                  {/* Selo coração magenta */}
                  <div className="relative z-10 mx-auto -mt-3 flex size-9 items-center justify-center">
                    <GlossyHeart className="size-8" />
                  </div>
                </div>
              </div>
            </div>

            {/* Mockup iPhone inclinado sobre o canto inferior esquerdo */}
            <div className="absolute bottom-3 left-6 z-20 w-[178px] -rotate-[8deg] rounded-[30px] border-[5px] border-[#1A1217] bg-[#1A1217] p-1 shadow-[0_28px_55px_-14px_rgba(26,18,23,0.45)] sm:left-8 sm:w-[205px]">
              <div className="relative overflow-hidden rounded-[23px] bg-gradient-to-b from-[#FFF5F9] via-[#FFF9FB] to-[#FCE7F3] px-3.5 pt-4 pb-4 text-center">
                <div className="mx-auto mb-2.5 h-2.5 w-14 rounded-full bg-[#1A1217]" />

                <div className="mx-auto aspect-[4/4.2] w-full overflow-hidden rounded-xl border-2 border-white shadow-sm">
                  <img
                    src="/images/couple-hero.jpg"
                    alt="Prévia de homenagem no celular"
                    className="size-full object-cover"
                  />
                </div>

                <p className="mt-3 font-display text-xs font-bold leading-tight text-[#2F1926]">
                  Para sempre nós dois
                </p>
                <p className="mt-1 line-clamp-2 text-[9px] leading-snug text-[#735A68]">
                  Cada momento ao seu lado merece ser guardado para sempre.
                </p>

                <div className="mt-3 inline-flex items-center justify-center gap-1 rounded-full bg-[#E11D7A] px-3.5 py-1.5 text-[8.5px] font-semibold text-white shadow-xs">
                  <Heart className="size-2.5 fill-white" />
                  <span>Abrir homenagem</span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
