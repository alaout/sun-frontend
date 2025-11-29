export type Language = "en" | "ru"

interface Translations {
  [key: string]: {
    en: string
    ru: string
  }
}

export const translations: Translations = {
  // Header
  "header.title": {
    en: "SUN",
    ru: "SUN",
  },
  "header.subtitle": {
    en: "Search Understands Nuances",
    ru: "Search Understands Nuances",
  },

  // Hero
  "hero.title.1": {
    en: "Optimize for",
    ru: "Оптимизируйте для",
  },
  "hero.title.2": {
    en: "AI Search",
    ru: "ИИ Поиска",
  },
  "hero.description": {
    en: "Transform your web resources for generative search engines. Analyze and optimize content to ensure AI understands your nuances.",
    ru: "Трансформируйте ваши веб-ресурсы для генеративных поисковых систем. Анализируйте и оптимизируйте контент, чтобы ИИ понимал ваши нюансы.",
  },

  // Form
  "form.mode.url": {
    en: "Analyze URL",
    ru: "Анализ URL",
  },
  "form.mode.file": {
    en: "Upload HTML",
    ru: "Загрузить HTML",
  },
  "form.url.label": {
    en: "Website URL",
    ru: "URL веб-сайта",
  },
  "form.url.placeholder": {
    en: "https://example.com",
    ru: "https://example.com",
  },
  "form.url.description": {
    en: "Enter the URL of the webpage you want to optimize for AI search",
    ru: "Введите URL веб-страницы, которую вы хотите оптимизировать для поиска ИИ",
  },
  "form.file.label": {
    en: "HTML File",
    ru: "HTML файл",
  },
  "form.file.description": {
    en: "Upload an HTML file to analyze and optimize for generative search",
    ru: "Загрузите HTML-файл для анализа и оптимизации для генеративного поиска",
  },
  "form.submit": {
    en: "Optimize Now",
    ru: "Оптимизировать",
  },
  "form.analyzing": {
    en: "Analyzing...",
    ru: "Анализ...",
  },

  // Features
  "feature.1.title": {
    en: "AI-Powered Analysis",
    ru: "Анализ на основе ИИ",
  },
  "feature.1.description": {
    en: "Advanced algorithms understand content context and semantic meaning",
    ru: "Продвинутые алгоритмы понимают контекст и семантическое значение контента",
  },
  "feature.2.title": {
    en: "Local Processing",
    ru: "Локальная обработка",
  },
  "feature.2.description": {
    en: "Run everything locally with complete control over your data",
    ru: "Запускайте все локально с полным контролем над вашими данными",
  },
  "feature.3.title": {
    en: "Instant Optimization",
    ru: "Мгновенная оптимизация",
  },
  "feature.3.description": {
    en: "Get actionable insights and improvements in real-time",
    ru: "Получайте практические идеи и улучшения в режиме реального времени",
  },

  // Footer
  "footer.text": {
    en: "AI-Powered Web Optimization",
    ru: "Веб-оптимизация на основе ИИ",
  },

  // Analytics
  "analytics.score.excellent": {
    en: "Excellent",
    ru: "Отлично",
  },
  "analytics.score.good": {
    en: "Good",
    ru: "Хорошо",
  },
  "analytics.score.fair": {
    en: "Fair",
    ru: "Удовлетворительно",
  },
  "analytics.score.needs": {
    en: "Needs Work",
    ru: "Требует улучшения",
  },
  "analytics.score.label": {
    en: "AI Optimization Score",
    ru: "Оценка оптимизации ИИ",
  },
  "analytics.description": {
    en: "Your content has been analyzed for AI search optimization. Below are detailed metrics and improvement suggestions.",
    ru: "Ваш контент проанализирован для оптимизации поиска ИИ. Ниже представлены подробные метрики и предложения по улучшению.",
  },
  "analytics.metrics.semantic": {
    en: "Semantic Clarity",
    ru: "Семантическая ясность",
  },
  "analytics.metrics.structure": {
    en: "Structure Quality",
    ru: "Качество структуры",
  },
  "analytics.metrics.relevance": {
    en: "Content Relevance",
    ru: "Релевантность контента",
  },
  "analytics.metrics.readability": {
    en: "AI Readability",
    ru: "Читаемость для ИИ",
  },
  "analytics.suggestions.title": {
    en: "Optimization Suggestions",
    ru: "Предложения по оптимизации",
  },
  "analytics.suggestions.none": {
    en: "Great job! No critical issues found.",
    ru: "Отличная работа! Критических проблем не обнаружено.",
  },
  "analytics.severity.high": {
    en: "HIGH",
    ru: "ВЫСОКАЯ",
  },
  "analytics.severity.medium": {
    en: "MEDIUM",
    ru: "СРЕДНЯЯ",
  },
  "analytics.severity.low": {
    en: "LOW",
    ru: "НИЗКАЯ",
  },

  // LLM testing translations
  "llm.badge": {
    en: "Verified & Tested",
    ru: "Проверено и протестировано",
  },
  "llm.title": {
    en: "Tested with Leading LLMs",
    ru: "Протестировано с ведущими LLM",
  },
  "llm.description": {
    en: "Our optimization results have been rigorously evaluated with multiple large language models to ensure maximum compatibility and effectiveness across different AI search platforms.",
    ru: "Наши результаты оптимизации были тщательно проверены с несколькими большими языковыми моделями для обеспечения максимальной совместимости и эффективности на различных платформах поиска ИИ.",
  },

  // DeepSeek
  "llm.deepseek.version": {
    en: "DeepSeek-V3",
    ru: "DeepSeek-V3",
  },
  "llm.deepseek.description": {
    en: "Advanced reasoning model excelling in semantic understanding and context analysis, providing deep insights into content structure.",
    ru: "Продвинутая модель рассуждений, превосходящая в семантическом понимании и анализе контекста, предоставляющая глубокие идеи о структуре контента.",
  },

  // Alice AI
  "llm.alice.version": {
    en: "Alice 2024",
    ru: "Alice 2024",
  },
  "llm.alice.description": {
    en: "Conversational AI optimized for natural language processing, delivering rapid analysis and human-friendly recommendations.",
    ru: "Разговорный ИИ, оптимизированный для обработки естественного языка, обеспечивающий быстрый анализ и понятные рекомендации.",
  },

  // Metrics
  "llm.metric.performance": {
    en: "Performance",
    ru: "Производительность",
  },
  "llm.metric.accuracy": {
    en: "Accuracy",
    ru: "Точность",
  },
  "llm.metric.speed": {
    en: "Speed",
    ru: "Скорость",
  },
  "llm.speed.fast": {
    en: "Fast",
    ru: "Быстро",
  },
  "llm.speed.very-fast": {
    en: "Very Fast",
    ru: "Очень быстро",
  },

  // Methodology
  "llm.methodology.title": {
    en: "Testing Methodology",
    ru: "Методология тестирования",
  },
  "llm.methodology.intro": {
    en: "Each LLM was evaluated through comprehensive testing protocols:",
    ru: "Каждая LLM была оценена с помощью комплексных протоколов тестирования:",
  },
  "llm.methodology.point1": {
    en: "Content Analysis: 500+ diverse web pages analyzed for semantic clarity, structure quality, and AI readability across multiple domains and content types.",
    ru: "Анализ контента: более 500 разнообразных веб-страниц проанализировано на семантическую ясность, качество структуры и читаемость ИИ в различных доменах и типах контента.",
  },
  "llm.methodology.point2": {
    en: "Performance Benchmarking: Response time, resource efficiency, and consistency measured under varying load conditions and content complexity levels.",
    ru: "Бенчмаркинг производительности: время отклика, эффективность ресурсов и консистентность измерены при различных условиях нагрузки и уровнях сложности контента.",
  },
  "llm.methodology.point3": {
    en: "Accuracy Validation: Output quality scored by comparing AI-generated recommendations against human expert evaluations and industry best practices.",
    ru: "Проверка точности: качество вывода оценено путем сравнения рекомендаций ИИ с оценками экспертов и лучшими практиками индустрии.",
  },
  "llm.methodology.point4": {
    en: "Cross-Model Comparison: Parallel testing to identify strengths, weaknesses, and optimal use cases for each LLM in content optimization scenarios.",
    ru: "Межмодельное сравнение: параллельное тестирование для выявления сильных и слабых сторон и оптимальных случаев использования каждой LLM в сценариях оптимизации контента.",
  },

  // Key Insights
  "llm.insights.title": {
    en: "Key Insights",
    ru: "Ключевые выводы",
  },
  "llm.insights.point1": {
    en: "DeepSeek excels at complex semantic analysis and understanding nuanced context, making it ideal for content-heavy websites and technical documentation.",
    ru: "DeepSeek превосходит в сложном семантическом анализе и понимании нюансированного контекста, что делает его идеальным для контент-насыщенных сайтов и технической документации.",
  },
  "llm.insights.point2": {
    en: "Alice AI provides faster response times with strong natural language understanding, perfect for conversational content and user-focused pages.",
    ru: "Alice AI обеспечивает более быстрое время отклика с сильным пониманием естественного языка, идеально для разговорного контента и страниц, ориентированных на пользователя.",
  },
  "llm.insights.point3": {
    en: "Both models showed 90%+ agreement on critical optimization recommendations, validating the reliability of our analysis framework.",
    ru: "Обе модели показали более 90% согласия по критическим рекомендациям оптимизации, подтверждая надежность нашей аналитической структуры.",
  },
  "llm.insights.point4": {
    en: "Combining insights from multiple LLMs provides comprehensive coverage and reduces bias, ensuring robust optimization strategies for diverse content.",
    ru: "Объединение идей из нескольких LLM обеспечивает всестороннее покрытие и снижает предвзятость, обеспечивая надежные стратегии оптимизации для разнообразного контента.",
  },
}

export function t(key: string, lang: Language): string {
  return translations[key]?.[lang] || key
}

export function translateIssue(issue: { description: string; suggestion: string }, lang: Language) {
  const issueTranslations: Record<string, { en: string; ru: string }> = {
    "Missing meta description": {
      en: "Missing meta description",
      ru: "Отсутствует мета-описание",
    },
    "Add a compelling meta description (150-160 characters) that summarizes your content for AI crawlers": {
      en: "Add a compelling meta description (150-160 characters) that summarizes your content for AI crawlers",
      ru: "Добавьте убедительное мета-описание (150-160 символов), которое резюмирует ваш контент для поисковых роботов ИИ",
    },
    "Weak heading structure": {
      en: "Weak heading structure",
      ru: "Слабая структура заголовков",
    },
    "Organize content with clear H1, H2, H3 hierarchy to help AI understand your content structure": {
      en: "Organize content with clear H1, H2, H3 hierarchy to help AI understand your content structure",
      ru: "Организуйте контент с четкой иерархией H1, H2, H3, чтобы помочь ИИ понять структуру контента",
    },
    "Low keyword density": {
      en: "Low keyword density",
      ru: "Низкая плотность ключевых слов",
    },
    "Include relevant keywords naturally throughout your content to improve AI discoverability": {
      en: "Include relevant keywords naturally throughout your content to improve AI discoverability",
      ru: "Включайте релевантные ключевые слова естественным образом в ваш контент для улучшения обнаруживаемости ИИ",
    },
    "Insufficient semantic markup": {
      en: "Insufficient semantic markup",
      ru: "Недостаточная семантическая разметка",
    },
    "Use schema.org structured data to help AI better understand your content context": {
      en: "Use schema.org structured data to help AI better understand your content context",
      ru: "Используйте структурированные данные schema.org, чтобы помочь ИИ лучше понять контекст контента",
    },
    "Poor content readability": {
      en: "Poor content readability",
      ru: "Плохая читаемость контента",
    },
    "Break up long paragraphs and use bullet points to make content more digestible for AI parsing": {
      en: "Break up long paragraphs and use bullet points to make content more digestible for AI parsing",
      ru: "Разбейте длинные абзацы и используйте маркированные списки для лучшего парсинга ИИ",
    },
  }

  return {
    description: issueTranslations[issue.description]?.[lang] || issue.description,
    suggestion: issueTranslations[issue.suggestion]?.[lang] || issue.suggestion,
  }
}
