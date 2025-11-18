import { Card, CardContent } from '@/components/ui/card'
import { CheckCircle2, Circle, Clock } from 'lucide-react'

export function Roadmap() {
  const phases = [
    {
      quarter: 'Q1 2025',
      title: 'Запуск',
      status: 'completed',
      items: [
        'Публикация Whitepaper',
        'Аудит смарт-контрактов',
        'Запуск официального сайта',
        'Начало маркетинговой кампании',
      ],
    },
    {
      quarter: 'Q2 2025',
      title: 'Токен-сейл',
      status: 'active',
      items: [
        'Публичная продажа токенов',
        'Листинг на DEX',
        'Запуск staking программы',
        'Партнерства с проектами',
      ],
    },
    {
      quarter: 'Q3 2025',
      title: 'Рост экосистемы',
      status: 'upcoming',
      items: [
        'Листинг на CEX',
        'Запуск DAO',
        'Разработка NFT коллекции',
        'Кросс-чейн мосты',
      ],
    },
    {
      quarter: 'Q4 2025',
      title: 'Масштабирование',
      status: 'upcoming',
      items: [
        'Глобальная экспансия',
        'Запуск DeFi продуктов',
        'Мобильное приложение',
        'Интеграция с крупными платформами',
      ],
    },
  ]

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-6 h-6 text-primary" />
      case 'active':
        return <Clock className="w-6 h-6 text-secondary animate-pulse" />
      default:
        return <Circle className="w-6 h-6 text-muted-foreground" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'border-primary/30 bg-primary/5'
      case 'active':
        return 'border-secondary/30 bg-secondary/5'
      default:
        return 'border-border bg-card/30'
    }
  }

  return (
    <section id="roadmap" className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold text-balance">
            <span className="text-primary glow-primary">Roadmap</span> проекта
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Наш путь к созданию самой инновационной крипто-экосистемы
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {phases.map((phase, index) => (
            <Card
              key={phase.quarter}
              className={`${getStatusColor(phase.status)} border backdrop-blur-sm hover:scale-[1.02] transition-all duration-300`}
            >
              <CardContent className="p-8 space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm text-muted-foreground mb-1">
                      {phase.quarter}
                    </div>
                    <h3 className="text-2xl font-bold text-card-foreground">
                      {phase.title}
                    </h3>
                  </div>
                  {getStatusIcon(phase.status)}
                </div>

                <div className="space-y-3">
                  {phase.items.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-muted-foreground leading-relaxed">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
