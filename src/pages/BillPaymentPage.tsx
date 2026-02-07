import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, TextField, Button, Paper, Alert } from '@mui/material'
import PaymentIcon from '@mui/icons-material/Payment'
import { useKiosk } from '../context/KioskContext'
import type { ServiceType } from '../context/KioskContext'

const validServices: ServiceType[] = ['electricity', 'gas', 'water', 'sanitation']

export function BillPaymentPage() {
  const { service } = useParams<{ service: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { addTransaction, currentService } = useKiosk()
  const [consumerId, setConsumerId] = useState('')
  const [amount, setAmount] = useState('')
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const s = (service ?? currentService ?? '') as ServiceType
  const serviceLabel = t(`services.${s}`)

  const handlePay = () => {
    setError('')
    const amt = parseFloat(amount)
    if (!consumerId.trim()) {
      setError('Please enter Consumer ID')
      return
    }
    if (!amount || isNaN(amt) || amt <= 0) {
      setError('Please enter a valid amount')
      return
    }
    addTransaction({ type: 'bill_payment', amount: amt })
    setSuccess(true)
  }

  const handlePrint = () => navigate('/print')

  if (!validServices.includes(s)) {
    navigate('/')
    return null
  }

  return (
    <Box className="max-w-lg mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('bill.title')} – {serviceLabel}
      </Typography>

      {success ? (
        <Paper className="p-6">
          <Alert severity="success" className="mb-4">
            {t('bill.success')}
          </Alert>
          <Button
            variant="contained"
            size="large"
            startIcon={<PaymentIcon />}
            onClick={handlePrint}
            className="min-h-[56px]"
          >
            {t('print.receipt')}
          </Button>
        </Paper>
      ) : (
        <Paper className="p-6">
          {error && (
            <Alert severity="error" className="mb-4">
              {error}
            </Alert>
          )}
          <TextField
            label={t('bill.consumerId')}
            value={consumerId}
            onChange={(e) => setConsumerId(e.target.value)}
            fullWidth
            margin="normal"
            required
            inputProps={{ 'aria-required': true, inputMode: 'numeric' }}
          />
          <TextField
            label={t('bill.amount')}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            fullWidth
            margin="normal"
            required
            type="number"
            inputProps={{ 'aria-required': true, min: 1, step: 0.01 }}
          />
          <Button
            variant="contained"
            size="large"
            fullWidth
            startIcon={<PaymentIcon />}
            onClick={handlePay}
            className="mt-4 min-h-[56px]"
          >
            {t('bill.payNow')}
          </Button>
        </Paper>
      )}
    </Box>
  )
}
