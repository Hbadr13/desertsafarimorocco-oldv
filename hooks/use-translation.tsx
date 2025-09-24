"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import { type Language, type Translations, getTranslation, isRTL } from "@/lib/translations"

interface TranslationContextType {
  language: Language
  translations: Translations
  setLanguage: (lang: Language) => void
  isRTL: boolean
}

const TranslationContext = createContext<TranslationContextType | undefined>(undefined)

export function TranslationProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")
  const [translations, setTranslations] = useState<Translations>(getTranslation("en"))

  useEffect(() => {
    setTranslations(getTranslation(language))
    // Update document direction for RTL languages
    document.documentElement.dir = isRTL(language) ? "rtl" : "ltr"
    document.documentElement.lang = language
  }, [language])

  return (
    <TranslationContext.Provider
      value={{
        language,
        translations,
        setLanguage,
        isRTL: isRTL(language),
      }}
    >
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslation() {
  const context = useContext(TranslationContext)
  if (context === undefined) {
    throw new Error("useTranslation must be used within a TranslationProvider")
  }
  return context
}
