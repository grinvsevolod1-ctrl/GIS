'use client'

import { createContext, useContext, useState, useEffect } from 'react'
import { translations, Language } from './translations'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: typeof translations.en
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

function detectUserLanguage(): Language {
  if (typeof window === 'undefined') return 'en'

  // Check saved preference first
  const saved = localStorage.getItem('gis-language') as Language
  if (saved && (saved === 'en' || saved === 'ru')) {
    return saved
  }

  // Detect from browser language
  const browserLang = navigator.language.toLowerCase()
  
  // Russian speakers
  if (browserLang.startsWith('ru') || 
      browserLang.startsWith('be') || // Belarusian
      browserLang.startsWith('uk') || // Ukrainian
      browserLang.startsWith('kk') || // Kazakh
      browserLang.startsWith('ky') || // Kyrgyz
      browserLang.startsWith('tg') || // Tajik
      browserLang.startsWith('uz')) { // Uzbek
    return 'ru'
  }

  // Additional check for specific locales
  const russianLocales = ['ru-ru', 'ru-by', 'ru-kz', 'ru-kg', 'ru-ua']
  if (russianLocales.some(locale => browserLang.includes(locale))) {
    return 'ru'
  }

  // Default to English
  return 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    const detectedLang = detectUserLanguage()
    setLanguageState(detectedLang)
    setIsInitialized(true)
  }, [])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    localStorage.setItem('gis-language', lang)
  }

  // Prevent flash of wrong language
  if (!isInitialized) {
    return null
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t: translations[language] }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
