'use client'

import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { FileText, Download, BookOpen, Code, TrendingUp } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export function WhitepaperSection() {
  const { t } = useLanguage()

  const sections = [
    {
      icon: Code,
      title: t.whitepaper.sections.technical.title,
      description: t.whitepaper.sections.technical.description,
    },
    {
      icon: TrendingUp,
      title: t.whitepaper.sections.economics.title,
      description: t.whitepaper.sections.economics.description,
    },
    {
      icon: BookOpen,
      title: t.whitepaper.sections.governance.title,
      description: t.whitepaper.sections.governance.description,
    },
  ]

  return (
    <section id="whitepaper" className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-primary rounded-full blur-[200px] opacity-10" />
      </div>

      <div className="relative max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <Badge variant="outline" className="mb-4 border-primary/30 text-primary">
            {t.whitepaper.badge}
          </Badge>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance px-2">
            {t.whitepaper.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto text-balance leading-relaxed px-4">
            {t.whitepaper.subtitle}
          </p>
        </div>

        {/* Sections Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-8 sm:mb-12">
          {sections.map((section) => (
            <Card key={section.title} className="border-border/50 bg-card/30 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 group">
              <CardContent className="p-5 sm:p-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-lg sm:rounded-xl bg-primary/10 flex items-center justify-center mb-3 sm:mb-4 group-hover:bg-primary/20 transition-colors">
                  <section.icon className="w-5 h-5 sm:w-6 sm:h-6 text-primary" />
                </div>
                <h3 className="text-base sm:text-lg font-bold mb-2 break-words">{section.title}</h3>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                  {section.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Main CTA Card */}
        <Card className="border-primary/30 bg-gradient-to-br from-primary/10 via-card/50 to-secondary/10 backdrop-blur-sm overflow-hidden">
          <CardContent className="p-6 sm:p-8 lg:p-12">
            <div className="flex flex-col items-center text-center space-y-6 sm:space-y-8">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center glow-box">
                <FileText className="w-8 h-8 sm:w-10 sm:h-10 text-background" />
              </div>

              <div className="space-y-3 sm:space-y-4 px-2">
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold break-words">
                  GIS Protocol Whitepaper
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground max-w-2xl leading-relaxed">
                  Complete technical and economic documentation covering protocol architecture, tokenomics, governance model, and ecosystem development roadmap.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 pt-4 w-full sm:w-auto">
                <Button size="lg" className="gap-2 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground font-bold glow-box w-full sm:w-auto py-5 sm:py-6">
                  <Download className="w-4 h-4 sm:w-5 sm:h-5" />
                  <span className="text-sm sm:text-base">{t.whitepaper.download}</span>
                </Button>
              </div>

              <div className="pt-6 sm:pt-8 border-t border-border/50 w-full">
                <div className="grid grid-cols-3 gap-4 sm:gap-6 text-center">
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-primary mb-1">v1.0</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">Version</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-primary mb-1">Jan 2025</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">Published</div>
                  </div>
                  <div>
                    <div className="text-xl sm:text-2xl font-bold text-primary mb-1">48</div>
                    <div className="text-[10px] sm:text-xs text-muted-foreground">Pages</div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
