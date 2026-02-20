export interface TrendFilters {
  region: string
  domain: string
  audience_target?: string
  sexual_orientation?: string
  religion?: string
  time_range?: string
}

export interface Insight {
  category: string
  title: string
  description: string
  confidence: number
}

export interface Recommendation {
  priority: 'high' | 'medium' | 'low'
  action: string
  rationale: string
  expected_impact: string
}

export interface AnalysisResponse {
  id: number
  status: string
  trends_found: number
  insights: Insight[]
  recommendations: Recommendation[]
  brief: string
  processing_time: number
  created_at: string
}

export interface AnalysisRequest {
  filters: TrendFilters
  include_brief?: boolean
  include_recommendations?: boolean
}
