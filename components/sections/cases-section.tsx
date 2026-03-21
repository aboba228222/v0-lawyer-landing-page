import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle } from "lucide-react"

const cases = [
  {
    category: "Уголовное дело",
    title: "Оправдание по ст. 159 УК РФ",
    situation: "Клиент обвинялся в мошенничестве в особо крупном размере. Грозило до 10 лет лишения свободы.",
    actions: "Проведена экспертиза документов, выявлены процессуальные нарушения, представлены доказательства невиновности.",
    result: "Полное оправдание",
    resultColor: "bg-green-100 text-green-800",
  },
  {
    category: "Семейный спор",
    title: "Определение места жительства ребёнка",
    situation: "Отец добивался права проживания ребёнка с ним после развода. Мать препятствовала общению.",
    actions: "Собраны характеристики, привлечены органы опеки, проведена психологическая экспертиза.",
    result: "Ребёнок остался с отцом",
    resultColor: "bg-green-100 text-green-800",
  },
  {
    category: "Недвижимость",
    title: "Признание права собственности",
    situation: "Застройщик не оформлял документы на квартиру более 3 лет. Дольщик не мог распоряжаться имуществом.",
    actions: "Подан иск о признании права собственности, доказана полная оплата и фактическое владение.",
    result: "Право собственности признано",
    resultColor: "bg-green-100 text-green-800",
  },
  {
    category: "Защита бизнеса",
    title: "Взыскание дебиторской задолженности",
    situation: "Контрагент задолжал компании более 5 млн рублей и скрывал активы.",
    actions: "Проведён розыск имущества, наложен арест на счета, инициировано исполнительное производство.",
    result: "Взыскано 5,2 млн ₽",
    resultColor: "bg-accent/20 text-foreground",
  },
  {
    category: "Наследство",
    title: "Восстановление срока принятия наследства",
    situation: "Наследник пропустил 6-месячный срок из-за болезни. Другие наследники отказывались делить имущество.",
    actions: "Доказана уважительность причины пропуска срока, представлены медицинские документы.",
    result: "Срок восстановлен, доля получена",
    resultColor: "bg-green-100 text-green-800",
  },
]

export function CasesSection() {
  return (
    <section id="cases" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Практика
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
            Выигранные дела
          </h2>
          <p className="text-muted-foreground text-lg">
            Реальные примеры успешной защиты интересов клиентов
          </p>
        </div>

        {/* Cases Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {cases.map((caseItem, index) => (
            <Card key={index} className="border border-border bg-card hover:shadow-lg transition-shadow">
              <CardHeader className="pb-3">
                <Badge variant="outline" className="w-fit mb-3 text-muted-foreground">
                  {caseItem.category}
                </Badge>
                <CardTitle className="font-serif text-xl text-foreground">
                  {caseItem.title}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Ситуация:</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {caseItem.situation}
                  </p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground mb-1">Действия:</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {caseItem.actions}
                  </p>
                </div>
                <div className="pt-2 border-t border-border">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0" />
                    <Badge className={`${caseItem.resultColor} font-medium`}>
                      {caseItem.result}
                    </Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Note */}
        <p className="text-center text-sm text-muted-foreground mt-10">
          * Имена и номера дел изменены в соответствии с требованиями конфиденциальности
        </p>
      </div>
    </section>
  )
}
