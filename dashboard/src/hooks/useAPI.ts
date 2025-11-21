import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { dashboardAPI, priorityAPI, exportAPI, videoAPI } from '@/services/api'
import type { MapFilter } from '@/types'

// Dashboard hooks
export const useDashboardStats = () => {
  return useQuery({
    queryKey: ['dashboard', 'stats'],
    queryFn: dashboardAPI.getStats,
    refetchInterval: 30000, // Refresh every 30 seconds
  })
}

export const useDefects = (filters?: MapFilter) => {
  return useQuery({
    queryKey: ['defects', filters],
    queryFn: () => dashboardAPI.getDefects(filters),
    enabled: true,
  })
}

// Priority hooks
export const usePriorityList = (params?: {
  limit?: number
  offset?: number
  region?: string
  minSeverity?: string
}) => {
  return useQuery({
    queryKey: ['priority', 'list', params],
    queryFn: () => priorityAPI.getList(params),
  })
}

export const useRoadSegment = (id: string) => {
  return useQuery({
    queryKey: ['priority', 'segment', id],
    queryFn: () => priorityAPI.getSegment(id),
    enabled: !!id,
  })
}

export const useRecalculatePriority = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: priorityAPI.recalculate,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['priority'] })
    },
  })
}

export const useInterventionPlan = (budget?: number) => {
  return useQuery({
    queryKey: ['priority', 'intervention-plan', budget],
    queryFn: () => priorityAPI.getInterventionPlan(budget),
    enabled: budget !== undefined && budget > 0,
  })
}

// Export hooks
export const useExportGeoJSON = () => {
  return useMutation({
    mutationFn: (filters?: MapFilter) => exportAPI.getGeoJSON(filters),
  })
}

export const useExportShapefile = () => {
  return useMutation({
    mutationFn: exportAPI.getShapefile,
  })
}

export const useExportMBTiles = () => {
  return useMutation({
    mutationFn: ({ zoomMin, zoomMax }: { zoomMin?: number; zoomMax?: number }) =>
      exportAPI.getMBTiles(zoomMin, zoomMax),
  })
}

// Video upload hook
export const useVideoUpload = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({
      file,
      onProgress,
    }: {
      file: File
      onProgress?: (progress: number) => void
    }) => videoAPI.upload(file, onProgress),
    onSuccess: () => {
      // Invalidate relevant queries after successful upload
      queryClient.invalidateQueries({ queryKey: ['defects'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
    },
  })
}
