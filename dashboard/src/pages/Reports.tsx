import { Box, Paper, Typography, Button, TextField, MenuItem, Stack, Chip } from '@mui/material'
import { Download, FileJson, FolderArchive, Database, Calendar, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { useExportGeoJSON, useExportShapefile, useExportMBTiles } from '@/hooks/useAPI'
import { saveAs } from 'file-saver'
import { motion } from 'framer-motion'

export default function Reports() {
  const [dateRange, setDateRange] = useState({ start: '', end: '' })
  const [reportFormat, setReportFormat] = useState<'geojson' | 'shapefile' | 'mbtiles'>('geojson')

  const exportGeoJSON = useExportGeoJSON()
  const exportShapefile = useExportShapefile()
  const exportMBTiles = useExportMBTiles()

  const handleExport = async () => {
    try {
      let blob: Blob
      let filename: string

      switch (reportFormat) {
        case 'geojson':
          blob = await exportGeoJSON.mutateAsync(undefined)
          filename = `roadsense-export-${new Date().toISOString().split('T')[0]}.geojson`
          break
        case 'shapefile':
          blob = await exportShapefile.mutateAsync(undefined)
          filename = `roadsense-export-${new Date().toISOString().split('T')[0]}.zip`
          break
        case 'mbtiles':
          blob = await exportMBTiles.mutateAsync({ zoomMin: 8, zoomMax: 18 })
          filename = `roadsense-export-${new Date().toISOString().split('T')[0]}.mbtiles`
          break
        default:
          return
      }

      saveAs(blob, filename)
    } catch (error) {
      console.error('Export failed:', error)
    }
  }

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box sx={{ mb: 4, display: 'flex', alignItems: 'center', gap: 2 }}>
          <Box
            sx={{
              width: 48,
              height: 48,
              borderRadius: 2.5,
              background: 'linear-gradient(135deg, #F59E0B 0%, #EC4899 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 8px 16px rgba(245, 158, 11, 0.3)',
            }}
          >
            <Download size={24} color="white" strokeWidth={2.5} />
          </Box>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
              Reports & Export
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <Sparkles size={16} color="#F59E0B" />
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                Export your road analysis data in multiple formats
              </Typography>
            </Box>
          </Box>
        </Box>
      </motion.div>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          style={{ flex: 1 }}
        >
          <Paper 
            sx={{ 
              p: 3,
              border: '1px solid rgba(0, 0, 0, 0.08)',
              borderRadius: 3,
              background: 'linear-gradient(to bottom, white 0%, #FAFAFA 100%)',
            }}
          >
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 3 }}>
              <Box
                sx={{
                  width: 32,
                  height: 32,
                  borderRadius: 1.5,
                  background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <FileJson size={18} color="white" />
              </Box>
              <Typography variant="h6" sx={{ fontWeight: 600 }}>
                Generate Report
              </Typography>
            </Box>

            <Stack spacing={3}>
              <Box>
                <Typography variant="body2" sx={{ mb: 1.5, fontWeight: 500, color: '#374151' }}>
                  Export Format
                </Typography>
                <Stack direction="row" spacing={1} flexWrap="wrap" gap={1}>
                  {[
                    { value: 'geojson', label: 'GeoJSON', icon: FileJson, color: '#6366F1' },
                    { value: 'shapefile', label: 'Shapefile', icon: FolderArchive, color: '#EC4899' },
                    { value: 'mbtiles', label: 'MBTiles', icon: Database, color: '#10B981' },
                  ].map((format) => {
                    const Icon = format.icon
                    const isSelected = reportFormat === format.value
                    return (
                      <motion.div
                        key={format.value}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        <Chip
                          icon={<Icon size={16} />}
                          label={format.label}
                          onClick={() => setReportFormat(format.value as any)}
                          sx={{
                            px: 2,
                            py: 2.5,
                            height: 'auto',
                            fontSize: '0.9375rem',
                            fontWeight: 500,
                            border: `2px solid ${isSelected ? format.color : 'rgba(0,0,0,0.1)'}`,
                            background: isSelected ? `${format.color}15` : 'white',
                            color: isSelected ? format.color : '#6B7280',
                            '& .MuiChip-icon': {
                              color: isSelected ? format.color : '#6B7280',
                            },
                            '&:hover': {
                              background: `${format.color}10`,
                              borderColor: format.color,
                            },
                          }}
                        />
                      </motion.div>
                    )
                  })}
                </Stack>
              </Box>

              <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#374151', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Calendar size={14} />
                    Start Date
                  </Typography>
                  <TextField
                    fullWidth
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    value={dateRange.start}
                    onChange={e => setDateRange({ ...dateRange, start: e.target.value })}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover fieldset': {
                          borderColor: '#6366F1',
                        },
                      },
                    }}
                  />
                </Box>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="body2" sx={{ mb: 1, fontWeight: 500, color: '#374151', display: 'flex', alignItems: 'center', gap: 0.5 }}>
                    <Calendar size={14} />
                    End Date
                  </Typography>
                  <TextField
                    fullWidth
                    type="date"
                    InputLabelProps={{ shrink: true }}
                    value={dateRange.end}
                    onChange={e => setDateRange({ ...dateRange, end: e.target.value })}
                    sx={{
                      '& .MuiOutlinedInput-root': {
                        borderRadius: 2,
                        '&:hover fieldset': {
                          borderColor: '#6366F1',
                        },
                      },
                    }}
                  />
                </Box>
              </Box>

              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  onClick={handleExport}
                  disabled={exportGeoJSON.isPending || exportShapefile.isPending || exportMBTiles.isPending}
                  sx={{
                    py: 1.5,
                    background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                    borderRadius: 2,
                    fontSize: '1rem',
                    fontWeight: 600,
                    textTransform: 'none',
                    boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)',
                    '&:hover': {
                      background: 'linear-gradient(135deg, #4F46E5 0%, #DB2777 100%)',
                      boxShadow: '0 12px 24px rgba(99, 102, 241, 0.4)',
                    },
                  }}
                  startIcon={<Download size={20} />}
                >
                  {exportGeoJSON.isPending || exportShapefile.isPending || exportMBTiles.isPending
                    ? 'Exporting...'
                    : 'Generate & Download Report'}
                </Button>
              </motion.div>
            </Stack>
          </Paper>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ flex: 1 }}
        >
          <Paper 
            sx={{ 
              p: 3,
              border: '1px solid rgba(0, 0, 0, 0.08)',
              borderRadius: 3,
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 2 }}>
              Export Information
            </Typography>

            <Typography variant="body2" paragraph>
              <strong>GeoJSON:</strong> Standard geospatial format compatible with web mapping
              libraries and GIS software. Contains all defect data with coordinates and properties.
            </Typography>

            <Typography variant="body2" paragraph>
              <strong>Shapefile:</strong> Industry-standard GIS format compatible with QGIS,
              ArcGIS, and other professional GIS tools. Downloaded as a ZIP archive containing
              .shp, .shx, .dbf, and .prj files.
            </Typography>

            <Typography variant="body2" paragraph>
              <strong>MBTiles:</strong> Tiled map format optimized for offline use and mobile
              applications. Contains pre-rendered map tiles at multiple zoom levels.
            </Typography>
          </Paper>
        </motion.div>
      </Box>
    </Box>
  )
}
