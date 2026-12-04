import { ArrowRight, Camera, Heart, Music2, Play, Send, Sparkles, UploadCloud } from 'lucide-react'
import { GlossyHeart, SparkleFour } from '@/components/decorative/BrandDecorations'

const musicRows = [
  {
    title: 'Declaração de amor',
    subtitle: 'Trilha romântica',
    thumb: '/images/couple-hero.jpg',
    active: true,
  },
  {
    title: 'Pedido de namoro',
    subtitle: 'Melodia suave',
    thumb: '/images/couple-kiss.jpg',
    active: false,
  },
  {
    title: 'Aniversário',
    subtitle: 'Piano acústico',
    thumb: '/images/type-aniversario.jpg',
    active: false,
  },
  {
    title: 'Casamento',
    subtitle: 'Cordas clássicas',
    thumb: '/images/type-casamento.jpg',
    active: false,
  },
]

const photoThumbs = [
  { label: 'Galeria', src: '/images/couple-hero.jpg', active: true },
  { label: 'Fotos', src: '/images/couple-kiss.jpg', active: false },
  { label: 'Capa', src: '/images/type-amor.jpg', active: false },
  { label: 'Música', src: '/images/type-casamento.jpg', active: false },
]

export function HowItWorksSection() {
  return (
    <section id="como-funciona" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1340px] px-6 sm:px-10 lg:px-14">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          Como Funciona
        </h2>

        <div className="mt-14 grid grid-cols-1 items-center gap-12 lg:mt-16 lg:grid-cols-[1fr_auto_1fr_auto_1fr] lg:gap-7">
          {/* Passo 1: Escolha o momento */}
          <div className="flex flex-col items-center text-center">
            <h3 className="mb-8 font-display text-xl font-semibold text-[#2F1926]">
              1. Escolha o momento
            </h3>

            <div className="relative flex w-full max-w-[320px] items-center justify-center py-4">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-2 bottom-2 rounded-full bg-[#FCE7F3]/80"
              />
              <div className="absolute -top-2 right-1 z-20 flex items-center gap-1">
                <GlossyHeart className="size-9 -rotate-12" />
                <span className="flex size-9 items-center justify-center rounded-full bg-[#FFE066] text-lg shadow-md">
                  😍
                </span>
              </div>

              <div className="relative z-10 w-full rounded-2xl border border-[#F2E4EC] bg-white p-5 text-left shadow-[0_18px_40px_-14px_rgba(47,25,38,0.14)]">
                <div className="mb-3.5 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#2F1926]">Músicas</span>
                  <Music2 className="size-4 text-[#E11D7A]" />
                </div>
                <div className="space-y-3">
                  {musicRows.map((row) => (
                    <div
                      key={row.title}
                      className={`flex items-center justify-between rounded-xl px-2.5 py-2 ${
                        row.active ? 'bg-[#FFF0F7]' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="size-8 shrink-0 overflow-hidden rounded-md bg-[#FCE7F3]">
                          <img src={row.thumb} alt="" className="size-full object-cover" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-[#2F1926]">
                            {row.title}
                          </p>
                          <p className="truncate text-[10px] text-[#7D6472]">{row.subtitle}</p>
                        </div>
                      </div>
                      {row.active ? (
                        <Heart className="size-4 shrink-0 fill-[#E11D7A] text-[#E11D7A]" />
                      ) : (
                        <Play className="size-3.5 shrink-0 text-[#B69CA9]" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="hidden justify-center lg:flex" aria-hidden="true">
            <ArrowRight className="size-6 text-[#9B7E8E]" />
          </div>

          {/* Passo 2: Personalize sua homenagem */}
          <div className="flex flex-col items-center text-center">
            <h3 className="mb-8 font-display text-xl font-semibold text-[#2F1926]">
              2. Personalize sua homenagem
            </h3>

            <div className="relative flex w-full max-w-[320px] items-center justify-center py-4">
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-2 bottom-2 rounded-full bg-[#FCE7F3]/80"
              />

              <div className="absolute -top-2 right-2 z-20 flex items-center gap-1.5">
                <span className="flex size-8 items-center justify-center rounded-full bg-[#FBCFE8] text-[#BE185D] shadow-sm">
                  <Sparkles className="size-4" />
                </span>
                <span className="flex size-8 items-center justify-center rounded-lg bg-[#E8B4B8] text-white shadow-sm">
                  <Camera className="size-4" />
                </span>
              </div>

              <div className="relative z-10 w-full rounded-2xl border border-[#F2E4EC] bg-white p-5 text-left shadow-[0_18px_40px_-14px_rgba(47,25,38,0.14)]">
                <p className="mb-4 text-xs font-bold text-[#2F1926]">Fotos</p>

                <div className="grid grid-cols-4 gap-2.5 text-center">
                  {photoThumbs.map((thumb) => (
                    <div key={thumb.label} className="flex flex-col items-center gap-1.5">
                      <div
                        className={`size-11 overflow-hidden rounded-full border-2 ${
                          thumb.active ? 'border-[#E11D7A]' : 'border-[#F2E4EC]'
                        }`}
                      >
                        <img src={thumb.src} alt="" className="size-full object-cover" />
                      </div>
                      <span className="text-[10px] text-[#7D6472]">{thumb.label}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-5 flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E2CCD8] bg-[#FFF9FB] py-6 text-center">
                  <UploadCloud className="size-5 text-[#9B7E8E]" />
                  <span className="mt-2 text-[11px] font-medium text-[#6E5664]">
                    Upload de fotos
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="hidden justify-center lg:flex" aria-hidden="true">
            <ArrowRight className="size-6 text-[#9B7E8E]" />
          </div>

          {/* Passo 3: Compartilhe com quem você ama */}
          <div className="flex flex-col items-center text-center">
            <h3 className="mb-8 font-display text-xl font-semibold text-[#2F1926]">
              3. Compartilhe com quem você ama
            </h3>

            <div className="relative flex w-full max-w-[320px] items-center justify-center py-4">
              <div
                aria-hidden="true"
                className="absolute inset-x-3 top-2 bottom-2 rounded-full bg-[#FCE7F3]/80"
              />

              <SparkleFour className="absolute top-6 right-7 z-20 size-4 text-[#D9A441]" />
              <div className="absolute top-[42%] right-3 z-20 flex size-9 items-center justify-center rounded-xl bg-[#E11D7A] text-white shadow-md">
                <Heart className="size-4 fill-white" />
              </div>

              <div className="relative z-10 w-[152px] rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 shadow-[0_22px_45px_-14px_rgba(26,18,23,0.4)]">
                <div className="overflow-hidden rounded-[21px] bg-white">
                  <div className="mx-auto mt-1.5 mb-1 h-2 w-11 rounded-full bg-[#1A1217]" />
                  <div className="aspect-[3/4] overflow-hidden p-1.5">
                    <img
                      src="/images/couple-hero.jpg"
                      alt="Prévia compartilhada"
                      className="size-full rounded-xl object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-1 inset-x-3 z-30 flex items-center justify-between gap-2 rounded-full border border-[#F0E2EA] bg-white px-3 py-2 shadow-[0_14px_30px_-10px_rgba(47,25,38,0.2)]">
                <div className="flex min-w-0 items-center gap-2.5">
                  <img
                    src="/images/avatar-1.jpg"
                    alt=""
                    className="size-7 shrink-0 rounded-full object-cover"
                  />
                  <span className="truncate text-[11px] font-medium text-[#6E5664]">
                    Enviar homenagem...
                  </span>
                </div>
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#E11D7A] text-white">
                  <Send className="size-3.5" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
