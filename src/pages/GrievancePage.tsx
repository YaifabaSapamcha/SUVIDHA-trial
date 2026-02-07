import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, TextField, Button, Paper, Alert, MenuItem } from '@mui/material'
import SendIcon from '@mui/icons-material/Send'
import { useKiosk } from '../context/KioskContext'

const categories = [
  { value: 'outage', labelKey: 'emergency.outages' },
  { value: 'billing', labelKey: 'grievance.category' },
  { value: 'quality', labelKey: 'services.water' },
  { value: 'other', labelKey: 'emergency.other' },
]

export function GrievancePage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { addTransaction } = useKiosk()
  const [category, setCategory] = useState('')
  const [description, setDescription] = useState('')
  const [success, setSuccess] = useState(false)
  const [refNo, setRefNo] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = () => {
    setError('')
    if (!category || !description.trim()) {
      setError('Please fill category and description')
      return
    }
    const ref = `GRV-${Date.now()}`
    setRefNo(ref)
    addTransaction({ type: 'grievance' })
    setSuccess(true)
  }

  if (success) {
    return (
      <Box className="max-w-lg mx-auto">
        <Paper className="p-6">
          <Alert severity="success" className="mb-4">
            {t('grievance.success')}
          </Alert>
          <Typography variant="body1" className="mb-2">
            <strong>Reference No:</strong> {refNo}
          </Typography>
          <Button variant="outlined" onClick={() => navigate('/print')} className="min-h-[48px]">
            {t('print.summary')}
          </Button>
        </Paper>
      </Box>
    )
  }

  return (
    <Box className="max-w-lg mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('grievance.title')}
      </Typography>
      <Paper className="p-6">
        {error && (
          <Alert severity="error" className="mb-4">
            {error}
          </Alert>
        )}
        <TextField
          select
          label={t('grievance.category')}
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          fullWidth
          margin="normal"
          required
          inputProps={{ 'aria-required': true }}
        >
          {categories.map((opt) => (
            <MenuItem key={opt.value} value={opt.value}>
              {t(opt.labelKey)}
            </MenuItem>
          ))}
        </TextField>
        <TextField
          label={t('grievance.description')}
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          fullWidth
          margin="normal"
          multiline
          rows={4}
          required
          inputProps={{ 'aria-required': true }}
        />
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={<SendIcon />}
          onClick={handleSubmit}
          className="mt-4 min-h-[56px]"
        >
          {t('grievance.submit')}
        </Button>
      </Paper>
    </Box>
  )
}
