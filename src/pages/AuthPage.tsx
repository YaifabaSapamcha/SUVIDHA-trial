import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, TextField, Button, Paper } from '@mui/material'
import { useAuth } from '../context/AuthContext'

export function AuthPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { login, loginAdmin } = useAuth()
  const [consumerId, setConsumerId] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'id' | 'otp'>('id')

  const handleGetOtp = () => {
    if (consumerId.trim()) setStep('otp')
  }

  const handleVerify = () => {
    login(consumerId)
    navigate('/')
  }

  const handleAdmin = () => {
    loginAdmin()
    navigate('/admin')
  }

  return (
    <Box className="max-w-md mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('auth.login')}
      </Typography>
      <Paper className="p-6">
        <TextField
          label={t('auth.consumerId')}
          value={consumerId}
          onChange={(e) => setConsumerId(e.target.value)}
          fullWidth
          margin="normal"
          inputProps={{ 'aria-label': t('auth.consumerId') }}
        />
        {step === 'otp' && (
          <TextField
            label={t('auth.otp')}
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            fullWidth
            margin="normal"
            inputProps={{ 'aria-label': t('auth.otp'), inputMode: 'numeric' }}
          />
        )}
        <Box className="mt-4 flex flex-col gap-2">
          {step === 'id' ? (
            <Button variant="contained" onClick={handleGetOtp} className="min-h-[48px]">
              {t('auth.getOtp')}
            </Button>
          ) : (
            <Button variant="contained" onClick={handleVerify} className="min-h-[48px]">
              {t('auth.verify')}
            </Button>
          )}
          <Button variant="outlined" onClick={handleAdmin} className="min-h-[48px]">
            Admin Login (Demo)
          </Button>
        </Box>
      </Paper>
    </Box>
  )
}
