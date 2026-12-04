import { Instagram, Mail, Share2, Heart } from 'lucide-react'
import { Reveal } from '@/animations'
import { BrandLogo } from '@/components/brand/BrandLogo'
import { getAppAuthUrl } from '@/config/env'

export function Footer() {
  return (
    <footer className="bg-[#321727] text-white">
      <Reveal y={16} className="mx-auto max-w-[1380px] px-6 pt-16 pb-10 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Coluna Esquerda: Logo branca + descrição + redes sociais */}
          <div className="md:col-span-6">
            <div className="dark flex items-center">
              <BrandLogo className="h-8" />
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/75">
              Crie homenagens digitais únicas com fotos, músicas, mensagens e animações para emocionar
              quem você ama.
            </p>
            <div className="mt-5 flex items-center gap-2.5">
              {[
                { label: 'Instagram', icon: Instagram, href: '#exemplos' },
                { label: 'Compartilhar', icon: Share2, href: '#como-funciona' },
                { label: 'Homenagens', icon: Heart, href: '#tipos-homenagens' },
                { label: 'Contato', icon: Mail, href: getAppAuthUrl('register') },
              ].map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="flex size-8 items-center justify-center rounded-full bg-white text-[#321727] transition-[transform,background-color] duration-200 hover:-translate-y-0.5 hover:scale-105 hover:bg-[#FCE7F3] active:scale-95"
                  >
                    <Icon className="size-4" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Coluna Links */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wide text-white">Links</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/75">
              <li>
                <a
                  href="#como-funciona"
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Como funciona
                </a>
              </li>
              <li>
                <a
                  href="#tipos-homenagens"
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Tipos de homenagens
                </a>
              </li>
              <li>
                <a
                  href="#exemplos"
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Exemplos
                </a>
              </li>
              <li>
                <a
                  href="#planos"
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Planos
                </a>
              </li>
            </ul>
          </div>

          {/* Coluna Planos / Suporte */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wide text-white">Planos</h3>
            <ul className="mt-4 space-y-2.5 text-xs text-white/75">
              <li>
                <a
                  href={getAppAuthUrl('register')}
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Homenagem Avulsa
                </a>
              </li>
              <li>
                <a
                  href={getAppAuthUrl('register')}
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Assinatura Mensal
                </a>
              </li>
              <li>
                <a
                  href={getAppAuthUrl('login')}
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  Entrar na conta
                </a>
              </li>
              <li>
                <a
                  href="#faq"
                  className="inline-block transition-[color,transform] duration-150 hover:translate-x-0.5 hover:text-white"
                >
                  FAQ
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-white/60 sm:flex-row">
          <span>© 2026 MayLov. Transforme sentimentos em experiências inesquecíveis.</span>
          <span>Direitos reservados</span>
        </div>
      </Reveal>
    </footer>
  )
}
