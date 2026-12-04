import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowDown, ArrowUp } from 'lucide-react'
import { EASE_OUT_EXPO } from '@/lib/motion'

const faqs = [
  {
    question: 'Como funciona a criação da homenagem?',
    answer:
      'Você escolhe o tipo de ocasião ou modelo pronto, adiciona suas fotos, escreve sua carta ou mensagem, seleciona uma música e acompanha tudo em tempo real no preview antes de publicar.',
  },
  {
    question: 'Posso montar e ver o resultado antes de pagar?',
    answer:
      'Sim. A criação e a pré-visualização são gratuitas. Você só realiza o pagamento avulso (R$ 5,99) ou escolhe um plano quando decidir publicar e liberar o link.',
  },
  {
    question: 'Quem recebe o link precisa instalar algo ou criar conta?',
    answer:
      'Não. O presente abre direto no navegador de qualquer celular ou computador através de um link exclusivo (maylove.com.br/h/...).',
  },
  {
    question: 'Posso proteger a homenagem com senha?',
    answer:
      'Sim. Nas configurações de privacidade você pode definir uma senha personalizada ou data de expiração para que apenas quem você quiser acesse a página.',
  },
  {
    question: 'Quais formas de pagamento estão disponíveis?',
    answer:
      'Os pagamentos avulsos e assinaturas são processados via Mercado Pago com confirmação rápida para liberar sua publicação na hora.',
  },
]

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section id="faq" className="relative pt-20 pb-12 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
      <div className="mx-auto max-w-[1020px] px-6 sm:px-10">
        <h2 className="text-center font-display text-3xl font-bold text-[#2F1926] sm:text-4xl lg:text-[2.5rem]">
          FAQ
        </h2>

        <div className="mt-12 flex flex-col gap-4">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-2xl border border-[#F2E4EC] bg-white shadow-[0_10px_24px_-14px_rgba(47,25,38,0.12)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-4.5 text-left transition-colors hover:bg-[#FFF9FB] cursor-pointer sm:px-7 sm:py-5"
                >
                  <span className="font-sans text-[15px] font-bold text-[#2F1926] sm:text-base">
                    {item.question}
                  </span>
                  <span className="flex size-8.5 shrink-0 items-center justify-center rounded-full bg-[#E11D7A] text-white shadow-xs transition-transform">
                    {isOpen ? <ArrowUp className="size-4" /> : <ArrowDown className="size-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
                      className="overflow-hidden"
                    >
                      <p className="border-t border-[#F6EBF1] px-5 pt-3 pb-4 text-sm leading-relaxed text-[#6E5664] sm:px-6">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
