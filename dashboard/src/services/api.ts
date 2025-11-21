import axios, { AxiosError } from 'axios'
import { API_BASE_URL, EXPORT_SIG_URL, PRIORITY_URL } from '@/config'
import type {
  Defect,
  RoadSegment,
  DashboardStats,
  MapFilter,
  APIError,
} from '@/types'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
})

const exportSigClient = axios.create({
  baseURL: EXPORT_SIG_URL,
  timeout: 60000,
})

const priorityClient = axios.create({
  baseURL: PRIORITY_URL,
  timeout: 30000,
})

// Error handler
const handleError = (error: AxiosError<APIError>): never => {
  if (error.response) {
    throw error.response.data
  } else if (error.request) {
    throw {
      code: 'NETWORK_ERROR',
      message: 'Network error. Please check your connection.',
    }
  } else {
    throw {
      code: 'UNKNOWN_ERROR',
      message: error.message || 'An unexpected error occurred.',
    }
  }
}

// Dashboard API
export const dashboardAPI = {
  getStats: async (): Promise<DashboardStats> => {
    try {
      const response = await apiClient.get('/dashboard/stats')
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },

  getDefects: async (filters?: MapFilter): Promise<Defect[]> => {
    try {
      const response = await apiClient.get('/dashboard/defects', {
        params: filters,
      })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },
}

// Priority API
export const priorityAPI = {
  getList: async (params?: {
    limit?: number
    offset?: number
    region?: string
    minSeverity?: string
  }): Promise<{ data: RoadSegment[]; total: number }> => {
    try {
      const response = await priorityClient.get('/priority/list', { params })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },

  getSegment: async (id: string): Promise<RoadSegment> => {
    try {
      const response = await priorityClient.get(`/priority/segment/${id}`)
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },

  recalculate: async (): Promise<{ message: string }> => {
    try {
      const response = await priorityClient.post('/priority/recalculate')
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },

  getInterventionPlan: async (budget?: number): Promise<RoadSegment[]> => {
    try {
      const response = await priorityClient.get('/priority/intervention-plan', {
        params: { budget },
      })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },
}

// Export API
export const exportAPI = {
  getGeoJSON: async (filters?: MapFilter): Promise<Blob> => {
    try {
      const response = await exportSigClient.get('/export/map', {
        params: { format: 'geojson', ...filters },
        responseType: 'blob',
      })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },

  getShapefile: async (): Promise<Blob> => {
    try {
      const response = await exportSigClient.get('/export/map', {
        params: { format: 'shapefile' },
        responseType: 'blob',
      })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },

  getMBTiles: async (zoomMin = 8, zoomMax = 18): Promise<Blob> => {
    try {
      const response = await exportSigClient.get('/export/mbtiles', {
        params: { zoom_min: zoomMin, zoom_max: zoomMax },
        responseType: 'blob',
      })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },
}

// Video upload API
export const videoAPI = {
  upload: async (
    file: File,
    onProgress?: (progress: number) => void
  ): Promise<{ id: string; message: string }> => {
    try {
      const formData = new FormData()
      formData.append('video', file)

      const response = await apiClient.post('/video/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        onUploadProgress: progressEvent => {
          if (onProgress && progressEvent.total) {
            const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total)
            onProgress(progress)
          }
        },
      })
      return response.data
    } catch (error) {
      return handleError(error as AxiosError<APIError>)
    }
  },
}

export default {
  dashboard: dashboardAPI,
  priority: priorityAPI,
  export: exportAPI,
  video: videoAPI,
}
