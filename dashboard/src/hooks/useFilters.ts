import { useState, useCallback } from 'react'
import type { MapFilter } from '@/types'

export const useFilters = () => {
  const [filters, setFilters] = useState<MapFilter>({
    defectTypes: ['crack', 'pothole', 'other'],
    severityLevels: ['low', 'medium', 'high', 'critical'],
  })

  const updateFilters = useCallback((newFilters: Partial<MapFilter>) => {
    setFilters(prev => ({ ...prev, ...newFilters }))
  }, [])

  const resetFilters = useCallback(() => {
    setFilters({
      defectTypes: ['crack', 'pothole', 'other'],
      severityLevels: ['low', 'medium', 'high', 'critical'],
    })
  }, [])

  const toggleDefectType = useCallback((type: 'crack' | 'pothole' | 'other') => {
    setFilters(prev => ({
      ...prev,
      defectTypes: prev.defectTypes.includes(type)
        ? prev.defectTypes.filter(t => t !== type)
        : [...prev.defectTypes, type],
    }))
  }, [])

  const toggleSeverityLevel = useCallback(
    (level: 'low' | 'medium' | 'high' | 'critical') => {
      setFilters(prev => ({
        ...prev,
        severityLevels: prev.severityLevels.includes(level)
          ? prev.severityLevels.filter(l => l !== level)
          : [...prev.severityLevels, level],
      }))
    },
    []
  )

  return {
    filters,
    updateFilters,
    resetFilters,
    toggleDefectType,
    toggleSeverityLevel,
  }
}
