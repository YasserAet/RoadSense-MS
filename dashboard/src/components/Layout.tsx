import { ReactNode, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  IconButton,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Avatar,
  Stack,
  Badge,
  Chip,
} from '@mui/material'
import {
  Menu,
  LayoutDashboard,
  MapPin,
  ListOrdered,
  Upload,
  FileBarChart,
  Settings,
  Bell,
  TrendingUp,
  Activity,
} from 'lucide-react'
import { motion } from 'framer-motion'

const drawerWidth = 280

interface LayoutProps {
  children: ReactNode
}

const menuItems = [
  { text: 'Dashboard', icon: LayoutDashboard, path: '/dashboard', color: '#6366F1' },
  { text: 'Map View', icon: MapPin, path: '/map', color: '#EC4899' },
  { text: 'Priority List', icon: ListOrdered, path: '/priority', color: '#8B5CF6' },
  { text: 'Upload Video', icon: Upload, path: '/upload', color: '#10B981' },
  { text: 'Reports', icon: FileBarChart, path: '/reports', color: '#F59E0B' },
  { text: 'Settings', icon: Settings, path: '/settings', color: '#6B7280' },
]

export default function Layout({ children }: LayoutProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen)
  }

  const drawer = (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column', bgcolor: '#FAFAFA' }}>
      <Box sx={{ p: 3, pb: 2 }}>
        <Stack direction="row" spacing={1.5} alignItems="center">
          <motion.div
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <Box
              sx={{
                width: 48,
                height: 48,
                borderRadius: 2.5,
                background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: 700,
                fontSize: '1.25rem',
                boxShadow: '0 8px 16px rgba(99, 102, 241, 0.3)',
              }}
            >
              <Activity size={24} />
            </Box>
          </motion.div>
          <Box>
            <Typography variant="h6" sx={{ fontWeight: 700, fontSize: '1.125rem', color: '#111827' }}>
              RoadSense
            </Typography>
            <Stack direction="row" spacing={0.5} alignItems="center">
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                AI Road Analysis
              </Typography>
              <Chip 
                label="PRO" 
                size="small" 
                sx={{ 
                  height: 16, 
                  fontSize: '0.625rem',
                  background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                  color: 'white',
                  fontWeight: 600,
                }} 
              />
            </Stack>
          </Box>
        </Stack>
      </Box>
      <Divider sx={{ opacity: 0.6 }} />
      <List sx={{ px: 2, py: 2, flexGrow: 1 }}>
        {menuItems.map((item, index) => {
          const Icon = item.icon
          const isSelected = location.pathname === item.path
          return (
            <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                style={{ width: '100%' }}
              >
                <ListItemButton
                  selected={isSelected}
                  onClick={() => {
                    navigate(item.path)
                    setMobileOpen(false)
                  }}
                  sx={{
                    borderRadius: 2,
                    py: 1.25,
                    px: 2,
                    position: 'relative',
                    overflow: 'hidden',
                    '&.Mui-selected': {
                      background: `linear-gradient(90deg, ${item.color}15 0%, ${item.color}08 100%)`,
                      borderLeft: `3px solid ${item.color}`,
                      '& .MuiListItemText-primary': {
                        color: item.color,
                        fontWeight: 600,
                      },
                    },
                    '&:hover': {
                      background: `${item.color}08`,
                    },
                  }}
                >
                  <ListItemIcon sx={{ minWidth: 40, color: isSelected ? item.color : '#6B7280' }}>
                    <Icon size={20} strokeWidth={2.5} />
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{
                      fontSize: '0.9375rem',
                      fontWeight: 500,
                    }}
                  />
                  {isSelected && (
                    <motion.div
                      layoutId="activeTab"
                      style={{
                        position: 'absolute',
                        right: 8,
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        background: item.color,
                      }}
                    />
                  )}
                </ListItemButton>
              </motion.div>
            </ListItem>
          )
        })}
      </List>
    </Box>
  )

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
          bgcolor: 'white',
          color: '#111827',
          borderBottom: '1px solid rgba(0, 0, 0, 0.08)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <IconButton
              color="inherit"
              aria-label="open drawer"
              edge="start"
              onClick={handleDrawerToggle}
              sx={{ mr: 2, display: { sm: 'none' } }}
            >
              <Menu size={24} />
            </IconButton>
            <Box>
              <Typography variant="h6" noWrap sx={{ fontWeight: 600, fontSize: '1.25rem' }}>
                Intelligent Road Analysis
              </Typography>
              <Typography variant="caption" sx={{ color: '#6B7280' }}>
                Real-time infrastructure monitoring
              </Typography>
            </Box>
          </Box>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }}>
              <IconButton 
                sx={{ 
                  color: '#6B7280',
                  '&:hover': { 
                    bgcolor: 'rgba(99, 102, 241, 0.08)', 
                    color: '#6366F1',
                  },
                }}
              >
                <Badge 
                  badgeContent={3} 
                  color="error"
                  sx={{
                    '& .MuiBadge-badge': {
                      fontSize: '0.625rem',
                      height: 18,
                      minWidth: 18,
                      fontWeight: 600,
                    }
                  }}
                >
                  <Bell size={20} />
                </Badge>
              </IconButton>
            </motion.div>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                px: 1.5,
                py: 0.5,
                borderRadius: 2,
                border: '1px solid rgba(0,0,0,0.08)',
                bgcolor: '#F9FAFB',
              }}
            >
              <TrendingUp size={16} color="#10B981" />
              <Typography variant="caption" sx={{ fontWeight: 600, color: '#10B981' }}>
                +12.5%
              </Typography>
            </Box>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Avatar 
                sx={{ 
                  width: 40, 
                  height: 40,
                  background: 'linear-gradient(135deg, #6366F1 0%, #EC4899 100%)',
                  fontWeight: 600,
                  cursor: 'pointer',
                  border: '2px solid white',
                  boxShadow: '0 2px 8px rgba(99, 102, 241, 0.3)',
                }}
              >
                A
              </Avatar>
            </motion.div>
          </Stack>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="navigation"
      >
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true,
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, sm: 3, md: 4 },
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          minHeight: '100vh',
          bgcolor: '#F9FAFB',
        }}
      >
        <Toolbar />
        <Box sx={{ mt: 2 }}>
          {children}
        </Box>
      </Box>
    </Box>
  )
}
