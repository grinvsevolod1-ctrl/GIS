'use client'

import { Github, Twitter, Send, MessageCircle } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useLanguage } from '@/lib/language-context'
import Link from 'next/link'

export function Footer() {
  const { t } = useLanguage()

  return (
    <footer className="relative border-t border-border bg-card/30 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        {/* Top Section */}
        <div className="grid sm:grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 mb-12 sm:mb-16">
          {/* Brand & Description */}
          <div className="space-y-4 sm:space-y-6">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative w-10 h-10 sm:w-12 sm:h-12">
                <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-primary to-secondary opacity-20 blur-lg group-hover:opacity-30 transition-opacity" />
                <div className="relative w-10 h-10 sm:w-12 sm:h-12 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-5 h-5 sm:w-6 sm:h-6 text-background"
                    strokeWidth="2.5"
                  >
                    <path
                      d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-bold tracking-tight text-gradient">GIS</span>
                <span className="text-[10px] sm:text-xs text-muted-foreground -mt-1">Protocol</span>
              </div>
            </Link>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-md text-pretty">
              {t.footer.description}
            </p>
            <div className="flex gap-2 sm:gap-3">
              <a
                href="#"
                className="p-2.5 sm:p-3 rounded-xl bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20 hover:scale-110 group"
              >
                <Twitter className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2.5 sm:p-3 rounded-xl bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20 hover:scale-110 group"
              >
                <Send className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2.5 sm:p-3 rounded-xl bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20 hover:scale-110 group"
              >
                <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary" />
              </a>
              <a
                href="#"
                className="p-2.5 sm:p-3 rounded-xl bg-primary/10 hover:bg-primary/20 transition-all border border-primary/20 hover:scale-110 group"
              >
                <Github className="w-4 h-4 sm:w-5 sm:h-5 text-primary group-hover:text-primary" />
              </a>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-3 sm:space-y-4">
            <h3 className="text-lg sm:text-xl font-bold">
              {t.footer.stayUpdated}
            </h3>
            <p className="text-muted-foreground text-xs sm:text-sm">
              {t.footer.getLatestUpdates}
            </p>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                type="email"
                placeholder={t.footer.enterEmail}
                className="flex-1 px-3 sm:px-4 py-2.5 sm:py-3 text-sm bg-input border border-border rounded-xl text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
              <Button className="px-4 sm:px-6 py-2.5 sm:py-3 text-sm bg-gradient-to-r from-primary to-accent hover:opacity-90">
                {t.footer.subscribe}
              </Button>
            </div>
          </div>
        </div>

        {/* Links Grid - Updated links to use page routes */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 mb-12 sm:mb-16">
          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t.footer.community}</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Telegram</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">Discord</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t.footer.resources}</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link href="/whitepaper" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.whitepaper}</Link></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.docs}</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.github}</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.audit}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t.footer.legal}</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.terms}</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.privacy}</a></li>
              <li><a href="#" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.disclaimer}</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{t.footer.product}</h4>
            <ul className="space-y-2 sm:space-y-3">
              <li><Link href="/about" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.footer.about}</Link></li>
              <li><Link href="/tokenomics" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.tokenomics}</Link></li>
              <li><Link href="/roadmap" className="text-xs sm:text-sm text-muted-foreground hover:text-primary transition-colors">{t.nav.roadmap}</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-6 sm:pt-8 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-3 sm:gap-4">
          <p className="text-muted-foreground text-xs sm:text-sm text-center md:text-left">
            {t.footer.copyright}
          </p>
          <p className="text-[10px] sm:text-xs text-muted-foreground text-center md:text-right">
            {t.footer.builtOnSolana}
          </p>
        </div>
      </div>
    </footer>
  )
}
