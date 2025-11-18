'use client'

import { Fragment } from 'react'
import { X, Wallet, ChevronRight, Home } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'
import { LanguageSwitcher } from '@/components/language-switcher'
import { Button } from '@/components/ui/button'
import Link from 'next/link'

interface MobileMenuModalProps {
  isOpen: boolean
  onClose: () => void
  navigation: Array<{ name: string; href: string }>
}

export function MobileMenuModal({ isOpen, onClose, navigation }: MobileMenuModalProps) {
  const { t } = useLanguage()

  if (!isOpen) return null

  return (
    <Fragment>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-background/80 backdrop-blur-md z-50 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal - Improved mobile menu with better scaling and more space */}
      <div className="fixed inset-x-4 sm:inset-x-8 top-20 bottom-auto max-h-[85vh] z-50 animate-in slide-in-from-top-10 duration-300">
        <div className="relative bg-card/95 backdrop-blur-xl border border-border rounded-2xl shadow-2xl overflow-hidden">
          {/* Gradient decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-primary/20 to-secondary/20 blur-3xl opacity-30 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gradient-to-tr from-secondary/20 to-primary/20 blur-3xl opacity-20 pointer-events-none" />

          <div className="relative">
            {/* Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-border/50">
              <Link href="/" onClick={onClose} className="flex items-center gap-3 group">
                <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    className="w-4 h-4 text-background"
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
                <span className="text-lg font-bold text-gradient">GIS Protocol</span>
              </Link>
              <button
                onClick={onClose}
                className="p-2 rounded-lg hover:bg-muted transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation - Added home link and improved spacing */}
            <nav className="p-4 sm:p-5 space-y-2 max-h-[55vh] overflow-y-auto">
              <Link
                href="/"
                onClick={onClose}
                className="group flex items-center justify-between p-4 sm:p-5 rounded-xl hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-border/50"
              >
                <div className="flex items-center gap-3">
                  <Home className="w-5 h-5 text-primary" />
                  <span className="text-base font-medium text-foreground group-hover:text-primary transition-colors">
                    {t.nav.home || 'Главная'}
                  </span>
                </div>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </Link>
              
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={onClose}
                  className="group flex items-center justify-between p-4 sm:p-5 rounded-xl hover:bg-muted/50 transition-all duration-200 border border-transparent hover:border-border/50"
                >
                  <span className="text-base font-medium text-foreground group-hover:text-primary transition-colors">
                    {item.name}
                  </span>
                  <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
                </Link>
              ))}
            </nav>

            {/* Footer Actions */}
            <div className="p-5 sm:p-6 border-t border-border/50 space-y-3">
              <LanguageSwitcher />
              <Button
                variant="default"
                size="lg"
                className="w-full gap-2 bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity text-base py-6"
              >
                <Wallet className="w-4 h-4" />
                {t.nav.launchApp}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  )
}
