"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import { Star, Quote } from "lucide-react"

const reviews = [
  {
    name: "Андрей М.",
    location: "Тула",
    date: "Ноябрь 2025",
    text: "Сергей Владимирович помог мне в сложнейшей ситуации. Благодаря его профессионализму удалось добиться полного оправдания. Рекомендую всем, кто столкнулся с уголовным преследованием.",
    rating: 5,
  },
  {
    name: "Елена К.",
    location: "Тула",
    date: "Октябрь 2025",
    text: "Обратилась по вопросу раздела имущества при разводе. Адвокат детально изучил ситуацию и отстоял мои интересы в суде. Очень благодарна за чуткое отношение и результат.",
    rating: 5,
  },
  {
    name: "Игорь В.",
    location: "Новомосковск",
    date: "Сентябрь 2025",
    text: "Компания столкнулась с недобросовестным контрагентом. Сергей Владимирович оперативно подготовил документы и добился взыскания всей суммы долга. Профессионал высочайшего уровня!",
    rating: 5,
  },
  {
    name: "Марина Т.",
    location: "Тула",
    date: "Август 2025",
    text: "Спасибо за помощь в оформлении наследства. Ситуация была запутанная, но адвокат во всём разобрался и довёл дело до успешного завершения. Работает чётко и по делу.",
    rating: 5,
  },
]

export function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Отзывы
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
            Что говорят клиенты
          </h2>
          <p className="text-muted-foreground text-lg">
            Мнения людей, которым я помог защитить их интересы
          </p>
        </div>

        {/* Carousel */}
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {reviews.map((review, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                <Card className="h-full border border-border bg-card">
                  <CardContent className="p-6 flex flex-col h-full">
                    {/* Quote Icon */}
                    <Quote className="h-8 w-8 text-accent/30 mb-4" />
                    
                    {/* Review Text */}
                    <p className="text-foreground leading-relaxed flex-grow mb-6">
                      {review.text}
                    </p>
                    
                    {/* Rating */}
                    <div className="flex gap-1 mb-4">
                      {[...Array(review.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-accent text-accent" />
                      ))}
                    </div>
                    
                    {/* Author */}
                    <div className="flex items-center gap-3 pt-4 border-t border-border">
                      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                        <span className="text-primary font-semibold text-lg">
                          {review.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <p className="font-semibold text-foreground">{review.name}</p>
                        <p className="text-sm text-muted-foreground">
                          {review.location} · {review.date}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 mt-8">
            <CarouselPrevious className="static translate-y-0" />
            <CarouselNext className="static translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  )
}
