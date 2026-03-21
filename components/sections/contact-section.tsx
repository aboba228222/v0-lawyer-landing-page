"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock,
  Send,
  MessageCircle
} from "lucide-react"
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"

const contactInfo = [
  {
    icon: MapPin,
    title: "Адрес",
    content: "г. Тула, ул. Советская, д. 25, офис 312",
    link: "https://yandex.ru/maps/-/CDR1yXJJ",
  },
  {
    icon: Phone,
    title: "Телефон",
    content: "+7 (4872) 00-12-34",
    link: "tel:+74872001234",
  },
  {
    icon: Mail,
    title: "Email",
    content: "petrov@advokat-tula.ru",
    link: "mailto:petrov@advokat-tula.ru",
  },
  {
    icon: Clock,
    title: "Время работы",
    content: "Пн-Пт: 9:00 - 19:00, Сб: 10:00 - 15:00",
    link: null,
  },
]

export function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    alert("Спасибо! Ваша заявка отправлена. Я свяжусь с вами в ближайшее время.")
    setFormData({ name: "", phone: "", message: "" })
  }

  return (
    <section id="contacts" className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="text-accent font-medium text-sm uppercase tracking-wider">
            Контакты
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mt-3 mb-4">
            Свяжитесь со мной
          </h2>
          <p className="text-muted-foreground text-lg">
            Запишитесь на консультацию или задайте вопрос
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Contact Form */}
          <Card className="border border-border bg-card">
            <CardHeader>
              <CardTitle className="font-serif text-2xl text-foreground">
                Записаться на консультацию
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="name">Ваше имя</FieldLabel>
                    <Input
                      id="name"
                      placeholder="Иван Иванов"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="bg-background"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="phone">Телефон</FieldLabel>
                    <Input
                      id="phone"
                      type="tel"
                      placeholder="+7 (___) ___-__-__"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      required
                      className="bg-background"
                    />
                  </Field>

                  <Field>
                    <FieldLabel htmlFor="message">Кратко опишите вашу ситуацию</FieldLabel>
                    <Textarea
                      id="message"
                      placeholder="Расскажите, с какой проблемой вы столкнулись..."
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="bg-background resize-none"
                    />
                  </Field>
                </FieldGroup>

                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                  <Send className="h-4 w-4 mr-2" />
                  Отправить заявку
                </Button>

                <div className="flex items-center gap-4">
                  <div className="h-px bg-border flex-1" />
                  <span className="text-sm text-muted-foreground">или</span>
                  <div className="h-px bg-border flex-1" />
                </div>

                <div className="flex gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    asChild
                  >
                    <a href="https://wa.me/74872001234" target="_blank" rel="noopener noreferrer">
                      <MessageCircle className="h-4 w-4 mr-2" />
                      WhatsApp
                    </a>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    className="flex-1"
                    asChild
                  >
                    <a href="https://t.me/advokat_petrov" target="_blank" rel="noopener noreferrer">
                      <Send className="h-4 w-4 mr-2" />
                      Telegram
                    </a>
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info & Map */}
          <div className="space-y-6">
            {/* Contact Info Cards */}
            <div className="grid sm:grid-cols-2 gap-4">
              {contactInfo.map((info, index) => (
                <Card key={index} className="border border-border bg-card">
                  <CardContent className="p-4 flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <info.icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground mb-1">{info.title}</p>
                      {info.link ? (
                        <a 
                          href={info.link} 
                          target={info.link.startsWith("http") ? "_blank" : undefined}
                          rel={info.link.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="font-medium text-foreground hover:text-accent transition-colors"
                        >
                          {info.content}
                        </a>
                      ) : (
                        <p className="font-medium text-foreground">{info.content}</p>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Map */}
            <Card className="border border-border bg-card overflow-hidden">
              <div className="aspect-video">
                <iframe
                  src="https://yandex.ru/map-widget/v1/?um=constructor%3A2e7a9b5c8c6f4a3d9e1b0c2d3f4a5b6c&amp;source=constructor&amp;ll=37.618423%2C54.193122&amp;z=16"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  allowFullScreen
                  className="w-full h-full"
                  title="Офис адвоката на карте"
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  )
}
