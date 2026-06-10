import { useEffect } from 'react'
import HeroSection from '@/components/sections/HeroSection'
import StatsSection from '@/components/sections/StatsSection'
import AboutSection from '@/components/sections/AboutSection'
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection'
import TestimonialsSection from '@/components/sections/TestimonialsSection'
import CTASection from '@/components/sections/CTASection'
import ContactSection from '@/components/sections/ContactSection'

export default function HomePage() {
  useEffect(() => {
    document.title = 'Garage Sica Vevey | Expert Automobile à Vevey, Suisse'
  }, [])

  return (
    <>
      <HeroSection />
      <StatsSection />
      <AboutSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <CTASection />
      <ContactSection />
    </>
  )
}
