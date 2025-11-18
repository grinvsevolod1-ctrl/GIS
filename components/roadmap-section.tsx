'use client'

import { Badge } from '@/components/ui/badge'
import { Check, Clock } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export function RoadmapSection() {
  const { t } = useLanguage()

  const phases = [
    {
      title: t.roadmap.phases.q1_2025.title,
      items: t.roadmap.phases.q1_2025.items,
      status: 'completed',
    },
    {
      title: t.roadmap.phases.q2_2025.title,
      items: t.roadmap.phases.q2_2025.items,
      status: 'current',
    },
    {
      title: t.roadmap.phases.q3_2025.title,
      items: t.roadmap.phases.q3_2025.items,
      status: 'upcoming',
    },
    {
      title: t.roadmap.phases.q4_2025.title,
      items: t.roadmap.phases.q4_2025.items,
      status: 'upcoming',
    },
  ]

  return (
    <section id="roadmap" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary rounded-full blur-[150px] opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            {t.roadmap.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance px-2">
            {t.roadmap.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed px-4">
            {t.roadmap.subtitle}
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-secondary" />

          <div className="space-y-8 sm:space-y-12">
            {phases.map((phase, index) => (
              <div key={phase.title} className="relative">
                <div className="absolute left-4 sm:left-8 -translate-x-1/2 w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-background border-2 sm:border-4"
                  style={{
                    borderColor: phase.status === 'completed' ? 'rgb(74 222 128)' : phase.status === 'current' ? 'rgb(168 85 247)' : 'rgb(100 116 139)'
                  }}
                />

                <div className="ml-10 sm:ml-16">
                  <div className="p-4 sm:p-6 lg:p-8 rounded-xl sm:rounded-2xl bg-card/30 border border-border/50 backdrop-blur-sm hover:bg-card/50 transition-all duration-300">
                    <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2 sm:gap-0 mb-4">
                      <h3 className="text-lg sm:text-xl lg:text-2xl font-bold break-words">{phase.title}</h3>
                      <Badge 
                        variant={phase.status === 'completed' ? 'default' : 'outline'}
                        className={`w-fit ${
                          phase.status === 'completed' 
                            ? 'bg-primary/20 text-primary border-primary/30' 
                            : phase.status === 'current'
                            ? 'bg-secondary/20 text-secondary border-secondary/30'
                            : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {phase.status === 'completed' ? (
                          <Check className="w-3 h-3 mr-1" />
                        ) : phase.status === 'current' ? (
                          <Clock className="w-3 h-3 mr-1" />
                        ) : null}
                        <span className="text-xs whitespace-nowrap">
                          {phase.status === 'completed' ? 'Completed' : phase.status === 'current' ? 'In Progress' : 'Upcoming'}
                        </span>
                      </Badge>
                    </div>

                    <ul className="space-y-2 sm:space-y-3">
                      {phase.items.map((item) => (
                        <li key={item} className="flex items-start gap-2 sm:gap-3">
                          <div className={`flex-shrink-0 w-4 h-4 sm:w-5 sm:h-5 rounded-full flex items-center justify-center mt-0.5 ${
                            phase.status === 'completed' ? 'bg-primary/20' : 'bg-muted'
                          }`}>
                            {phase.status === 'completed' ? (
                              <Check className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-primary" />
                            ) : (
                              <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-muted-foreground" />
                            )}
                          </div>
                          <span className="text-xs sm:text-sm text-muted-foreground leading-relaxed break-words flex-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
