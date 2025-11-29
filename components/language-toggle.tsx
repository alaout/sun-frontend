"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

export type Language = "en" | "ru"

interface LanguageToggleProps {
  onLanguageChange: (lang: Language) => void
}

export default function LanguageToggle({ onLanguageChange }: LanguageToggleProps) {
  const [language, setLanguage] = useState<Language>("en")
  const [isAnimating, setIsAnimating] = useState(false)

  const toggleLanguage = () => {
    setIsAnimating(true)
    const newLang: Language = language === "en" ? "ru" : "en"

    setTimeout(() => {
      setLanguage(newLang)
      onLanguageChange(newLang)
      setIsAnimating(false)
    }, 300)
  }

  return (
    <Button
      onClick={toggleLanguage}
      variant="outline"
      size="icon"
      className="relative h-10 w-10 rounded-full border-2 border-primary/20 bg-background hover:bg-primary/10 hover:border-primary transition-all duration-300"
      title={language === "en" ? "Switch to Russian" : "Переключить на английский"}
    >
      <div className={`transition-transform duration-300 ${isAnimating ? "scale-0 rotate-180" : "scale-100"}`}>
        <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M3 5h12M9 3v2m1.048 9.5A18.022 18.022 0 016.412 9m6.088 9h7M11 21l5-10 5 10M12.751 5C11.783 10.77 8.07 15.61 3 18.129"
          />
        </svg>
      </div>
      <span className="absolute top-0 right-0 w-3 h-3 bg-primary rounded-full text-[8px] font-bold text-primary-foreground flex items-center justify-center">
        {language === "en" ? "EN" : "RU"}
      </span>
    </Button>
  )
}
