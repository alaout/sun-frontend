"use client"

import { useState, useEffect } from "react"
import OptimizeForm from "@/components/optimize-form"
import LanguageToggle, { type Language } from "@/components/language-toggle"
import { t } from "@/lib/translations"
import Image from "next/image"

export default function Home() {
  const [language, setLanguage] = useState<Language>("en")
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b border-border bg-card">
        <div
          className={`container mx-auto px-6 py-4 flex items-center justify-between transition-all duration-700 ${
            isLoaded ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
          }`}
        >
          <div className="flex items-center gap-3">
            <Image src="/sun-logo.png" alt="SUN Logo" width={40} height={40} className="w-10 h-10" />
            <div>
              <h1 className="text-xl font-bold text-foreground">SUN</h1>
              <p className="text-xs text-muted-foreground">Search Understands Nuances</p>
            </div>
          </div>
          <LanguageToggle onLanguageChange={setLanguage} />
        </div>
      </header>

      <section className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="w-full max-w-4xl">
          <div
            className={`text-center mb-12 transition-all duration-1000 delay-100 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <h2 className="text-5xl md:text-6xl font-bold mb-4 text-balance">
              {t("hero.title.1", language)} <span className="text-primary">{t("hero.title.2", language)}</span>
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              {t("hero.description", language)}
            </p>
          </div>

          <div
            className={`transition-all duration-1000 delay-300 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <OptimizeForm language={language} />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`text-center p-6 transition-all duration-1000 ${
                  isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                }`}
                style={{ transitionDelay: `${400 + i * 100}ms` }}
              >
                <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    {i === 1 && (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    )}
                    {i === 2 && (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0114 0z"
                      />
                    )}
                    {i === 3 && (
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                      />
                    )}
                  </svg>
                </div>
                <h3 className="font-semibold mb-2">{t(`feature.${i}.title`, language)}</h3>
                <p className="text-sm text-muted-foreground">{t(`feature.${i}.description`, language)}</p>
              </div>
            ))}
          </div>

          <div
            className={`mt-20 transition-all duration-1000 delay-800 ${
              isLoaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <div className="bg-card border border-border rounded-2xl p-8 md:p-10">
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-4">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                  {t("llm.badge", language)}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold mb-4">{t("llm.title", language)}</h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  {language === "en"
                    ? "SUN has been tested with multiple AI models to ensure your content is optimized for all major generative search platforms."
                    : "SUN протестирован с несколькими моделями ИИ, чтобы гарантировать оптимизацию вашего контента для всех основных платформ генеративного поиска."}
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                {/* DeepSeek */}
                <div className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">DeepSeek</h3>
                      <p className="text-xs text-muted-foreground">{t("llm.deepseek.version", language)}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{t("llm.deepseek.description", language)}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t("llm.metric.performance", language)}</span>
                      <span className="font-semibold text-green-500">95%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t("llm.metric.accuracy", language)}</span>
                      <span className="font-semibold text-green-500">93%</span>
                    </div>
                  </div>
                </div>

                {/* Alice AI */}
                <div className="bg-background border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-pink-500 to-orange-500 rounded-lg flex items-center justify-center">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="font-bold text-lg">Alice AI</h3>
                      <p className="text-xs text-muted-foreground">{t("llm.alice.version", language)}</p>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground mb-4">{t("llm.alice.description", language)}</p>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t("llm.metric.performance", language)}</span>
                      <span className="font-semibold text-green-500">91%</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-muted-foreground">{t("llm.metric.accuracy", language)}</span>
                      <span className="font-semibold text-green-500">89%</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-background border border-border rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
                  <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01"
                    />
                  </svg>
                  {language === "en" ? "How We Test" : "Как мы тестируем"}
                </h3>
                <div className="space-y-3 text-sm text-muted-foreground">
                  <p>
                    {language === "en"
                      ? "Each AI model analyzes your content to identify optimization opportunities. We evaluate semantic understanding, structural analysis, and content recommendations to ensure compatibility with generative search engines."
                      : "Каждая модель ИИ анализирует ваш контент для выявления возможностей оптимизации. Мы оцениваем семантическое понимание, структурный анализ и рекомендации по контенту для обеспечения совместимости с генеративными поисковыми системами."}
                  </p>
                </div>
              </div>

              <div className="mt-6 bg-primary/5 border border-primary/20 rounded-xl p-6">
                <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-primary">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                  {language === "en" ? "Key Benefits" : "Ключевые преимущества"}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <p className="text-muted-foreground">
                      {language === "en"
                        ? "Multi-model validation ensures comprehensive analysis"
                        : "Мультимодельная проверка обеспечивает всесторонний анализ"}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <p className="text-muted-foreground">
                      {language === "en"
                        ? "Optimized for all major generative search platforms"
                        : "Оптимизировано для всех основных платформ генеративного поиска"}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <p className="text-muted-foreground">
                      {language === "en"
                        ? "Actionable recommendations backed by AI insights"
                        : "Практичные рекомендации, подкрепленные аналитикой ИИ"}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <span className="text-primary font-bold">✓</span>
                    </div>
                    <p className="text-muted-foreground">
                      {language === "en"
                        ? "Continuous updates with latest AI developments"
                        : "Постоянные обновления с последними разработками ИИ"}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-6 px-6 bg-card">
        <div
          className={`container mx-auto text-center text-sm text-muted-foreground transition-all duration-700 delay-700 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        >
          <p>SUN - Search Understands Nuances · {t("footer.text", language)}</p>
        </div>
      </footer>
    </main>
  )
}
