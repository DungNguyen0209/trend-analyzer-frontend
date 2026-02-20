'use client'

import { AnalysisResponse } from '@/types'
import { TrendingUp, Lightbulb, Target, FileText, Clock } from 'lucide-react'

interface Props {
  analysis: AnalysisResponse
}

export default function AnalysisResults({ analysis }: Props) {
  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-lg shadow-md p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold mb-2">Analysis Complete</h2>
            <p className="text-primary-100">
              Found {analysis.trends_found} trending topics
            </p>
          </div>
          <div className="flex items-center space-x-2 text-primary-100">
            <Clock className="w-4 h-4" />
            <span className="text-sm">{analysis.processing_time}s</span>
          </div>
        </div>
      </div>

      {/* Insights */}
      {analysis.insights && analysis.insights.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Lightbulb className="w-6 h-6 text-yellow-500 mr-2" />
            <h3 className="text-xl font-semibold text-slate-900">
              Key Insights
            </h3>
          </div>
          
          <div className="space-y-4">
            {analysis.insights.map((insight, idx) => (
              <div key={idx} className="border-l-4 border-primary-500 pl-4">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <span className="inline-block px-2 py-1 text-xs font-medium bg-slate-100 text-slate-700 rounded mb-2">
                      {insight.category}
                    </span>
                    <h4 className="font-semibold text-slate-900 mb-1">
                      {insight.title}
                    </h4>
                    <p className="text-slate-600 text-sm">
                      {insight.description}
                    </p>
                  </div>
                  <div className="ml-4">
                    <span className="text-xs text-slate-500">
                      {Math.round(insight.confidence * 100)}% confident
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Recommendations */}
      {analysis.recommendations && analysis.recommendations.length > 0 && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <Target className="w-6 h-6 text-green-500 mr-2" />
            <h3 className="text-xl font-semibold text-slate-900">
              Recommendations
            </h3>
          </div>
          
          <div className="space-y-4">
            {analysis.recommendations.map((rec, idx) => {
              const priorityColors = {
                high: 'bg-red-100 text-red-800 border-red-300',
                medium: 'bg-yellow-100 text-yellow-800 border-yellow-300',
                low: 'bg-green-100 text-green-800 border-green-300',
              }
              
              return (
                <div key={idx} className="border border-slate-200 rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-semibold text-slate-900 flex-1">
                      {rec.action}
                    </h4>
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${priorityColors[rec.priority]}`}>
                      {rec.priority.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 mb-2">
                    <strong>Why:</strong> {rec.rationale}
                  </p>
                  <p className="text-sm text-slate-600">
                    <strong>Impact:</strong> {rec.expected_impact}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Brief */}
      {analysis.brief && (
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center mb-4">
            <FileText className="w-6 h-6 text-blue-500 mr-2" />
            <h3 className="text-xl font-semibold text-slate-900">
              Content Brief
            </h3>
          </div>
          
          <div className="prose prose-slate max-w-none">
            <div className="whitespace-pre-wrap text-slate-700">
              {analysis.brief}
            </div>
          </div>
          
          <div className="mt-6 pt-6 border-t border-slate-200">
            <button
              onClick={() => {
                const blob = new Blob([analysis.brief], { type: 'text/plain' })
                const url = URL.createObjectURL(blob)
                const a = document.createElement('a')
                a.href = url
                a.download = `trend-brief-${Date.now()}.txt`
                a.click()
                URL.revokeObjectURL(url)
              }}
              className="inline-flex items-center px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors"
            >
              <FileText className="w-4 h-4 mr-2" />
              Download Brief
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
