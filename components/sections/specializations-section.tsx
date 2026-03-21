"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { 
  Scale, 
  Users, 
  FileText, 
  Building2, 
  Briefcase, 
  Gavel,
  ArrowRight
} from "lucide-react"
import Link from "next/link"

const specializations = [
  {
    icon: Gavel,
    title: "Уголовное право",
    description: "Защита на всех этапах: от следствия до кассации. Работаю по делам любой сложности.",
  },
  {
    icon: Users,
    title: "Семейные споры",
    description: "Разводы, алименты, раздел имущества, споры об опеке. Деликатный подход к семейным делам.",
  },
  {
    icon: FileText,
    title: "Наследство",
    description: "Оформление наследства, оспаривание завещаний, защита прав наследников.",
  },
  {
    icon: Building2,
    title: "Недвижимость",
    description: "Сделки с недвижимостью, земельные споры, выселение, признание права собственности.",
  },
  {
    icon: Briefcase,
    title: "Защита бизнеса",
    description: "Корпоративные споры, взыскание долгов, договорные отношения, банкротство.",
  },
  {
    icon: Scale,
    title: "Гражданские дела",
    description: "Защита прав потребителей, трудовые споры, возмещение ущерба.",
  },
]

export function SpecializationsSection() {
  return (
    <section id="specializations" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Направления работы
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
            Специализация
          </h2>
          <p className="text-muted-foreground text-lg">
            Комплексная юридическая помощь в различных областях права
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {specializations.map((item, index) => (
            <Card 
              key={index} 
              className="group border border-border bg-card hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              <CardHeader>
                <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <item.icon className="h-7 w-7 text-primary group-hover:text-primary-foreground transition-colors" />
                </div>
                <CardTitle className="font-serif text-xl text-foreground">
                  {item.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {item.description}
                </p>
                <Button 
                  variant="ghost" 
                  className="p-0 h-auto text-primary hover:text-accent hover:bg-transparent group/btn"
                  asChild
                >
                  <Link href="#contacts">
                    Подробнее 
                    <ArrowRight className="h-4 w-4 ml-1 group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
