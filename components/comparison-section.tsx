'use client'

import { Card } from '@/components/ui/card'
import { Check, X } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { Badge } from '@/components/ui/badge'

export function ComparisonSection() {
  const { t } = useLanguage()

  const features = [
    {
      label: t.comparison.features.structure.label,
      mycelial: t.comparison.features.structure.mycelial,
      traditional: t.comparison.features.structure.traditional,
    },
    {
      label: t.comparison.features.speed.label,
      mycelial: t.comparison.features.speed.mycelial,
      traditional: t.comparison.features.speed.traditional,
    },
    {
      label: t.comparison.features.energy.label,
      mycelial: t.comparison.features.energy.mycelial,
      traditional: t.comparison.features.energy.traditional,
    },
    {
      label: t.comparison.features.scalability.label,
      mycelial: t.comparison.features.scalability.mycelial,
      traditional: t.comparison.features.scalability.traditional,
    },
    {
      label: t.comparison.features.cost.label,
      mycelial: t.comparison.features.cost.mycelial,
      traditional: t.comparison.features.cost.traditional,
    },
  ]

  return (
    <section id="technology" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            Technology
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance px-2">
            {t.comparison.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed px-4">
            {t.comparison.subtitle}
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-2xl sm:rounded-3xl border border-border/50 bg-card/30 backdrop-blur-sm overflow-hidden">
          {/* Header */}
          <div className="grid grid-cols-3 gap-2 sm:gap-4 p-4 sm:p-6 lg:p-8 border-b border-border/50 bg-muted/20">
            <div className="col-span-1"></div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary to-accent mb-2 sm:mb-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-background" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                </svg>
              </div>
              <h3 className="text-xs sm:text-base lg:text-lg font-bold text-primary break-words">
                {t.comparison.mycelial}
              </h3>
            </div>
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-muted mb-2 sm:mb-3">
                <svg className="w-5 h-5 sm:w-6 sm:h-6 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xs sm:text-base lg:text-lg font-bold text-muted-foreground break-words">
                {t.comparison.traditional}
              </h3>
            </div>
          </div>

          {/* Rows */}
          {features.map((feature, index) => (
            <div
              key={feature.label}
              className={`grid grid-cols-3 gap-2 sm:gap-4 p-4 sm:p-6 lg:p-8 ${
                index !== features.length - 1 ? 'border-b border-border/50' : ''
              } hover:bg-muted/10 transition-colors`}
            >
              <div className="col-span-1 flex items-center">
                <h4 className="text-xs sm:text-sm lg:text-base font-semibold break-words">{feature.label}</h4>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary/20 mb-1 sm:mb-2">
                    <Check className="w-4 h-4 sm:w-5 sm:h-5 text-primary" />
                  </div>
                  <p className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground leading-relaxed break-words">
                    {feature.mycelial}
                  </p>
                </div>
              </div>
              <div className="flex items-center justify-center">
                <div className="text-center">
                  <div className="inline-flex items-center justify-center w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-muted mb-1 sm:mb-2">
                    <X className="w-4 h-4 sm:w-5 sm:h-5 text-muted-foreground" />
                  </div>
                  <p className="text-[10px] sm:text-xs lg:text-sm text-muted-foreground leading-relaxed break-words">
                    {feature.traditional}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-12 text-center px-4">
          <p className="text-sm sm:text-base text-muted-foreground mb-4">
            Experience the future of decentralized networks
          </p>
          <div className="flex flex-wrap justify-center gap-2">
            <div className="px-3 sm:px-4 py-2 rounded-full bg-primary/10 border border-primary/30">
              <span className="text-xs sm:text-sm font-medium text-primary whitespace-nowrap">Nature-Inspired</span>
            </div>
            <div className="px-3 sm:px-4 py-2 rounded-full bg-accent/10 border border-accent/30">
              <span className="text-xs sm:text-sm font-medium text-accent whitespace-nowrap">High Performance</span>
            </div>
            <div className="px-3 sm:px-4 py-2 rounded-full bg-secondary/10 border border-secondary/30">
              <span className="text-xs sm:text-sm font-medium text-secondary whitespace-nowrap">Scalable</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
