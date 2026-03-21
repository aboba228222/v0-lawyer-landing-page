import { 
  Clock, 
  ShieldCheck, 
  Award, 
  Banknote, 
  FileCheck, 
  Headphones 
} from "lucide-react"

const reasons = [
  {
    icon: Clock,
    title: "15+ лет практики",
    description: "Непрерывный опыт работы в судах всех инстанций",
  },
  {
    icon: Award,
    title: "370+ успешных дел",
    description: "Доказанная эффективность в защите интересов клиентов",
  },
  {
    icon: ShieldCheck,
    title: "100% конфиденциальность",
    description: "Гарантия сохранения адвокатской тайны",
  },
  {
    icon: Banknote,
    title: "Прозрачные цены",
    description: "Без скрытых платежей и неожиданных доплат",
  },
  {
    icon: FileCheck,
    title: "Официальный статус",
    description: "Зарегистрированный адвокат с действующим удостоверением",
  },
  {
    icon: Headphones,
    title: "Всегда на связи",
    description: "Доступность 24/7 для срочных консультаций",
  },
]

export function WhyChooseSection() {
  return (
    <section className="py-20 md:py-28 bg-primary text-primary-foreground">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Преимущества
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold mt-3 mb-4">
            Почему выбирают меня
          </h2>
          <p className="text-primary-foreground/80 text-lg">
            Доверьте защиту своих интересов профессионалу
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <div 
              key={index} 
              className="flex gap-5 p-6 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
            >
              <div className="flex-shrink-0">
                <div className="w-14 h-14 rounded-full bg-accent/20 flex items-center justify-center">
                  <reason.icon className="h-7 w-7 text-accent" />
                </div>
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold mb-2">
                  {reason.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
