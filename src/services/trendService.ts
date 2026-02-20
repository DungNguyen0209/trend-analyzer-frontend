import { api } from '@/lib/api'
import { TrendFilters, AnalysisRequest, AnalysisResponse } from '@/types'

export const trendService = {
  async analyzeTrends(filters: TrendFilters): Promise<AnalysisResponse> {
    const request: AnalysisRequest = {
      filters,
      include_brief: true,
      include_recommendations: true,
    }

    const response = await api.post<AnalysisResponse>('/api/analysis/analyze', request)
    return response.data
  },

  async getAnalysis(id: number): Promise<AnalysisResponse> {
    const response = await api.get<AnalysisResponse>(`/api/analysis/${id}`)
    return response.data
  },

  async generateBrief(filters: TrendFilters): Promise<any> {
    const response = await api.post('/api/analysis/brief', filters)
    return response.data
  },
}
