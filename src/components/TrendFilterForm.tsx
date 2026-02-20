'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import { TrendFilters, AnalysisResponse } from '@/types'
import { trendService } from '@/services/trendService'

interface Props {
  onAnalysisComplete: (result: AnalysisResponse) => void
  setLoading: (loading: boolean) => void
}

export default function TrendFilterForm({ onAnalysisComplete, setLoading }: Props) {
  const { register, handleSubmit, formState: { errors } } = useForm<TrendFilters>()

  const onSubmit = async (data: TrendFilters) => {
    setLoading(true)
    
    try {
      toast.loading('Analyzing trends...', { id: 'analysis' })
      
      const result = await trendService.analyzeTrends(data)
      
      toast.success(`Analysis complete! Found ${result.trends_found} trends`, { id: 'analysis' })
      onAnalysisComplete(result)
    } catch (error: any) {
      console.error('Analysis failed:', error)
      toast.error(error.response?.data?.detail || 'Analysis failed', { id: 'analysis' })
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-semibold text-slate-900 mb-6">
        Trend Filters
      </h2>

      {/* Region - Required */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Region <span className="text-red-500">*</span>
        </label>
        <select
          {...register('region', { required: 'Region is required' })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Select region...</option>
          <option value="Global">Global</option>
          <option value="US">United States</option>
          <option value="Vietnam">Vietnam</option>
          <option value="UK">United Kingdom</option>
          <option value="Japan">Japan</option>
          <option value="India">India</option>
          <option value="Brazil">Brazil</option>
        </select>
        {errors.region && (
          <p className="mt-1 text-sm text-red-600">{errors.region.message}</p>
        )}
      </div>

      {/* Domain - Required */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Domain <span className="text-red-500">*</span>
        </label>
        <select
          {...register('domain', { required: 'Domain is required' })}
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Select domain...</option>
          <option value="dance">Dance</option>
          <option value="food">Food</option>
          <option value="gaming">Gaming</option>
          <option value="fashion">Fashion</option>
          <option value="fitness">Fitness</option>
          <option value="tech">Technology</option>
          <option value="beauty">Beauty</option>
          <option value="education">Education</option>
          <option value="travel">Travel</option>
          <option value="music">Music</option>
        </select>
        {errors.domain && (
          <p className="mt-1 text-sm text-red-600">{errors.domain.message}</p>
        )}
      </div>

      {/* Audience Target - Optional */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Target Audience
        </label>
        <select
          {...register('audience_target')}
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="">Any audience...</option>
          <option value="Gen Z">Gen Z (1997-2012)</option>
          <option value="Millennials">Millennials (1981-1996)</option>
          <option value="Gen X">Gen X (1965-1980)</option>
          <option value="18-24">18-24 years</option>
          <option value="25-34">25-34 years</option>
          <option value="35-44">35-44 years</option>
          <option value="45+">45+ years</option>
        </select>
      </div>

      {/* Time Range - Optional */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Time Range
        </label>
        <select
          {...register('time_range')}
          defaultValue="7d"
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        >
          <option value="24h">Last 24 hours</option>
          <option value="7d">Last 7 days</option>
          <option value="30d">Last 30 days</option>
          <option value="90d">Last 90 days</option>
        </select>
      </div>

      {/* Sexual Orientation - Optional */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Sexual Orientation <span className="text-slate-400 text-xs">(optional)</span>
        </label>
        <input
          type="text"
          {...register('sexual_orientation')}
          placeholder="e.g., LGBTQ+, Heterosexual"
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
        <p className="mt-1 text-xs text-slate-500">
          Note: Limited data availability for this filter
        </p>
      </div>

      {/* Religion - Optional */}
      <div className="mb-6">
        <label className="block text-sm font-medium text-slate-700 mb-2">
          Religion <span className="text-slate-400 text-xs">(optional)</span>
        </label>
        <input
          type="text"
          {...register('religion')}
          placeholder="e.g., Christian, Muslim, Buddhist"
          className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
        />
        <p className="mt-1 text-xs text-slate-500">
          Note: Limited data availability for this filter
        </p>
      </div>

      <button
        type="submit"
        className="w-full bg-primary-600 text-white py-3 px-4 rounded-md font-medium hover:bg-primary-700 transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-primary-500"
      >
        Analyze Trends
      </button>

      <p className="mt-4 text-xs text-slate-500 text-center">
        Powered by AI • Multi-agent analysis
      </p>
    </form>
  )
}
