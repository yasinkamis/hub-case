import { useState } from 'react'
import {
  Box,
  Container,
  AppBar,
  Toolbar,
  Typography,
  Button,
  Tabs,
  Tab,
  Paper
} from '@mui/material'
import { Logout, LocalShipping, Inventory } from '@mui/icons-material'
import { useNavigate } from 'react-router-dom'
import DeliveryForm from '../components/DeliveryForm'
import PickupForm from '../components/PickupForm'

function TabPanel({ children, value, index }) {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
    >
      {value === index && (
        <Box sx={{ py: 3 }}>
          {children}
        </Box>
      )}
    </div>
  )
}

function Dashboard({ onLogout }) {
  const navigate = useNavigate()
  const [tabValue, setTabValue] = useState(0)

  const handleLogout = () => {
    onLogout()
    navigate('/login')
  }

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue)
  }

  return (
    <Box sx={{ minHeight: '100vh', bgcolor: 'background.default' }}>
      <AppBar
        position="sticky"
        sx={{
          background: 'linear-gradient(90deg, #0f0f0f, #1a1a1a)',
          boxShadow: '0px 2px 10px rgba(0,0,0,0.3)'
        }}
      >
        <Toolbar>
          <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
            <img
              src="/32Bit_TransparentBG_1500x434 (2).png"
              alt="32bit Logo"
              style={{
                maxWidth: '150px',
                height: 'auto',
                marginRight: '16px'
              }}
            />
            <Typography variant="h6" component="div">
              Kargo Yönetim Sistemi
            </Typography>
          </Box>
          <Button
            color="inherit"
            onClick={handleLogout}
            startIcon={<Logout />}
            sx={{
              '&:hover': {
                bgcolor: 'rgba(255, 255, 255, 0.08)'
              }
            }}
          >
            Çıkış Yap
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 3, mb: 3 }}>
        <Paper
          sx={{
            background: 'linear-gradient(145deg, rgba(30, 30, 35, 0.95) 0%, rgba(20, 20, 25, 0.98) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          <Tabs
            value={tabValue}
            onChange={handleTabChange}
            sx={{
              borderBottom: 1,
              borderColor: 'divider',
              px: 2
            }}
          >
            <Tab
              icon={<LocalShipping />}
              iconPosition="start"
              label="Kargo Teslim Etme"
              id="tab-0"
              aria-controls="tabpanel-0"
            />
            <Tab
              icon={<Inventory />}
              iconPosition="start"
              label="Kargo Teslim Alma"
              id="tab-1"
              aria-controls="tabpanel-1"
            />
          </Tabs>

          <Box sx={{ p: 3 }}>
            <TabPanel value={tabValue} index={0}>
              <DeliveryForm />
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <PickupForm />
            </TabPanel>
          </Box>
        </Paper>
      </Container>
    </Box>
  )
}

export default Dashboard
