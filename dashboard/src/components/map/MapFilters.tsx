import Box from '@mui/material/Box'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import Checkbox from '@mui/material/Checkbox'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Divider from '@mui/material/Divider'
import type { MapFilter } from '@/types'

interface MapFiltersProps {
  filters: MapFilter
  onFilterChange: (filters: Partial<MapFilter>) => void
  onReset: () => void
  onToggleDefectType: (type: 'crack' | 'pothole' | 'other') => void
  onToggleSeverityLevel: (level: 'low' | 'medium' | 'high' | 'critical') => void
}

export default function MapFilters({
  filters,
  onToggleDefectType,
  onToggleSeverityLevel,
  onReset,
}: MapFiltersProps) {
  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Defect Types
          </Typography>
          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.defectTypes.includes('crack')}
                  onChange={() => onToggleDefectType('crack')}
                />
              }
              label="Cracks"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.defectTypes.includes('pothole')}
                  onChange={() => onToggleDefectType('pothole')}
                />
              }
              label="Potholes"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.defectTypes.includes('other')}
                  onChange={() => onToggleDefectType('other')}
                />
              }
              label="Other"
            />
          </FormGroup>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Typography variant="subtitle1" gutterBottom fontWeight="bold">
            Severity Levels
          </Typography>
          <FormGroup>
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.severityLevels.includes('low')}
                  onChange={() => onToggleSeverityLevel('low')}
                  sx={{ color: '#4caf50', '&.Mui-checked': { color: '#4caf50' } }}
                />
              }
              label="Low"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.severityLevels.includes('medium')}
                  onChange={() => onToggleSeverityLevel('medium')}
                  sx={{ color: '#ff9800', '&.Mui-checked': { color: '#ff9800' } }}
                />
              }
              label="Medium"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.severityLevels.includes('high')}
                  onChange={() => onToggleSeverityLevel('high')}
                  sx={{ color: '#ff5722', '&.Mui-checked': { color: '#ff5722' } }}
                />
              }
              label="High"
            />
            <FormControlLabel
              control={
                <Checkbox
                  checked={filters.severityLevels.includes('critical')}
                  onChange={() => onToggleSeverityLevel('critical')}
                  sx={{ color: '#d32f2f', '&.Mui-checked': { color: '#d32f2f' } }}
                />
              }
              label="Critical"
            />
          </FormGroup>
        </Box>
      </Box>

      <Divider sx={{ my: 2 }} />

      <Box display="flex" justifyContent="flex-end">
        <Button variant="outlined" onClick={onReset}>
          Reset Filters
        </Button>
      </Box>
    </Box>
  )
}
