import { Check } from 'lucide-react'
import {
  MagneticButton,
  SpotlightCard,
  StaggerContainer,
  StaggerItem,
  TextReveal,
} from '@/animations'
import { Button } from '@/components/ui/button'
import { getAppAuthUrl } from '@/config/env'

const plans = [
  {
    id: 'avulsa',
    name: 'Homenagem Avulsa',
    price: 'R$ 5,99',
    featured: false,
    features: [
      '1 homenagem completa',
      'Sem prazo mínimo',
      'Link exclusivo',
      'Músicas e animações',
    ],
  },
  {
    id: 'mensal',
    name: 'Plano Mensal',
    price: 'R$ 24/mês',
    featured: true,
    badge: 'Mais Escolhido',
    features: [
      'Benefícios completos',
      'Modelos exclusivos',
      'Homenagens ilimitadas',
      'Vídeos e músicas',
    ],
  },
  {
    id: 'anual',
    name: 'Plano Anual',
    price: 'R$ 288/ano',
    featured: false,
    features: [
      'Benefícios completos',
      'Acesso contínuo',
      'Músicas e animações',
      'Mostre carinho a quem ama',
    ],
  },
]

export function PricingSection() {
  return (
    <section id="planos" className="relative py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-[1220px] px-6 sm:px-10 lg:px-14">
        <TextReveal
          as="h2"
          lines={['Planos e Preços']}
          className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]"
        />

        <StaggerContainer
          stagger={0.11}
          className="mt-16 grid grid-cols-1 items-start gap-7 md:grid-cols-3 lg:mt-20 lg:gap-8"
        >
          {plans.map((plan) => (
            <StaggerItem key={plan.id} className={plan.featured ? 'md:-mt-10' : ''}>
              <SpotlightCard
                spotlightColor={
                  plan.featured ? 'rgba(225, 29, 122, 0.09)' : 'rgba(217, 164, 65, 0.08)'
                }
                className={`interactive-lift relative flex flex-col overflow-hidden rounded-2xl bg-white transition-shadow duration-300 ${
                  plan.featured
                    ? 'z-10 border-2 border-[#E11D7A] shadow-[0_24px_50px_-14px_rgba(225,29,122,0.28)] hover:shadow-[0_30px_60px_-14px_rgba(225,29,122,0.36)]'
                    : 'border border-[#F1E4EC] shadow-[0_14px_30px_-16px_rgba(47,25,38,0.12)] hover:shadow-[0_22px_42px_-16px_rgba(47,25,38,0.18)]'
                }`}
              >
                {plan.featured && (
                  <div className="relative z-10 flex h-10 items-center justify-center bg-[#E11D7A] text-center text-xs font-semibold tracking-wide text-white">
                    {plan.badge}
                  </div>
                )}

                <div className="relative z-10 flex flex-1 flex-col items-center px-7 py-8 text-center sm:px-8 sm:py-9">
                  <h3 className="font-sans text-base font-bold text-[#2F1926]">{plan.name}</h3>

                  <div className="mt-3 font-display text-[2.1rem] font-bold tracking-tight text-[#2F1926] sm:text-[2.3rem]">
                    {plan.price}
                  </div>

                  <ul className="mt-7 w-full space-y-3.5 border-t border-[#F4EAF0] pt-6 text-left text-[13.5px] text-[#594350]">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-2.5">
                        <Check className="size-4 shrink-0 text-[#C9A467]" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {plan.featured ? (
                    <MagneticButton className="mt-8 block w-full">
                      <a href={getAppAuthUrl('register')} className="block w-full">
                        <Button size="default" className="w-full text-[13px]">
                          Criar minha homenagem
                        </Button>
                      </a>
                    </MagneticButton>
                  ) : (
                    <a href={getAppAuthUrl('register')} className="mt-8 block w-full">
                      <Button size="default" className="w-full text-[13px]">
                        Criar minha homenagem
                      </Button>
                    </a>
                  )}
                </div>
              </SpotlightCard>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
