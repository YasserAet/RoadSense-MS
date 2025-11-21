import { Box, Paper, Typography } from '@mui/material'
import { useFilters } from '@/hooks/useFilters'
import { useDefects } from '@/hooks/useAPI'
import MapComponent from '@/components/map/MapComponent'
import MapFilters from '@/components/map/MapFilters'

export default function MapView() {
  const { filters, updateFilters, resetFilters, toggleDefectType, toggleSeverityLevel } =
    useFilters()
  const { data: defects, isLoading } = useDefects(filters)

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Interactive Map
      </Typography>

      <Paper sx={{ p: 2, mb: 2 }}>
        <MapFilters
          filters={filters}
          onFilterChange={updateFilters}
          onReset={resetFilters}
          onToggleDefectType={toggleDefectType}
          onToggleSeverityLevel={toggleSeverityLevel}
        />
      </Paper>

      <Paper sx={{ height: 'calc(100vh - 280px)', position: 'relative' }}>
        <MapComponent defects={defects || []} isLoading={isLoading} />
      </Paper>
    </Box>
  )
}
