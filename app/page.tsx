"use client"

import { HeroSection } from "@/components/sections/hero-section"
import { AboutSection } from "@/components/sections/about-section"
import { SpecializationsSection } from "@/components/sections/specializations-section"
import { WhyChooseSection } from "@/components/sections/why-choose-section"
import { CasesSection } from "@/components/sections/cases-section"
import { ReviewsSection } from "@/components/sections/reviews-section"
import { PricingSection } from "@/components/sections/pricing-section"
import { FaqSection } from "@/components/sections/faq-section"
import { ContactSection } from "@/components/sections/contact-section"
import { Footer } from "@/components/sections/footer"
import { Header } from "@/components/header"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <AboutSection />
      <SpecializationsSection />
      <WhyChooseSection />
      <CasesSection />
      <ReviewsSection />
      <PricingSection />
      <FaqSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
