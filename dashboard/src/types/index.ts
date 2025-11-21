export interface Defect {
  id: string
  type: 'crack' | 'pothole' | 'other'
  severity: 'low' | 'medium' | 'high' | 'critical'
  coordinates: {
    lat: number
    lng: number
  }
  confidence: number
  detectedAt: string
  imageUrl?: string
  area?: number
  segmentId?: string
}

export interface RoadSegment {
  id: string
  segmentName: string
  geometry: {
    type: 'LineString'
    coordinates: number[][]
  }
  region: string
  trafficImportance: number
  lengthMeters: number
  totalDefects: number
  criticalCount: number
  highCount: number
  mediumCount: number
  lowCount: number
  averageSeverity: number
  priorityScore: number
  rank: number
  estimatedCost: number
  accessibilityScore: number
  createdAt: string
}

export interface DashboardStats {
  totalDefects: number
  criticalDefects: number
  roadSegmentsAnalyzed: number
  completionPercentage: number
  defectsByType: {
    cracks: number
    potholes: number
    other: number
  }
  defectsBySeverity: {
    low: number
    medium: number
    high: number
    critical: number
  }
  defectsByRegion: Array<{
    region: string
    count: number
  }>
  timeline: Array<{
    date: string
    count: number
  }>
}

export interface MapFilter {
  defectTypes: Array<'crack' | 'pothole' | 'other'>
  severityLevels: Array<'low' | 'medium' | 'high' | 'critical'>
  dateRange?: {
    start: string
    end: string
  }
  region?: string
}

export interface UploadFile {
  id: string
  name: string
  size: number
  progress: number
  status: 'pending' | 'uploading' | 'processing' | 'completed' | 'error'
  errorMessage?: string
  uploadedAt?: string
}

export interface Report {
  id: string
  name: string
  type: 'pdf' | 'excel' | 'geojson'
  parameters: {
    dateRange: { start: string; end: string }
    region?: string
    defectTypes?: string[]
  }
  status: 'generating' | 'ready' | 'error'
  downloadUrl?: string
  createdAt: string
}

export interface APIError {
  code: string
  message: string
  details?: Record<string, unknown>
}
