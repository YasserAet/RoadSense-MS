import { Card, CardContent, Typography, Box, alpha } from '@mui/material'
import { AlertTriangle, TrendingUp, Route, CheckCircle2, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'

interface StatsCardProps {
  title: string
  value: string | number
  color: 'primary' | 'error' | 'success' | 'info'
  icon: 'defects' | 'critical' | 'segments' | 'completion'
}

const iconMap = {
  defects: AlertTriangle,
  critical: AlertTriangle,
  segments: Route,
  completion: CheckCircle2,
}

const colorMap = {
  primary: {
    gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    bg: '#6366F1',
    light: '#818CF8',
  },
  error: {
    gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    bg: '#EF4444',
    light: '#F87171',
  },
  success: {
    gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    bg: '#10B981',
    light: '#34D399',
  },
  info: {
    gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    bg: '#3B82F6',
    light: '#60A5FA',
  },
}

export default function StatsCard({ title, value, color, icon }: StatsCardProps) {
  const Icon = iconMap[icon]
  const colors = colorMap[color]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4 }}
    >
      <Card 
        sx={{ 
          position: 'relative',
          overflow: 'visible',
          height: '100%',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: 4,
            background: colors.gradient,
            borderRadius: '16px 16px 0 0',
          },
        }}
      >
        <CardContent sx={{ pb: '16px !important' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Box>
              <Typography 
                color="text.secondary" 
                variant="body2"
                sx={{ 
                  fontWeight: 500,
                  textTransform: 'uppercase',
                  fontSize: '0.75rem',
                  letterSpacing: '0.5px',
                  mb: 1,
                }}
              >
                {title}
              </Typography>
              <Typography 
                variant="h3" 
                sx={{ 
                  fontWeight: 700,
                  fontSize: '2.25rem',
                  color: '#111827',
                  mb: 0.5,
                }}
              >
                {value}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                <TrendingUp size={14} color={colors.bg} />
                <Typography variant="caption" sx={{ color: colors.bg, fontWeight: 600 }}>
                  +8.2% from last week
                </Typography>
              </Box>
            </Box>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <Box
                sx={{
                  width: 56,
                  height: 56,
                  borderRadius: 2.5,
                  background: colors.gradient,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  boxShadow: `0 8px 24px ${alpha(colors.bg, 0.35)}`,
                }}
              >
                <Icon size={28} color="white" strokeWidth={2.5} />
              </Box>
            </motion.div>
          </Box>
        </CardContent>
      </Card>
    </motion.div>
  )
}
