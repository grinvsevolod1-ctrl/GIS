'use client'

import { Button } from '@/components/ui/button'
import { ArrowDown, Sparkles } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { NetworkCanvas } from '@/components/network-canvas'

export function Hero() {
  const { t } = useLanguage()

  const scrollToSection = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 opacity-30">
        <NetworkCanvas />
      </div>

      {/* Gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-primary rounded-full blur-[120px] opacity-20 animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-secondary rounded-full blur-[120px] opacity-20 animate-pulse-slow" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-accent rounded-full blur-[100px] opacity-15 animate-pulse-slow" style={{ animationDelay: '1s' }} />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 backdrop-blur-sm mb-8 animate-in fade-in slide-in-from-top-5">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm font-medium text-primary">{t.hero.badge}</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight mb-6 animate-in fade-in slide-in-from-bottom-5 px-2">
          <span className="block text-gradient glow-text text-balance">{t.hero.title}</span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-muted-foreground max-w-4xl mx-auto mb-4 text-balance leading-relaxed animate-in fade-in slide-in-from-bottom-5 px-4" style={{ animationDelay: '0.1s' }}>
          {t.hero.subtitle}
        </p>

        <p className="text-sm sm:text-base text-muted-foreground/80 mb-12 animate-in fade-in slide-in-from-bottom-5 px-4" style={{ animationDelay: '0.2s' }}>
          {t.hero.description}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-stretch sm:items-center mb-20 animate-in fade-in slide-in-from-bottom-5 px-4" style={{ animationDelay: '0.3s' }}>
          <Button 
            size="lg" 
            className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 bg-gradient-to-r from-primary to-accent hover:opacity-90 text-primary-foreground glow-box w-full sm:w-auto sm:min-w-[200px]"
            onClick={() => scrollToSection('presale')}
          >
            {t.hero.ctaPrimary}
          </Button>
          <Button 
            size="lg" 
            variant="outline" 
            className="text-base sm:text-lg px-6 sm:px-8 py-5 sm:py-6 border-primary/30 hover:bg-primary/10 w-full sm:w-auto sm:min-w-[200px]"
            onClick={() => scrollToSection('whitepaper')}
          >
            {t.hero.ctaSecondary}
          </Button>
        </div>

        <div className="animate-in fade-in" style={{ animationDelay: '0.5s' }}>
          <p className="text-xs text-muted-foreground mb-4">{t.hero.scrollToExplore}</p>
          <ArrowDown className="w-6 h-6 mx-auto text-primary animate-bounce" />
        </div>
      </div>
    </section>
  )
}
