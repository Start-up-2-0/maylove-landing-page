import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import { motion } from 'motion/react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { SPRING_GENTLE, SPRING_PILL, useMotionCapability } from '@/animations'

export interface CarouselSlide {
  id: string
  label: string
  render: (isCenter: boolean) => ReactNode
}

interface PhoneCoverflowCarouselProps {
  slides: CarouselSlide[]
  initialIndex?: number
  ariaLabel: string
  dotLayoutId: string
  autoPlayMs?: number
}

function getSignedOffset(index: number, activeIndex: number, total: number): number {
  let diff = index - activeIndex
  const half = total / 2
  if (diff > half) diff -= total
  if (diff < -half) diff += total
  return diff
}

export function PhoneCoverflowCarousel({
  slides,
  initialIndex = 0,
  ariaLabel,
  dotLayoutId,
  autoPlayMs = 5500,
}: PhoneCoverflowCarouselProps) {
  const total = slides.length
  const [activeIndex, setActiveIndex] = useState(() =>
    Math.min(Math.max(initialIndex, 0), Math.max(total - 1, 0)),
  )
  const [paused, setPaused] = useState(false)
  const [viewportWidth, setViewportWidth] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth : 1280,
  )
  const { prefersReduced } = useMotionCapability()

  const prevOffsetsRef = useRef<Record<string, number>>({})
  const pointerStartX = useRef<number | null>(null)

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth)
    window.addEventListener('resize', onResize, { passive: true })
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % total)
  }, [total])

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + total) % total)
  }, [total])

  useEffect(() => {
    if (prefersReduced || paused || autoPlayMs <= 0) return
    const timer = window.setInterval(goNext, autoPlayMs)
    return () => window.clearInterval(timer)
  }, [prefersReduced, paused, autoPlayMs, goNext])

  const isMobile = viewportWidth < 640
  const isTablet = viewportWidth >= 640 && viewportWidth < 1024
  const isXl = viewportWidth >= 1280

  const getSlotStyle = (offset: number) => {
    const abs = Math.abs(offset)
    const dir = Math.sign(offset)

    if (isMobile) {
      if (abs === 0) return { x: 0, scale: 1, opacity: 1, zIndex: 30, interactive: true }
      if (abs === 1) {
        return { x: dir * 108, scale: 0.74, opacity: 0.92, zIndex: 20, interactive: true }
      }
      return { x: dir * 165, scale: 0.58, opacity: 0, zIndex: 5, interactive: false }
    }

    if (isTablet) {
      if (abs === 0) return { x: 0, scale: 1, opacity: 1, zIndex: 30, interactive: true }
      if (abs === 1) {
        return { x: dir * 182, scale: 0.8, opacity: 0.96, zIndex: 20, interactive: true }
      }
      if (abs === 2) {
        return { x: dir * 326, scale: 0.66, opacity: 0.84, zIndex: 10, interactive: true }
      }
      return { x: dir * 390, scale: 0.54, opacity: 0, zIndex: 5, interactive: false }
    }

    // Desktop (>= 1024px)
    if (abs === 0) return { x: 0, scale: 1, opacity: 1, zIndex: 30, interactive: true }
    if (abs === 1) {
      return { x: dir * 212, scale: 0.8, opacity: 0.96, zIndex: 20, interactive: true }
    }
    if (abs === 2) {
      return { x: dir * 384, scale: 0.68, opacity: 0.86, zIndex: 10, interactive: true }
    }
    return {
      x: dir * 504,
      scale: 0.54,
      opacity: isXl ? 0.55 : 0,
      zIndex: 5,
      interactive: isXl,
    }
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    }
  }

  const currentOffsets: Record<string, number> = {}
  slides.forEach((slide, index) => {
    currentOffsets[slide.id] = getSignedOffset(index, activeIndex, total)
  })

  useEffect(() => {
    prevOffsetsRef.current = currentOffsets
  })

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
      className="relative mt-12 outline-none sm:mt-14"
    >
      {/* Palco do Carrossel com suporte a swipe horizontal */}
      <div
        onPointerDown={(event) => {
          pointerStartX.current = event.clientX
        }}
        onPointerUp={(event) => {
          if (pointerStartX.current === null) return
          const delta = event.clientX - pointerStartX.current
          pointerStartX.current = null
          if (Math.abs(delta) > 42) {
            if (delta < 0) goNext()
            else goPrev()
          }
        }}
        onPointerCancel={() => {
          pointerStartX.current = null
        }}
        className="relative mx-auto flex h-[310px] w-full select-none items-center justify-center touch-pan-y sm:h-[400px] lg:h-[435px]"
      >
        {/* Botões laterais Anterior / Próximo em desktop/tablet */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide anterior"
          className="absolute left-0 z-40 hidden size-10 items-center justify-center rounded-full border border-[#EED8E4] bg-white/90 text-[#2F1926] shadow-md backdrop-blur-sm transition-[transform,border-color,color] duration-150 hover:scale-105 hover:border-[#E11D7A]/50 hover:text-[#E11D7A] active:scale-95 sm:flex lg:left-2 xl:-left-6 cursor-pointer"
        >
          <ChevronLeft className="size-5" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Próximo slide"
          className="absolute right-0 z-40 hidden size-10 items-center justify-center rounded-full border border-[#EED8E4] bg-white/90 text-[#2F1926] shadow-md backdrop-blur-sm transition-[transform,border-color,color] duration-150 hover:scale-105 hover:border-[#E11D7A]/50 hover:text-[#E11D7A] active:scale-95 sm:flex lg:right-2 xl:-right-6 cursor-pointer"
        >
          <ChevronRight className="size-5" />
        </button>

        {slides.map((slide, index) => {
          const offset = currentOffsets[slide.id]
          const prevOffset = prevOffsetsRef.current[slide.id] ?? offset
          const isWrappingAcrossEdge =
            Math.sign(prevOffset) !== Math.sign(offset) && Math.abs(prevOffset - offset) > 2
          const slot = getSlotStyle(offset)
          const isCenter = offset === 0

          return (
            <motion.div
              key={slide.id}
              data-carousel-slide={index}
              data-active={isCenter ? 'true' : 'false'}
              initial={false}
              animate={{
                x: slot.x,
                scale: slot.scale,
                opacity: slot.opacity,
              }}
              transition={
                prefersReduced || isWrappingAcrossEdge
                  ? { duration: 0 }
                  : SPRING_GENTLE
              }
              style={{
                zIndex: slot.zIndex,
                pointerEvents: slot.interactive ? 'auto' : 'none',
              }}
              onClick={() => {
                if (!isCenter && slot.interactive) {
                  setActiveIndex(index)
                }
              }}
              className={`absolute w-[152px] sm:w-[205px] lg:w-[222px] ${
                isCenter ? 'cursor-default' : 'cursor-pointer'
              }`}
            >
              <div
                className={`rounded-[26px] border-[4px] border-[#1A1217] bg-[#1A1217] p-1 transition-shadow duration-300 sm:rounded-[34px] sm:border-[5px] ${
                  isCenter
                    ? 'shadow-[0_28px_60px_-14px_rgba(47,25,38,0.45)] ring-2 ring-[#E11D7A]/40 ring-offset-2'
                    : 'shadow-xl hover:brightness-[1.03]'
                }`}
              >
                {slide.render(isCenter)}
              </div>
            </motion.div>
          )
        })}
      </div>

      {/* Controles inferiores: setas mobile + bolinhas sincronizadas */}
      <div className="mt-7 flex items-center justify-center gap-4 sm:mt-8">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide anterior"
          className="flex size-8 items-center justify-center rounded-full border border-[#EED8E4] bg-white text-[#2F1926] shadow-xs transition-colors hover:border-[#E11D7A]/50 hover:text-[#E11D7A] sm:hidden cursor-pointer"
        >
          <ChevronLeft className="size-4" />
        </button>

        <div className="flex items-center justify-center gap-2.5" role="tablist" aria-label={ariaLabel}>
          {slides.map((slide, index) => {
            const isSelected = activeIndex === index
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveIndex(index)}
                aria-label={`${slide.label} (${index + 1} de ${total})`}
                className="relative flex size-4 items-center justify-center cursor-pointer"
              >
                <span
                  className={`block size-2 rounded-full transition-colors ${
                    isSelected ? 'bg-[#E11D7A]' : 'bg-[#DCC7D2] hover:bg-[#C39EB1]'
                  }`}
                />
                {isSelected && (
                  <motion.span
                    layoutId={dotLayoutId}
                    transition={SPRING_PILL}
                    className="absolute inset-0 rounded-full border border-[#E11D7A]/45"
                  />
                )}
              </button>
            )
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Próximo slide"
          className="flex size-8 items-center justify-center rounded-full border border-[#EED8E4] bg-white text-[#2F1926] shadow-xs transition-colors hover:border-[#E11D7A]/50 hover:text-[#E11D7A] sm:hidden cursor-pointer"
        >
          <ChevronRight className="size-4" />
        </button>
      </div>
    </div>
  )
}
