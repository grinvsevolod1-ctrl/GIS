'use client'

import { Network, Zap, Shield, TrendingUp } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { Badge } from '@/components/ui/badge'

export function AboutSection() {
  const { t } = useLanguage()

  const features = [
    {
      icon: Network,
      title: t.about.features.distributed.title,
      description: t.about.features.distributed.description,
    },
    {
      icon: Zap,
      title: t.about.features.efficient.title,
      description: t.about.features.efficient.description,
    },
    {
      icon: Shield,
      title: t.about.features.resilient.title,
      description: t.about.features.resilient.description,
    },
    {
      icon: TrendingUp,
      title: t.about.features.organic.title,
      description: t.about.features.organic.description,
    },
  ]

  return (
    <section id="about" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            {t.about.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance px-2">
            {t.about.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-4 text-balance leading-relaxed px-4">
            {t.about.subtitle}
          </p>
          <p className="text-sm text-muted-foreground/80 max-w-4xl mx-auto text-pretty leading-relaxed px-4">
            {t.about.description}
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative p-5 sm:p-6 rounded-xl sm:rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm hover:bg-card transition-all duration-300 hover:scale-105 hover:border-primary/30"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              {/* Icon */}
              <div className="mb-4">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-6 h-6 text-primary" />
                </div>
              </div>

              {/* Content */}
              <h3 className="text-base sm:text-lg font-bold mb-2 group-hover:text-primary transition-colors break-words">
                {feature.title}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>

              {/* Hover effect */}
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/5 group-hover:to-secondary/5 transition-all duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
