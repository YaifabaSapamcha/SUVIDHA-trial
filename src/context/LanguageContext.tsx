import React, { createContext, useContext } from 'react'
import { useTranslation } from 'react-i18next'

type Lang = 'en' | 'hi'

interface LanguageContextValue {
  language: Lang
  setLanguage: (lng: Lang) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { i18n, t } = useTranslation()
  const setLanguage = (lng: Lang) => i18n.changeLanguage(lng)
  const language = (i18n.language === 'hi' ? 'hi' : 'en') as Lang

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const ctx = useContext(LanguageContext)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
