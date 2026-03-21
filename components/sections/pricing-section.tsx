import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check, ArrowRight } from "lucide-react"
import Link from "next/link"

const pricingOptions = [
  {
    title: "Консультация",
    price: "3 000 ₽",
    description: "Первичная консультация по вашему делу",
    features: [
      "Анализ ситуации",
      "Правовая оценка",
      "Рекомендации по действиям",
      "Оценка перспектив дела",
    ],
    popular: false,
  },
  {
    title: "Ведение дела в суде",
    price: "от 50 000 ₽",
    description: "Полное сопровождение судебного процесса",
    features: [
      "Подготовка документов",
      "Представительство в суде",
      "Переговоры с оппонентами",
      "Все инстанции",
      "Исполнение решения",
    ],
    popular: true,
  },
  {
    title: "Абонентское обслуживание",
    price: "от 15 000 ₽/мес",
    description: "Для бизнеса и предпринимателей",
    features: [
      "Неограниченные консультации",
      "Проверка договоров",
      "Претензионная работа",
      "Представительство",
      "Приоритетная связь",
    ],
    popular: false,
  },
]

export function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Стоимость
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
            Цены и форматы работы
          </h2>
          <p className="text-muted-foreground text-lg">
            Прозрачное ценообразование. Точная стоимость определяется после анализа вашего дела.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {pricingOptions.map((option, index) => (
            <Card 
              key={index} 
              className={`relative border bg-card hover:shadow-lg transition-shadow ${
                option.popular 
                  ? "border-accent shadow-lg scale-105 z-10" 
                  : "border-border"
              }`}
            >
              {option.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <span className="bg-accent text-foreground text-sm font-medium px-4 py-1 rounded-full">
                    Популярный выбор
                  </span>
                </div>
              )}
              <CardHeader className="text-center pb-4 pt-8">
                <CardTitle className="font-serif text-xl text-foreground mb-2">
                  {option.title}
                </CardTitle>
                <div className="text-4xl font-bold text-primary">
                  {option.price}
                </div>
                <p className="text-sm text-muted-foreground mt-2">
                  {option.description}
                </p>
              </CardHeader>
              <CardContent className="pt-0">
                <ul className="space-y-3 mb-6">
                  {option.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center gap-3">
                      <Check className="h-5 w-5 text-accent flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button 
                  asChild 
                  className={`w-full ${
                    option.popular 
                      ? "bg-primary hover:bg-primary/90 text-primary-foreground" 
                      : "bg-primary/10 text-primary hover:bg-primary/20"
                  }`}
                >
                  <Link href="#contacts">
                    Записаться
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground mt-10 max-w-2xl mx-auto">
          * Указанные цены являются ориентировочными. Окончательная стоимость услуг 
          определяется после детального анализа вашей ситуации и обсуждается индивидуально.
        </p>
      </div>
    </section>
  )
}
