import { Scale, Phone, Mail, MessageCircle, Send } from "lucide-react"
import Link from "next/link"

const quickLinks = [
  { href: "#about", label: "Обо мне" },
  { href: "#specializations", label: "Услуги" },
  { href: "#cases", label: "Кейсы" },
  { href: "#pricing", label: "Цены" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacts", label: "Контакты" },
]

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <Scale className="h-7 w-7" />
              <span className="font-serif text-xl font-semibold">
                Адвокат Петров
              </span>
            </Link>
            <p className="text-primary-foreground/80 leading-relaxed mb-6 max-w-md">
              Профессиональная юридическая помощь в Туле и Тульской области. 
              Защита ваших интересов — моя главная задача.
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://wa.me/74872001234"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="WhatsApp"
              >
                <MessageCircle className="h-5 w-5" />
              </a>
              <a
                href="https://t.me/advokat_petrov"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Telegram"
              >
                <Send className="h-5 w-5" />
              </a>
              <a
                href="tel:+74872001234"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Телефон"
              >
                <Phone className="h-5 w-5" />
              </a>
              <a
                href="mailto:petrov@advokat-tula.ru"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                aria-label="Email"
              >
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Навигация</h3>
            <nav className="space-y-3">
              {quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="block text-primary-foreground/80 hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Контакты</h3>
            <div className="space-y-3 text-primary-foreground/80">
              <p>г. Тула, ул. Советская, д. 25, офис 312</p>
              <a 
                href="tel:+74872001234" 
                className="block hover:text-accent transition-colors"
              >
                +7 (4872) 00-12-34
              </a>
              <a 
                href="mailto:petrov@advokat-tula.ru" 
                className="block hover:text-accent transition-colors"
              >
                petrov@advokat-tula.ru
              </a>
              <p>Пн-Пт: 9:00 - 19:00</p>
              <p>Сб: 10:00 - 15:00</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-primary-foreground/60 text-center md:text-left">
              <p>© 2026 Адвокат Петров Сергей Владимирович</p>
              <p className="mt-1">Реестровый номер 71/1234 в реестре адвокатов Тульской области</p>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link 
                href="#" 
                className="text-primary-foreground/60 hover:text-accent transition-colors"
              >
                Политика конфиденциальности
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
