import { MotionConfig } from 'motion/react'
import { Navbar } from '@/components/layout/Navbar'
import { Footer } from '@/components/layout/Footer'
import { HeroSection } from '@/sections/HeroSection'
import { QuoteSection } from '@/sections/QuoteSection'
import { HowItWorksSection } from '@/sections/HowItWorksSection'
import { TributeTypesSection } from '@/sections/TributeTypesSection'
import { PersonalizationSection } from '@/sections/PersonalizationSection'
import { GalleryExamplesSection } from '@/sections/GalleryExamplesSection'
import { DifferentialsSection } from '@/sections/DifferentialsSection'
import { PricingSection } from '@/sections/PricingSection'
import { TestimonialsSection } from '@/sections/TestimonialsSection'
import { FaqSection } from '@/sections/FaqSection'
import { CtaBannerSection } from '@/sections/CtaBannerSection'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FFF8FB] text-foreground">
        <Navbar />
        <main>
          <HeroSection />
          <QuoteSection />
          <HowItWorksSection />
          <TributeTypesSection />
          <PersonalizationSection />
          <GalleryExamplesSection />
          <DifferentialsSection />
          <PricingSection />
          <TestimonialsSection />
          <FaqSection />
          <CtaBannerSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
