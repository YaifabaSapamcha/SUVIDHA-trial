import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Button, Grid, Paper } from '@mui/material'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import AdminPanelSettingsIcon from '@mui/icons-material/AdminPanelSettings'
import TrackChangesIcon from '@mui/icons-material/TrackChanges'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import LoginIcon from '@mui/icons-material/Login'
import { ServiceCard } from '../components/ServiceCard'
import { useKiosk } from '../context/KioskContext'
import { useEffect } from 'react'

export function HomePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { incrementSession } = useKiosk()

  useEffect(() => {
    incrementSession()
  }, [incrementSession])

  return (
    <Box className="max-w-4xl mx-auto">
      <Typography variant="h4" component="h2" className="text-center mb-2 font-bold text-primary" id="welcome-heading">
        {t('home.welcome')}
      </Typography>
      <Typography variant="body1" className="text-center text-slate-600 mb-2">
        {t('app.tagline')}
      </Typography>
      <Typography variant="body2" className="text-center text-slate-500 mb-6">
        {t('home.selectService')}
      </Typography>

      {/* Quick actions: Status, Documents, Login – touch-optimized for kiosk */}
      <Paper className="p-4 mb-6 rounded-xl bg-primary/5 border border-primary/20">
        <Typography variant="subtitle2" className="mb-3 font-semibold text-slate-600">
          {t('home.quickActions')}
        </Typography>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={4}>
            <Button
              variant="contained"
              size="large"
              fullWidth
              startIcon={<TrackChangesIcon />}
              onClick={() => navigate('/status')}
              className="min-h-[56px]"
              aria-label={t('services.checkStatus')}
            >
              {t('services.checkStatus')}
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              fullWidth
              startIcon={<CloudUploadIcon />}
              onClick={() => navigate('/documents')}
              className="min-h-[56px]"
              aria-label={t('documents.title')}
            >
              {t('documents.title')}
            </Button>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Button
              variant="outlined"
              size="large"
              fullWidth
              startIcon={<LoginIcon />}
              onClick={() => navigate('/auth')}
              className="min-h-[56px]"
              aria-label={t('auth.login')}
            >
              {t('auth.login')}
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {/* Three pillars: Electricity | Gas | Municipal (Water, Waste, Grievances) */}
      <Typography variant="subtitle2" className="mb-3 font-semibold text-slate-600">
        {t('home.civicServices')}
      </Typography>
      <Grid container spacing={3} role="navigation" aria-label="Service selection">
        {(['electricity', 'gas', 'water', 'sanitation', 'grievances'] as const).map((service) => (
          <Grid item xs={6} sm={4} key={service}>
            <ServiceCard service={service} />
          </Grid>
        ))}
      </Grid>

      <Box className="mt-8 flex flex-col sm:flex-row gap-4 justify-center flex-wrap">
        <Button
          variant="outlined"
          color="warning"
          size="large"
          startIcon={<WarningAmberIcon />}
          onClick={() => navigate('/emergency')}
          className="min-h-[56px]"
          aria-label={t('home.emergencyInfo')}
        >
          {t('home.emergencyInfo')}
        </Button>
        <Button
          variant="outlined"
          size="large"
          startIcon={<AdminPanelSettingsIcon />}
          onClick={() => navigate('/admin')}
          className="min-h-[56px]"
          aria-label={t('home.adminLogin')}
        >
          {t('home.adminLogin')}
        </Button>
      </Box>
    </Box>
  )
}
