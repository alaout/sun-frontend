"use client"

import { useState, useEffect } from "react"
import { Card } from "@/components/ui/card"
import { t, translateIssue, type Language } from "@/lib/translations"

interface AnalyticsData {
  score: number
  title: string
  issues: Array<{
    id: string
    severity: "high" | "medium" | "low"
    description: string
    suggestion: string
  }>
  metrics: {
    semanticClarity: number
    structureQuality: number
    contentRelevance: number
    aiReadability: number
  }
}

interface AnalyticsDashboardProps {
  data: AnalyticsData
  onImprove: (issueId: string) => Promise<void>
  language: Language
}

export default function AnalyticsDashboard({ data, onImprove, language }: AnalyticsDashboardProps) {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setTimeout(() => setIsVisible(true), 100)
  }, [])

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-green-500"
    if (score >= 60) return "text-yellow-500"
    if (score >= 40) return "text-orange-500"
    return "text-red-500"
  }

  const getScoreLabel = (score: number) => {
    if (score >= 80) return t("analytics.score.excellent", language)
    if (score >= 60) return t("analytics.score.good", language)
    if (score >= 40) return t("analytics.score.fair", language)
    return t("analytics.score.needs", language)
  }

  const getGaugeColor = (score: number) => {
    if (score >= 80) return "#22c55e" // green
    if (score >= 60) return "#eab308" // yellow
    if (score >= 40) return "#f97316" // orange
    return "#ef4444" // red
  }

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-500/10 text-red-500 border-red-500/20"
      case "medium":
        return "bg-orange-500/10 text-orange-500 border-orange-500/20"
      case "low":
        return "bg-yellow-500/10 text-yellow-500 border-yellow-500/20"
      default:
        return "bg-muted text-muted-foreground border-border"
    }
  }

  return (
    <div
      className={`space-y-6 transition-all duration-1000 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
    >
      {/* Score Overview Card */}
      <Card className="p-8 bg-card border-border">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Circular Gauge */}
          <div className="flex flex-col items-center justify-center">
            <CircularGauge score={data.score} color={getGaugeColor(data.score)} />
            <div className="mt-4 text-center">
              <p className={`text-2xl font-bold ${getScoreColor(data.score)}`}>{getScoreLabel(data.score)}</p>
              <p className="text-sm text-muted-foreground mt-1">{t("analytics.score.label", language)}</p>
            </div>
          </div>

          {/* Content Info */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h3 className="text-xl font-semibold mb-2">{data.title}</h3>
              <p className="text-muted-foreground">{t("analytics.description", language)}</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 gap-4">
              <MetricBar
                label={t("analytics.metrics.semantic", language)}
                value={data.metrics.semanticClarity}
                color={getGaugeColor(data.metrics.semanticClarity)}
              />
              <MetricBar
                label={t("analytics.metrics.structure", language)}
                value={data.metrics.structureQuality}
                color={getGaugeColor(data.metrics.structureQuality)}
              />
              <MetricBar
                label={t("analytics.metrics.relevance", language)}
                value={data.metrics.contentRelevance}
                color={getGaugeColor(data.metrics.contentRelevance)}
              />
              <MetricBar
                label={t("analytics.metrics.readability", language)}
                value={data.metrics.aiReadability}
                color={getGaugeColor(data.metrics.aiReadability)}
              />
            </div>
          </div>
        </div>
      </Card>

      {/* Issues & Improvements */}
      <Card className="p-8 bg-card border-border">
        <div className="flex items-center gap-2 mb-6">
          <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
            />
          </svg>
          <h3 className="text-xl font-semibold">{t("analytics.suggestions.title", language)}</h3>
        </div>

        <div className="space-y-4">
          {data.issues.length > 0 ? (
            data.issues.map((issue) => {
              const translated = translateIssue(issue, language)
              return (
                <div
                  key={issue.id}
                  className="flex flex-col gap-3 p-5 rounded-lg border bg-card hover:bg-accent/5 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-medium px-2 py-1 rounded-full border ${getSeverityColor(issue.severity)}`}
                      >
                        {t(`analytics.severity.${issue.severity}`, language)}
                      </span>
                      <p className="font-medium">{translated.description}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{translated.suggestion}</p>
                  </div>
                </div>
              )
            })
          ) : (
            <div className="text-center py-8 text-muted-foreground">
              <svg
                className="w-12 h-12 mx-auto mb-3 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              <p>{t("analytics.suggestions.none", language)}</p>
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}

// Circular Gauge Component
function CircularGauge({ score, color }: { score: number; color: string }) {
  const [animatedScore, setAnimatedScore] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedScore(score)
    }, 100)
    return () => clearTimeout(timer)
  }, [score])

  const radius = 70
  const circumference = 2 * Math.PI * radius
  const offset = circumference - (animatedScore / 100) * circumference

  return (
    <div className="relative w-48 h-48">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 160 160">
        {/* Background circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="none"
          className="text-muted/30"
        />
        {/* Progress circle */}
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke={color}
          strokeWidth="12"
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1s ease-in-out",
          }}
        />
      </svg>
      {/* Center text */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center">
          <p className="text-4xl font-bold" style={{ color }}>
            {Math.round(animatedScore)}
          </p>
          <p className="text-sm text-muted-foreground">/ 100</p>
        </div>
      </div>
    </div>
  )
}

// Metric Bar Component
function MetricBar({ label, value, color }: { label: string; value: number; color: string }) {
  const [animatedValue, setAnimatedValue] = useState(0)

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedValue(value)
    }, 200)
    return () => clearTimeout(timer)
  }, [value])

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium">{label}</span>
        <span className="text-sm font-bold" style={{ color }}>
          {Math.round(value)}%
        </span>
      </div>
      <div className="h-2 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: `${animatedValue}%`,
            backgroundColor: color,
          }}
        />
      </div>
    </div>
  )
}
