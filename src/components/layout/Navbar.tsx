import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { MagneticButton, TRANSITION_BASE, useMotionCapability } from '@/animations'
import { BrandLogo } from '@/components/brand/BrandLogo'
import { Button } from '@/components/ui/button'
import { getAppAuthUrl } from '@/config/env'
import { EASE_OUT_EXPO } from '@/lib/motion'

const navLinks = [
  { href: '#como-funciona', label: 'Como funciona' },
  { href: '#tipos-homenagens', label: 'Tipos de homenagens' },
  { href: '#exemplos', label: 'Exemplos' },
  { href: '#planos', label: 'Planos' },
  { href: '#faq', label: 'FAQ' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const { prefersReduced } = useMotionCapability()

  useEffect(() => {
    if (!mobileOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <motion.header
      initial={prefersReduced ? false : { opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={TRANSITION_BASE}
      className="translucent-chrome sticky top-0 z-40 border-b border-border/40"
    >
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-6 py-4 sm:px-10 lg:px-14">
        <a
          href="#"
          className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.02]"
        >
          <BrandLogo className="h-8 sm:h-9" />
        </a>

        <nav aria-label="Navegação principal" className="hidden items-center gap-8 lg:flex xl:gap-10">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link-animated text-sm font-medium text-[#4A3342] transition-colors duration-150 hover:text-primary focus-visible:text-primary"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a href={getAppAuthUrl('login')}>
            <Button variant="outline" size="sm" className="h-9 px-6">
              Entrar
            </Button>
          </a>
          <MagneticButton>
            <a href={getAppAuthUrl('register')}>
              <Button size="sm" className="h-9 px-6">
                Criar minha homenagem
              </Button>
            </a>
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          className="inline-flex size-10 items-center justify-center rounded-full border border-border bg-white/90 text-foreground transition-[transform,background-color] duration-150 ease-[cubic-bezier(0.23,1,0.32,1)] active:scale-[0.96] lg:hidden cursor-pointer"
        >
          {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: EASE_OUT_EXPO }}
            className="overflow-hidden border-t border-border/60 bg-background/95 lg:hidden"
          >
            <div className="space-y-3 px-6 py-5">
              <nav aria-label="Navegação móvel" className="flex flex-col gap-3">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="text-sm font-medium text-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
              <div className="flex flex-col gap-2.5 pt-2">
                <a href={getAppAuthUrl('login')} className="block">
                  <Button variant="outline" className="w-full">
                    Entrar
                  </Button>
                </a>
                <a href={getAppAuthUrl('register')} className="block">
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
