export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api'
export const EXPORT_SIG_URL = import.meta.env.VITE_EXPORT_SIG_URL || 'http://localhost:3003'
export const PRIORITY_URL = import.meta.env.VITE_PRIORITY_URL || 'http://localhost:3004'

export const MAP_CONFIG = {
  center: {
    lat: Number(import.meta.env.VITE_MAP_CENTER_LAT) || 33.5731,
    lng: Number(import.meta.env.VITE_MAP_CENTER_LNG) || -7.5898,
  },
  defaultZoom: Number(import.meta.env.VITE_MAP_DEFAULT_ZOOM) || 12,
  minZoom: 8,
  maxZoom: 18,
}

export const SEVERITY_COLORS = {
  low: '#4caf50',
  medium: '#ff9800',
  high: '#ff5722',
  critical: '#d32f2f',
}

export const DEFECT_TYPE_ICONS = {
  crack: '🔴',
  pothole: '⚠️',
  other: '❓',
}

export const FILE_UPLOAD_CONFIG = {
  maxSizeMB: 2048, // 2GB
  acceptedFormats: ['video/mp4', 'video/avi', 'video/x-msvideo'],
  acceptedExtensions: ['.mp4', '.avi'],
}
