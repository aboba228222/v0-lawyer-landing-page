import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Phone, Shield, Award, CheckCircle } from "lucide-react"

import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image - Law Office Interior */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/law-office-bg.jpg"
          alt="Интерьер юридического кабинета"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#001F3F]/90 via-[#001F3F]/60 to-[#001F3F]/20" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10 pt-20">
        <div className="max-w-3xl">
          {/* Credentials Badge */}
          <div className="flex items-center gap-2 mb-6">
            <Badge variant="outline" className="bg-white/10 border-white/20 text-white backdrop-blur-sm px-4 py-1.5">
              <Shield className="h-4 w-4 mr-2 text-accent" />
              Член Адвокатской палаты Тульской области
            </Badge>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 text-balance">
            Ваш адвокат в Туле — защита ваших интересов
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8 max-w-2xl">
            Стаж более 15 лет. Специализация: уголовные дела, семейное право, 
            недвижимость, защита бизнеса
          </p>

          {/* Trust Indicators */}
          <div className="flex flex-wrap gap-4 mb-10">
            <div className="flex items-center gap-2 text-white/80">
              <Award className="h-5 w-5 text-accent" />
              <span className="text-sm">Реестровый номер 71/1234</span>
            </div>
            <div className="flex items-center gap-2 text-white/80">
              <CheckCircle className="h-5 w-5 text-accent" />
              <span className="text-sm">{">"} 350 выигранных дел</span>
            </div>
          </div>

          {/* CTA Button */}
          <Link href="#contacts">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/85 text-accent-foreground text-lg px-9 py-7 h-auto font-semibold rounded-lg transition-all duration-300 ease-out shadow-lg hover:shadow-xl hover:scale-105 inline-flex items-center justify-center gap-3"
            >
              <Phone className="h-6 w-6" />
              Получить консультацию
            </Button>
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}
