'use client'

import { useEffect, useState, useRef } from 'react'
import { useLanguage } from '@/lib/language-context'

function CountUp({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let startTime: number
    let animationFrame: number

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      
      setCount(Math.floor(progress * end))

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate)
      }
    }

    animationFrame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(animationFrame)
  }, [isVisible, end, duration])

  return (
    <div ref={ref} className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-gradient glow-text break-words">
      {count.toLocaleString()}{suffix}
    </div>
  )
}

export function Stats() {
  const { t } = useLanguage()

  const stats = [
    { label: t.stats.totalSupply, value: 1000000000, suffix: '' },
    { label: t.stats.holders, value: 50000, suffix: '+' },
    { label: t.stats.liquidity, value: 25, suffix: '%' },
    { label: t.stats.network, value: 1200, suffix: '+' },
  ]

  return (
    <section className="relative py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
      {/* Background effect */}
      <div className="absolute inset-0 network-grid opacity-20" />
      
      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              className="text-center space-y-2 sm:space-y-3 p-4 sm:p-6 rounded-xl sm:rounded-2xl bg-card/30 border border-border/50 backdrop-blur-sm hover:bg-card/50 transition-all duration-300 hover:scale-105"
              style={{
                animationDelay: `${index * 100}ms`,
              }}
            >
              <CountUp end={stat.value} suffix={stat.suffix} />
              <div className="text-[8px] sm:text-[9px] md:text-[10px] lg:text-xs text-muted-foreground uppercase tracking-wider font-medium break-words px-1">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
