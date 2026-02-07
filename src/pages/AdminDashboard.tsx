import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Paper, Grid, Button, Card, CardContent } from '@mui/material'
import BarChartIcon from '@mui/icons-material/BarChart'
import SettingsIcon from '@mui/icons-material/Settings'
import { useAuth } from '../context/AuthContext'
import { useKiosk } from '../context/KioskContext'

export function AdminDashboard() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const { isAuthenticated, isAdmin, loginAdmin } = useAuth()
  const { sessionCount, lastTransaction } = useKiosk()

  const [needsAuth, setNeedsAuth] = useState(!isAuthenticated || !isAdmin)

  const handleAdminLogin = () => {
    loginAdmin()
    setNeedsAuth(false)
  }

  if (needsAuth) {
    return (
      <Box className="max-w-md mx-auto">
        <Paper className="p-6 text-center">
          <Typography variant="h6" className="mb-4">
            {t('admin.title')}
          </Typography>
          <Typography variant="body2" color="text.secondary" className="mb-4">
            Admin access required. This is a demo – click below to enter.
          </Typography>
          <Button variant="contained" onClick={handleAdminLogin} className="min-h-[48px]">
            Enter Admin (Demo)
          </Button>
        </Paper>
      </Box>
    )
  }

  return (
    <Box className="max-w-4xl mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('admin.title')}
      </Typography>
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                {t('admin.sessionsToday')}
              </Typography>
              <Typography variant="h4">{sessionCount}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                {t('admin.transactionsToday')}
              </Typography>
              <Typography variant="h4">{lastTransaction ? 1 : 0}</Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12}>
          <Paper className="p-4">
            <Typography variant="h6" className="mb-2">
              {t('admin.kioskActivity')}
            </Typography>
            {lastTransaction ? (
              <Typography variant="body2">
                Last: {lastTransaction.type} {lastTransaction.amount != null && `₹${lastTransaction.amount}`} – {lastTransaction.timestamp}
              </Typography>
            ) : (
              <Typography variant="body2" color="text.secondary">
                No transactions in this session.
              </Typography>
            )}
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Button
            variant="outlined"
            fullWidth
            startIcon={<BarChartIcon />}
            className="min-h-[48px]"
          >
            {t('admin.reports')}
          </Button>
        </Grid>
        <Grid item xs={12} sm={6}>
          <Button
            variant="outlined"
            fullWidth
            startIcon={<SettingsIcon />}
            className="min-h-[48px]"
          >
            {t('admin.manageServices')}
          </Button>
        </Grid>
      </Grid>
    </Box>
  )
}
