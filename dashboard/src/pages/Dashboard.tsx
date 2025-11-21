import { Paper, Typography, Box, CircularProgress } from '@mui/material'
import { useDashboardStats } from '@/hooks/useAPI'
import StatsCard from '@/components/dashboard/StatsCard'
import DefectsByTypeChart from '@/components/dashboard/DefectsByTypeChart'
import DefectTimelineChart from '@/components/dashboard/DefectTimelineChart'
import SeverityDistributionChart from '@/components/dashboard/SeverityDistributionChart'
import DefectsByRegionChart from '@/components/dashboard/DefectsByRegionChart'
import { motion } from 'framer-motion'
import { Sparkles, BarChart3 } from 'lucide-react'

export default function Dashboard() {
  const { data: stats, isLoading, error } = useDashboardStats()

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    )
  }

  if (error) {
    return (
      <Box>
        <Typography color="error">Error loading dashboard data</Typography>
      </Box>
    )
  }

  if (!stats) return null

  return (
    <Box>
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Box 
          sx={{ 
            mb: 4, 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)',
              }}
            >
              <BarChart3 size={24} color="white" strokeWidth={2.5} />
            </Box>
            <Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#111827', mb: 0.5 }}>
                Dashboard Overview
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Sparkles size={16} color="#6366F1" />
                <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 500 }}>
                  Real-time monitoring of road infrastructure conditions
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </motion.div>

      {/* KPI Cards */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' },
          gap: 3,
          mb: 3,
        }}
      >
        <StatsCard
          title="Total Defects"
          value={stats.totalDefects}
          color="primary"
          icon="defects"
        />
        <StatsCard
          title="Critical Defects"
          value={stats.criticalDefects}
          color="error"
          icon="critical"
        />
        <StatsCard
          title="Segments Analyzed"
          value={stats.roadSegmentsAnalyzed}
          color="success"
          icon="segments"
        />
        <StatsCard
          title="Completion"
          value={`${stats.completionPercentage}%`}
          color="info"
          icon="completion"
        />
      </Box>

      {/* Charts */}
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
          gap: 3,
        }}
      >
        {[
          { title: 'Defects by Type', chart: <DefectsByTypeChart data={stats.defectsByType} /> },
          { title: 'Severity Distribution', chart: <SeverityDistributionChart data={stats.defectsBySeverity} /> },
          { title: 'Detection Timeline', chart: <DefectTimelineChart data={stats.timeline} /> },
          { title: 'Defects by Region', chart: <DefectsByRegionChart data={stats.defectsByRegion} /> },
        ].map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            <Paper 
              elevation={0}
              sx={{ 
                p: 3, 
                height: '100%',
                borderRadius: 3,
                border: '1px solid rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                '&:hover': {
                  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.12)',
                  transform: 'translateY(-4px)',
                },
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 2, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box
                  sx={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                  }}
                />
                {item.title}
              </Typography>
              {item.chart}
            </Paper>
          </motion.div>
        ))}
      </Box>
    </Box>
  )
}
