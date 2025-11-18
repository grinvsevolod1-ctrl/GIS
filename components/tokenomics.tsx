'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { useEffect, useState } from 'react'
import { useLanguage } from '@/lib/language-context'

export function Tokenomics() {
  const { t } = useLanguage()
  const [animated, setAnimated] = useState(false)

  useEffect(() => {
    setAnimated(true)
  }, [])

  const distribution = [
    {
      label: t.tokenomics.distribution.presale.label,
      percentage: t.tokenomics.distribution.presale.percent,
      amount: t.tokenomics.distribution.presale.amount,
      color: 'bg-primary',
      numericPercent: 40,
    },
    {
      label: t.tokenomics.distribution.liquidity.label,
      percentage: t.tokenomics.distribution.liquidity.percent,
      amount: t.tokenomics.distribution.liquidity.amount,
      color: 'bg-accent',
      numericPercent: 25,
    },
    {
      label: t.tokenomics.distribution.ecosystem.label,
      percentage: t.tokenomics.distribution.ecosystem.percent,
      amount: t.tokenomics.distribution.ecosystem.amount,
      color: 'bg-secondary',
      numericPercent: 20,
    },
    {
      label: t.tokenomics.distribution.team.label,
      percentage: t.tokenomics.distribution.team.percent,
      amount: t.tokenomics.distribution.team.amount,
      color: 'bg-primary/60',
      numericPercent: 10,
    },
    {
      label: t.tokenomics.distribution.marketing.label,
      percentage: t.tokenomics.distribution.marketing.percent,
      amount: t.tokenomics.distribution.marketing.amount,
      color: 'bg-secondary/60',
      numericPercent: 5,
    },
  ]

  return (
    <section id="tokenomics" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 network-grid opacity-10" />

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            {t.tokenomics.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance px-2">
            {t.tokenomics.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed px-4">
            {t.tokenomics.subtitle}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 sm:gap-8 mb-12 sm:mb-16">
          {/* Distribution Chart */}
          <Card className="border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-2">
                {t.tokenomics.totalSupply}
              </h3>
              <p className="text-3xl sm:text-4xl font-bold text-primary mb-6 sm:mb-8 break-words">1,000,000,000 GIS</p>

              <div className="space-y-4 sm:space-y-6">
                {distribution.map((item, index) => (
                  <div key={item.label} className="space-y-2 sm:space-y-3">
                    <div className="flex items-center justify-between text-xs sm:text-sm gap-2">
                      <span className="font-medium break-words">{item.label}</span>
                      <span className="text-muted-foreground whitespace-nowrap">{item.amount}</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-3">
                      <div className="flex-1 h-3 sm:h-4 bg-muted/50 rounded-full overflow-hidden">
                        <div
                          className={`h-full ${item.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ 
                            width: animated ? item.percentage : '0%',
                            transitionDelay: `${index * 100}ms`
                          }}
                        />
                      </div>
                      <span className="text-xs sm:text-sm font-bold min-w-[2.5rem] sm:min-w-[3rem] text-right">
                        {item.percentage}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Presale Details */}
          <Card className="border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
            <CardContent className="p-6 sm:p-8">
              <h3 className="text-xl sm:text-2xl font-bold mb-6 sm:mb-8">
                {t.tokenomics.presale.title}
              </h3>

              <div className="space-y-3 sm:space-y-4">
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.price}</span>
                  <span className="text-base sm:text-lg font-bold whitespace-nowrap">$0.05</span>
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.min}</span>
                  <span className="text-base sm:text-lg font-bold whitespace-nowrap">0.1 SOL</span>
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.max}</span>
                  <span className="text-base sm:text-lg font-bold whitespace-nowrap">100 SOL</span>
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.hardcap}</span>
                  <span className="text-base sm:text-lg font-bold text-primary whitespace-nowrap">$20M</span>
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.softcap}</span>
                  <span className="text-base sm:text-lg font-bold whitespace-nowrap">$5M</span>
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.vesting}</span>
                  <span className="text-base sm:text-lg font-bold whitespace-nowrap">No lock</span>
                </div>
                <div className="flex items-center justify-between p-3 sm:p-4 rounded-xl bg-muted/30 gap-2">
                  <span className="text-xs sm:text-sm text-muted-foreground">{t.tokenomics.presale.listing}</span>
                  <span className="text-base sm:text-lg font-bold whitespace-nowrap">Q2 2025</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
          <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-primary/10 border border-primary/20">
            <div className="text-2xl sm:text-3xl font-bold text-primary mb-2">30%</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Bonus tokens for early presale participants</p>
          </div>
          <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-accent/10 border border-accent/20">
            <div className="text-2xl sm:text-3xl font-bold text-accent mb-2">0%</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Transaction tax on buys and sells</p>
          </div>
          <div className="p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-secondary/10 border border-secondary/20">
            <div className="text-2xl sm:text-3xl font-bold text-secondary mb-2">100%</div>
            <p className="text-xs sm:text-sm text-muted-foreground">Liquidity locked for 2 years on Raydium</p>
          </div>
        </div>
      </div>
    </section>
  )
}
