import { Box, Paper, Typography, TextField, Switch, FormControlLabel, Stack } from '@mui/material'
import { useState } from 'react'

export default function Settings() {
  const [settings, setSettings] = useState({
    mapCenterLat: 33.5731,
    mapCenterLng: -7.5898,
    defaultZoom: 12,
    darkMode: false,
    notifications: true,
    autoRefresh: true,
  })

  const handleChange = (field: string, value: any) => {
    setSettings(prev => ({ ...prev, [field]: value }))
  }

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Settings
      </Typography>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: 1 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Map Settings
            </Typography>

            <Stack spacing={2}>
              <Box sx={{ display: 'flex', gap: 2, flexDirection: { xs: 'column', sm: 'row' } }}>
                <TextField
                  fullWidth
                  type="number"
                  label="Default Latitude"
                  value={settings.mapCenterLat}
                  onChange={e => handleChange('mapCenterLat', parseFloat(e.target.value))}
                  inputProps={{ step: 0.0001 }}
                />
                <TextField
                  fullWidth
                  type="number"
                  label="Default Longitude"
                  value={settings.mapCenterLng}
                  onChange={e => handleChange('mapCenterLng', parseFloat(e.target.value))}
                  inputProps={{ step: 0.0001 }}
                />
              </Box>

              <TextField
                fullWidth
                type="number"
                label="Default Zoom Level"
                value={settings.defaultZoom}
                onChange={e => handleChange('defaultZoom', parseInt(e.target.value))}
                inputProps={{ min: 1, max: 18 }}
              />
            </Stack>
          </Paper>
        </Box>

        <Box sx={{ flex: 1 }}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Preferences
            </Typography>

            <Stack spacing={2}>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.darkMode}
                    onChange={e => handleChange('darkMode', e.target.checked)}
                  />
                }
                label="Dark Mode (Coming Soon)"
                disabled
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={settings.notifications}
                    onChange={e => handleChange('notifications', e.target.checked)}
                  />
                }
                label="Enable Notifications"
              />

              <FormControlLabel
                control={
                  <Switch
                    checked={settings.autoRefresh}
                    onChange={e => handleChange('autoRefresh', e.target.checked)}
                  />
                }
                label="Auto-refresh Dashboard"
              />
            </Stack>
          </Paper>
        </Box>
      </Box>
    </Box>
  )
}
