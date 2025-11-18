'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Wallet, ArrowRight, Check } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export function PresaleSection() {
  const { t } = useLanguage()

  const steps = [
    {
      number: '01',
      title: t.buyToken.steps.connect.title,
      description: t.buyToken.steps.connect.description,
    },
    {
      number: '02',
      title: t.buyToken.steps.choose.title,
      description: t.buyToken.steps.choose.description,
    },
    {
      number: '03',
      title: t.buyToken.steps.receive.title,
      description: t.buyToken.steps.receive.description,
    },
  ]

  const benefits = t.buyToken.benefits.items

  return (
    <section id="presale" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary rounded-full blur-[200px] opacity-20" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary animate-pulse-slow">
            {t.buyToken.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance px-2">
            {t.buyToken.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed px-4">
            {t.buyToken.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Steps */}
          <div className="space-y-4 sm:space-y-6">
            {steps.map((step, index) => (
              <div
                key={step.number}
                className="flex gap-4 sm:gap-6 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-card/30 border border-border/50 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 group"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-background font-bold text-base sm:text-lg group-hover:scale-110 transition-transform">
                    {step.number}
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-base sm:text-xl font-bold mb-2 group-hover:text-primary transition-colors break-words">
                    {step.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed break-words">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Benefits Card */}
          <Card className="border-primary/30 bg-gradient-to-br from-primary/10 to-secondary/10 backdrop-blur-sm">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6">{t.buyToken.benefits.title}</h3>
              <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                {benefits.map((benefit) => (
                  <div key={benefit} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-primary/20 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-primary" />
                    </div>
                    <span className="text-xs sm:text-sm leading-relaxed break-words flex-1">{benefit}</span>
                  </div>
                ))}
              </div>

              <Button size="lg" className="w-full gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-bold glow-box py-5 sm:py-6">
                <Wallet className="w-4 h-4 sm:w-5 sm:h-5" />
                <span className="text-sm sm:text-base">{t.buyToken.cta}</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>

              <p className="text-[10px] sm:text-xs text-muted-foreground text-center mt-4">
                {t.buyToken.disclaimer}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Progress Bar */}
        <Card className="border-border/50 bg-card/30 backdrop-blur-sm">
          <CardContent className="p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-0 mb-4">
              <span className="text-xs sm:text-sm font-medium">Presale Progress</span>
              <span className="text-xs sm:text-sm font-bold text-primary">$12.5M / $20M</span>
            </div>
            <div className="h-3 sm:h-4 bg-muted/50 rounded-full overflow-hidden mb-2">
              <div className="h-full w-[62.5%] bg-gradient-to-r from-primary to-accent rounded-full animate-pulse-slow" />
            </div>
            <div className="flex items-center justify-between text-[10px] sm:text-xs text-muted-foreground">
              <span>62.5% Raised</span>
              <span>Ends in 45 days</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
