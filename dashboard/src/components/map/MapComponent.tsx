import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import 'leaflet.markercluster'
import { MAP_CONFIG, SEVERITY_COLORS } from '@/config'
import type { Defect } from '@/types'
import { Box, CircularProgress } from '@mui/material'

interface MapComponentProps {
  defects: Defect[]
  isLoading: boolean
}

// Fix default marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

export default function MapComponent({ defects, isLoading }: MapComponentProps) {
  const mapContainer = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<L.Map | null>(null)
  const markersLayer = useRef<L.MarkerClusterGroup | null>(null)

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return

    // Initialize map
    const map = L.map(mapContainer.current).setView(
      [MAP_CONFIG.center.lat, MAP_CONFIG.center.lng],
      MAP_CONFIG.defaultZoom
    )

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenStreetMap contributors',
      maxZoom: MAP_CONFIG.maxZoom,
      minZoom: MAP_CONFIG.minZoom,
    }).addTo(map)

    // Initialize marker cluster group
    markersLayer.current = L.markerClusterGroup({
      maxClusterRadius: 50,
      spiderfyOnMaxZoom: true,
      showCoverageOnHover: false,
    })

    map.addLayer(markersLayer.current)
    mapInstance.current = map

    return () => {
      map.remove()
      mapInstance.current = null
    }
  }, [])

  useEffect(() => {
    if (!markersLayer.current || !defects) return

    // Clear existing markers
    markersLayer.current.clearLayers()

    // Add markers for each defect
    defects.forEach(defect => {
      const color = SEVERITY_COLORS[defect.severity]

      const icon = L.divIcon({
        className: 'custom-defect-marker',
        html: `<div style="background-color: ${color}; width: 20px; height: 20px; border-radius: 50%; border: 2px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      })

      const marker = L.marker([defect.coordinates.lat, defect.coordinates.lng], {
        icon,
      })

      const popupContent = `
        <div style="min-width: 200px;">
          <h3 style="margin: 0 0 10px 0; font-size: 14px;">
            ${defect.type.charAt(0).toUpperCase() + defect.type.slice(1)}
          </h3>
          <p style="margin: 5px 0;"><strong>Severity:</strong> ${defect.severity}</p>
          <p style="margin: 5px 0;"><strong>Confidence:</strong> ${(defect.confidence * 100).toFixed(1)}%</p>
          <p style="margin: 5px 0;"><strong>Detected:</strong> ${new Date(defect.detectedAt).toLocaleDateString()}</p>
          ${defect.imageUrl ? `<img src="${defect.imageUrl}" style="width: 100%; margin-top: 10px; border-radius: 4px;" />` : ''}
        </div>
      `

      marker.bindPopup(popupContent)
      markersLayer.current!.addLayer(marker)
    })
  }, [defects])

  if (isLoading) {
    return (
      <Box
        display="flex"
        justifyContent="center"
        alignItems="center"
        height="100%"
        position="absolute"
        top={0}
        left={0}
        right={0}
        bottom={0}
        bgcolor="rgba(255, 255, 255, 0.8)"
        zIndex={1000}
      >
        <CircularProgress />
      </Box>
    )
  }

  return <div ref={mapContainer} style={{ width: '100%', height: '100%' }} />
}
