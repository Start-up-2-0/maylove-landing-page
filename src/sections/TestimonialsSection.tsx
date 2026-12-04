import { useState } from 'react'
import { GoldenStar } from '@/components/decorative/BrandDecorations'

const testimonials = [
  {
    id: 'camila',
    name: 'Camila R.',
    avatar: '/images/avatar-1.jpg',
    quote:
      'Preparei uma homenagem para o nosso aniversário de namoro em poucos minutos. Ele se emocionou muito ao abrir o link.',
    featured: false,
  },
  {
    id: 'julia',
    name: 'Júlia M.',
    avatar: '/images/avatar-2.jpg',
    quote:
      'A experiência com envelope, cartas e música transformou o meu pedido em uma memória que vamos guardar para sempre.',
    featured: true,
  },
  {
    id: 'rafael',
    name: 'Rafael S.',
    avatar: '/images/avatar-3.jpg',
    quote:
      'Muito fácil de personalizar pelo celular. Adicionei nossas fotos, escolhi a trilha sonora e ficou impecável.',
    featured: false,
  },
]

export function TestimonialsSection() {
  const [activeDot, setActiveDot] = useState(0)

  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1280px] px-6 sm:px-10 lg:px-14">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          Depoimentos
        </h2>

        <div className="mt-20 grid grid-cols-1 items-center gap-12 md:grid-cols-3 md:gap-8 lg:gap-10">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-2xl border border-[#F2E4EC] bg-white px-7 pt-14 pb-8 text-center transition-all sm:px-8 ${
                item.featured
                  ? 'z-10 shadow-[0_22px_48px_-14px_rgba(47,25,38,0.16)] md:scale-[1.04]'
                  : 'shadow-[0_14px_30px_-16px_rgba(47,25,38,0.1)] md:opacity-95'
              }`}
            >
              {/* Avatar sobreposto no topo central */}
              <div className="absolute -top-10 left-1/2 -translate-x-1/2">
                <div
                  className={`overflow-hidden rounded-full border-4 border-white shadow-md ${
                    item.featured ? 'size-[84px]' : 'size-[72px]'
                  }`}
                >
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="size-full scale-105 object-cover"
                  />
                </div>
              </div>

              {/* Estrelas douradas nos cantos superiores conforme a referência */}
              {item.featured ? (
                <>
                  <GoldenStar className="absolute -top-3 left-5 size-8 -rotate-12" />
                  <GoldenStar className="absolute top-3 right-4 size-4 rotate-12" />
                </>
              ) : (
                <GoldenStar
                  className={`absolute top-3 size-5 ${
                    item.id === 'camila' ? 'right-5 rotate-12' : 'left-5 -rotate-12'
                  }`}
                />
              )}

              <p className="text-[13.5px] leading-relaxed text-[#5F4856] sm:text-sm">
                {item.quote}
              </p>

              <div
                aria-hidden="true"
                className="mt-4 font-display text-3xl font-bold leading-none text-[#E11D7A]"
              >
                ”
              </div>
            </div>
          ))}
        </div>

        {/* Dots de paginação */}
        <div className="mt-10 flex items-center justify-center gap-2.5" role="tablist" aria-label="Depoimentos">
          {[0, 1, 2, 3, 4].map((dot) => (
            <button
              key={dot}
              type="button"
              onClick={() => setActiveDot(dot)}
              aria-label={`Depoimento ${dot + 1}`}
              className={`size-2 rounded-full transition-colors cursor-pointer ${
                activeDot === dot ? 'bg-[#E11D7A]' : 'bg-[#DCC7D2] hover:bg-[#C39EB1]'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
