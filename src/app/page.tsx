'use client'

import { useState } from 'react'
import TrendFilterForm from '@/components/TrendFilterForm'
import AnalysisResults from '@/components/AnalysisResults'
import { TrendFilters, AnalysisResponse } from '@/types'

export default function Home() {
  const [analysis, setAnalysis] = useState<AnalysisResponse | null>(null)
  const [loading, setLoading] = useState(false)

  const handleAnalysisComplete = (result: AnalysisResponse) => {
    setAnalysis(result)
    setLoading(false)
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-slate-900">
            Trend Analyzer
          </h1>
          <p className="mt-2 text-slate-600">
            AI-powered trend analysis across regions, domains, and demographics
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Filter Form */}
          <div className="lg:col-span-1">
            <TrendFilterForm
              onAnalysisComplete={handleAnalysisComplete}
              setLoading={setLoading}
            />
          </div>

          {/* Results */}
          <div className="lg:col-span-2">
            {loading && (
              <div className="bg-white rounded-lg shadow-md p-8 text-center">
                <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-primary-600 border-r-transparent"></div>
                <p className="mt-4 text-slate-600">Analyzing trends...</p>
              </div>
            )}

            {!loading && analysis && (
              <AnalysisResults analysis={analysis} />
            )}

            {!loading && !analysis && (
              <div className="bg-white rounded-lg shadow-md p-12 text-center">
                <div className="text-6xl mb-4">📊</div>
                <h2 className="text-2xl font-semibold text-slate-900 mb-2">
                  Ready to Analyze Trends
                </h2>
                <p className="text-slate-600">
                  Fill in the filters on the left and click &quot;Analyze Trends&quot; to get started
                </p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-16 bg-white border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <p className="text-center text-slate-500 text-sm">
            Powered by AI • Multi-Agent Analysis • Real-time Web Scraping
          </p>
        </div>
      </footer>
    </main>
  )
}
