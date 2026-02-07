import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, TextField, Button, Paper, Alert } from '@mui/material'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import { useKiosk } from '../context/KioskContext'
import type { ServiceType } from '../context/KioskContext'

const validServices: ServiceType[] = ['electricity', 'gas', 'water', 'sanitation']

export function NewConnectionPage() {
  const { service } = useParams<{ service: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { addTransaction, currentService } = useKiosk()
  const [address, setAddress] = useState('')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const s = (service ?? currentService ?? '') as ServiceType
  const serviceLabel = t(`services.${s}`)

  const handleSubmit = () => {
    setError('')
    if (!address.trim()) {
      setError('Please enter address')
      return
    }
    addTransaction({ type: 'new_connection' })
    setSuccess(true)
  }

  if (!validServices.includes(s)) {
    navigate('/')
    return null
  }

  return (
    <Box className="max-w-lg mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('connection.title')} – {serviceLabel}
      </Typography>

      {success ? (
        <Paper className="p-6">
          <Alert severity="success">{t('connection.success')}</Alert>
        </Paper>
      ) : (
        <Paper className="p-6">
          {error && (
            <Alert severity="error" className="mb-4">
              {error}
            </Alert>
          )}
          <TextField
            label={t('connection.address')}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            fullWidth
            margin="normal"
            multiline
            rows={3}
            required
            inputProps={{ 'aria-required': true }}
          />
          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={<AddCircleOutlineIcon />}
            onClick={handleSubmit}
            className="mt-4 min-h-[56px]"
          >
            {t('connection.submit')}
          </Button>
        </Paper>
      )}
    </Box>
  )
}
