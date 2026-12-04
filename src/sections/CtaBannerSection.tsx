import { Button } from '@/components/ui/button'
import { getAppAuthUrl } from '@/config/env'

export function CtaBannerSection() {
  return (
    <section className="relative pt-4 pb-24 sm:pt-8 sm:pb-28 lg:pb-32">
      <div className="mx-auto max-w-[1020px] px-6 sm:px-10">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-r from-[#1D4ED8] via-[#8B2FC9] to-[#E11D7A] px-6 py-12 text-center text-white shadow-[0_24px_50px_-16px_rgba(29,78,216,0.35)] sm:px-12 sm:py-16">
          <h2 className="mx-auto max-w-lg font-display text-2xl font-bold leading-snug sm:text-[2rem]">
            O próximo momento especial pode começar aqui
          </h2>
          <div className="mt-7">
            <a href={getAppAuthUrl('register')}>
              <Button
                size="lg"
                className="h-12 bg-white px-8 text-[15px] font-bold text-[#2F1926] shadow-md hover:bg-[#FFF8FB]"
              >
                Criar minha homenagem
              </Button>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
