import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { MagneticButton, SPRING_PILL, TRANSITION_BASE, useMotionCapability } from '@/animations'
import { BrandLogo } from '@/components/brand/BrandLogo'
import { Button } from '@/components/ui/button'
import { getAppAuthUrl } from '@/config/env'
import { EASE_OUT_EXPO } from '@/lib/motion'

// Ordem idêntica à sequência real das sections na página.
const navLinks = [
  { id: 'inicio', label: 'Início' },
  { id: 'sobre', label: 'Sobre' },
  { id: 'como-funciona', label: 'Como funciona' },
  { id: 'tipos-homenagens', label: 'Tipos' },
  { id: 'experiencias', label: 'Experiências' },
  { id: 'exemplos', label: 'Exemplos' },
  { id: 'diferenciais', label: 'Diferenciais' },
  { id: 'planos', label: 'Planos' },
  { id: 'depoimentos', label: 'Depoimentos' },
  { id: 'faq', label: 'FAQ' },
  { id: 'comecar', label: 'Começar' },
]

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const update = () => {
      // Linha de referência logo abaixo do menu fixo.
      const line = window.innerHeight * 0.3
      let current = ids[0]
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // No final da página, força a última section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1]
      }
      setActive(current)
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [ids])

  return active
}

const sectionIds = navLinks.map((link) => link.id)

function scrollToSection(id: string, delay = 0) {
  const run = () => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    window.history.replaceState(null, '', `#${id}`)
  }
  if (delay > 0) window.setTimeout(run, delay)
  else run()
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { prefersReduced } = useMotionCapability()
  const active = useActiveSection(sectionIds)

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={TRANSITION_BASE}
      className="glass-nav sticky top-0 z-40"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between gap-4 px-6 py-3.5 sm:px-10 lg:px-14">
        <a
          href="#inicio"
          aria-label="MayLov — voltar ao início"
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandLogo className="h-8 sm:h-9" />
        </a>

        <nav
          aria-label="Navegação principal"
          className="hidden items-center gap-0.5 xl:flex"
        >
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'true' : undefined}
                className={`relative rounded-full px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 ${isActive ? 'text-[#BE185D]' : 'text-[#4A3342] hover:text-primary'
                  }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={SPRING_PILL}
                    className="absolute inset-0 rounded-full bg-white/60 shadow-[inset_0_0_0_1px_rgba(225,29,122,0.18),0_4px_14px_-6px_rgba(225,29,122,0.3)]"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            )
          })}
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <a href={getAppAuthUrl('login')}>
            <Button variant="outline" size="sm" className="h-9 px-5">
              Entrar
            </Button>
          </a>
          <MagneticButton>
            <a href={getAppAuthUrl('register')}>
              <Button size="sm" className="h-9 px-5">
                Criar Conta
              </Button>
            </a>
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-controls="mobile-nav"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex size-10 items-center justify-center rounded-full border border-white/70 bg-white/55 text-foreground backdrop-blur-md transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] hover:bg-white/80 active:scale-[0.96] xl:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.26, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-white/60 xl:hidden"
          >
            <div className="max-h-[calc(100vh-72px)] space-y-3 overflow-y-auto px-6 py-5 sm:px-10">
              <nav aria-label="Navegação móvel" className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
                {navLinks.map((link) => {
                  const isActive = active === link.id
                  return (
                    <a
                      key={link.id}
                      href={`#${link.id}`}
                      onClick={(event) => {
                        event.preventDefault()
                        setMobileOpen(false)
                        // Aguarda o menu terminar de fechar para a altura da página estabilizar.
                        scrollToSection(link.id, 340)
                      }}
                      aria-current={isActive ? 'true' : undefined}
                      className={`rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors ${isActive
                          ? 'bg-white/70 text-[#BE185D] shadow-[inset_0_0_0_1px_rgba(225,29,122,0.18)]'
                          : 'text-foreground hover:bg-white/50 hover:text-primary'
                        }`}
                    >
                      {link.label}
                    </a>
                  )
                })}
              </nav>
              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <a href={getAppAuthUrl('login')} className="block sm:flex-1">
                  <Button variant="outline" className="w-full">
                    Entrar
                  </Button>
                </a>
                <a href={getAppAuthUrl('register')} className="block sm:flex-1">
                  <Button className="w-full">Criar minha homenagem</Button>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
