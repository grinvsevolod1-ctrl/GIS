import { Network, Zap, Shield, Globe } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'

export function Features() {
  const features = [
    {
      icon: Network,
      title: 'Децентрализованная сеть',
      description: 'Вдохновлено природной мицелиальной сетью - органическая децентрализация без единой точки отказа',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
    {
      icon: Zap,
      title: 'Высокая скорость',
      description: 'Использует технологию Solana для мгновенных транзакций с минимальными комиссиями',
      color: 'text-secondary',
      bgColor: 'bg-secondary/10',
    },
    {
      icon: Shield,
      title: 'Безопасность',
      description: 'Проверенные смарт-контракты и аудит безопасности от ведущих компаний',
      color: 'text-accent',
      bgColor: 'bg-accent/10',
    },
    {
      icon: Globe,
      title: 'Глобальная доступность',
      description: 'Доступ к токену GIS из любой точки мира через decentralized exchanges',
      color: 'text-primary',
      bgColor: 'bg-primary/10',
    },
  ]

  return (
    <section id="about" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold text-balance">
            Почему <span className="text-primary glow-primary">GIS</span>?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Первая криптовалюта, объединяющая органическую децентрализацию природы с передовой технологией блокчейн
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Card
                key={feature.title}
                className="border-border bg-card/50 backdrop-blur-sm hover:bg-card/80 transition-all duration-300 hover:scale-[1.02]"
              >
                <CardContent className="p-8 space-y-4">
                  <div className={`w-14 h-14 rounded-lg ${feature.bgColor} flex items-center justify-center`}>
                    <Icon className={`w-7 h-7 ${feature.color}`} />
                  </div>
                  <h3 className="text-2xl font-bold text-card-foreground">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {feature.description}
                  </p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
