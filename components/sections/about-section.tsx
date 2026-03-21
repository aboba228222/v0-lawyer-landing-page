import Image from "next/image"
import { CheckCircle } from "lucide-react"

const values = [
  "Честность и прозрачность в работе",
  "Полная конфиденциальность",
  "Индивидуальный подход к каждому делу",
  "Нацеленность на результат",
]

export function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <div className="relative">
            <div className="relative aspect-[4/5] rounded-lg overflow-hidden shadow-2xl">
              <Image
                src="/images/lawyer-portrait.jpg"
                alt="Адвокат Сергей Владимирович Петров"
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 400px"
              />
            </div>
            {/* Decorative Element */}
            <div className="absolute -bottom-6 -right-6 w-32 h-32 border-4 border-accent rounded-lg -z-10 hidden md:block" />
          </div>

          {/* Content */}
          <div>
            <span className="text-accent font-medium text-sm uppercase tracking-wider">
              Коротко обо мне
            </span>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-6">
              Сергей Владимирович Петров
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed text-lg">
              <p>
                Более 15 лет я защищаю интересы граждан и бизнеса в судах Тулы и 
                Тульской области. Мой опыт включает успешное ведение сложнейших 
                уголовных дел, семейных споров и коммерческих конфликтов.
              </p>
              <p>
                Я убеждён, что каждый человек заслуживает качественной юридической 
                помощи. Моя миссия — обеспечить вам надёжную правовую защиту, 
                основанную на глубоком знании законодательства и многолетней практике.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 space-y-3">
              {values.map((value, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0" />
                  <span className="text-foreground font-medium">{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
