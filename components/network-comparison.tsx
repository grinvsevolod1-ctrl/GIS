import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

export function NetworkComparison() {
  const mushroomFeatures = [
    'Органическая децентрализация',
    'Самоорганизация узлов',
    'Адаптивное распределение ресурсов',
    'Устойчивость к повреждениям',
    'Коллективный интеллект',
  ]

  const solanaFeatures = [
    'Proof of History консенсус',
    '65,000+ TPS',
    'Субсекундная финализация',
    'Низкие комиссии ($0.00025)',
    'Масштабируемость',
  ]

  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-6xl font-bold text-balance">
            Две революционные <span className="text-primary glow-primary">сети</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty leading-relaxed">
            Сравнение грибной мицелиальной сети с блокчейном Solana - природа встречается с технологией
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Mushroom Network */}
          <Card className="border-primary/30 bg-card/50 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent" />
            <CardContent className="p-8 space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-primary/20 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-10 h-10 text-primary"
                  >
                    <path
                      d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"
                      fill="currentColor"
                      opacity="0.3"
                    />
                    <path
                      d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div>
                  <Badge variant="outline" className="border-primary text-primary mb-2">
                    Природа
                  </Badge>
                  <h3 className="text-3xl font-bold text-card-foreground">
                    Грибная сеть
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                Мицелиальная сеть грибов - древнейшая децентрализованная система передачи информации и ресурсов в природе
              </p>

              <div className="space-y-3">
                {mushroomFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse-slow" />
                    <span className="text-card-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Solana Network */}
          <Card className="border-secondary/30 bg-card/50 backdrop-blur-sm relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent" />
            <CardContent className="p-8 space-y-6 relative z-10">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-secondary/20 flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-10 h-10 text-secondary"
                  >
                    <path
                      d="M2 7L12 2L22 7M2 17L12 22L22 17M2 12L12 7L22 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <div>
                  <Badge variant="outline" className="border-secondary text-secondary mb-2">
                    Технология
                  </Badge>
                  <h3 className="text-3xl font-bold text-card-foreground">
                    Solana Blockchain
                  </h3>
                </div>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                Высокопроизводительный блокчейн следующего поколения с революционным механизмом консенсуса
              </p>

              <div className="space-y-3">
                {solanaFeatures.map((feature) => (
                  <div key={feature} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-secondary animate-pulse-slow" />
                    <span className="text-card-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
