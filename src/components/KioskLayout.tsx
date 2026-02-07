import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { AppBar, Toolbar, IconButton, Typography, Box } from '@mui/material'
import HomeIcon from '@mui/icons-material/Home'
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew'
import { useTranslation } from 'react-i18next'
import { useLanguage } from '../context/LanguageContext'
import { useAuth } from '../context/AuthContext'
import { useKiosk } from '../context/KioskContext'

export function KioskLayout() {
  const navigate = useNavigate()
  const location = useLocation()
  const { t } = useTranslation()
  const { language, setLanguage } = useLanguage()
  const { isAdmin, logout } = useAuth()
  const { setCurrentService } = useKiosk()

  const isHome = location.pathname === '/'
  const goBack = () => {
    setCurrentService(null)
    if (location.key !== 'default') navigate(-1)
    else navigate('/')
  }

  return (
    <Box id="main" className="min-h-kiosk flex flex-col bg-slate-50" role="main" aria-label="KIOSK main content">
      <AppBar position="static" className="bg-primary shadow-md" role="banner">
        <Toolbar className="min-h-[56px] gap-2">
          {!isHome ? (
            <IconButton
              color="inherit"
              onClick={goBack}
              aria-label={t('app.back')}
              className="kiosk-touch"
            >
              <ArrowBackIosNewIcon />
            </IconButton>
          ) : null}
          <Typography variant="h6" component="h1" className="flex-1 font-semibold" id="app-title">
            {t('app.title')}
          </Typography>
          <Box className="flex items-center gap-1">
            <IconButton
              color="inherit"
              onClick={() => setLanguage(language === 'en' ? 'hi' : 'en')}
              aria-label={t('app.language')}
              className="kiosk-touch"
            >
              <span className="text-sm font-medium">{language === 'en' ? 'हि' : 'En'}</span>
            </IconButton>
            <IconButton
              color="inherit"
              onClick={() => navigate('/')}
              aria-label={t('app.home')}
              className="kiosk-touch"
            >
              <HomeIcon />
            </IconButton>
            {isAdmin ? (
              <IconButton color="inherit" onClick={logout} aria-label={t('auth.logout')} className="kiosk-touch">
                <span className="text-sm">Logout</span>
              </IconButton>
            ) : (
              <IconButton
                color="inherit"
                onClick={() => navigate('/admin')}
                aria-label={t('home.adminLogin')}
                className="kiosk-touch"
              >
                <span className="text-sm">Admin</span>
              </IconButton>
            )}
          </Box>
        </Toolbar>
      </AppBar>
      <Box className="flex-1 overflow-auto p-4 md:p-6">
        <Outlet />
      </Box>
    </Box>
  )
}
