"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card } from "@/components/ui/card"
import AnalyticsDashboard from "@/components/analytics-dashboard"
import { t, type Language } from "@/lib/translations"

type InputMode = "url" | "file"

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

interface OptimizeFormProps {
  language: Language
}

export default function OptimizeForm({ language }: OptimizeFormProps) {
  const [mode, setMode] = useState<InputMode>("url")
  const [url, setUrl] = useState("")
  const [file, setFile] = useState<File | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<string | null>(null)
  const [analytics, setAnalytics] = useState<AnalyticsData | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setResult(null)
    setAnalytics(null)

    try {
      if (mode === "url") {
        const response = await fetch("/api/optimize", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "url", url }),
        })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to analyze URL")
        }

        if (data.analytics) {
          setAnalytics(data.analytics)
        }
        setResult(data.message || "URL optimization complete!")
      } else {
        if (!file) return

        const htmlContent = await file.text()

        const response = await fetch("/api/optimize", {
          method: "POST",
          headers: {
            "Content-Type": "text/html",
            "X-Filename": file.name,
            "X-Filesize": file.size.toString(),
          },
          body: htmlContent,
        })
        const data = await response.json()

        if (!response.ok) {
          throw new Error(data.error || "Failed to analyze file")
        }

        if (data.analytics) {
          setAnalytics(data.analytics)
        }
        setResult(data.message || "File optimization complete!")
      }
    } catch (error) {
      setResult("Error: " + (error instanceof Error ? error.message : "Unknown error"))
    } finally {
      setLoading(false)
    }
  }

  const handleImprove = async (issueId: string) => {
    try {
      const response = await fetch("/api/optimize/improve", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ issueId, url: mode === "url" ? url : undefined }),
      })
      const data = await response.json()

      if (data.updatedAnalytics) {
        setAnalytics(data.updatedAnalytics)
      }
    } catch (error) {
      console.error("Failed to apply improvement:", error)
    }
  }

  return (
    <div className="space-y-8">
      <Card className="p-8 bg-card border-border shadow-lg">
        <div className="flex gap-2 mb-8 p-1 bg-muted rounded-lg">
          <button
            type="button"
            onClick={() => setMode("url")}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition-all ${
              mode === "url"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              <span>{t("form.mode.url", language)}</span>
            </div>
          </button>
          <button
            type="button"
            onClick={() => setMode("file")}
            className={`flex-1 py-3 px-4 rounded-md font-medium transition-all ${
              mode === "file"
                ? "bg-primary text-primary-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              <span>{t("form.mode.file", language)}</span>
            </div>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === "url" ? (
            <div className="space-y-2">
              <label htmlFor="url" className="text-sm font-medium text-foreground block">
                {t("form.url.label", language)}
              </label>
              <Input
                id="url"
                type="url"
                placeholder={t("form.url.placeholder", language)}
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                required
                className="h-12 text-base"
              />
              <p className="text-xs text-muted-foreground">{t("form.url.description", language)}</p>
            </div>
          ) : (
            <div className="space-y-2">
              <label htmlFor="file" className="text-sm font-medium text-foreground block">
                {t("form.file.label", language)}
              </label>
              <div className="relative">
                <Input
                  id="file"
                  type="file"
                  accept=".html,.htm"
                  onChange={(e) => setFile(e.target.files?.[0] || null)}
                  required
                  className="h-12 text-base file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-primary file:text-primary-foreground hover:file:bg-primary/90"
                />
              </div>
              {file && (
                <div className="flex items-center gap-2 p-3 bg-primary/10 border border-primary/20 rounded-lg">
                  <svg className="w-5 h-5 text-primary shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                    />
                  </svg>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                    <p className="text-xs text-muted-foreground">{(file.size / 1024).toFixed(2)} KB</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFile(null)}
                    className="text-muted-foreground hover:text-foreground transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              )}
              <p className="text-xs text-muted-foreground">{t("form.file.description", language)}</p>
            </div>
          )}

          <Button
            type="submit"
            disabled={loading || (mode === "url" && !url) || (mode === "file" && !file)}
            className="w-full h-12 text-base font-medium bg-primary hover:bg-primary/90 text-primary-foreground"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  />
                </svg>
                <span>{t("form.analyzing", language)}</span>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
                <span>{t("form.submit", language)}</span>
              </div>
            )}
          </Button>
        </form>

        {result && !analytics && (
          <div className="mt-6 p-4 bg-secondary rounded-lg border border-primary/20">
            <p className="text-sm text-foreground">{result}</p>
          </div>
        )}
      </Card>

      {analytics && <AnalyticsDashboard data={analytics} onImprove={handleImprove} language={language} />}
    </div>
  )
}
