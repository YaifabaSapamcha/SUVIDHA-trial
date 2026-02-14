import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Typography,
  TextField,
  Button,
  Paper,
  Chip,
  Stepper,
  Step,
  StepLabel,
  Alert,
} from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import { useKiosk } from '../context/KioskContext'

type RequestType = 'grievance' | 'connection' | 'payment' | 'document_upload' | null

/** Map stored transaction type (from addTransaction) to display RequestType for status UI */
const storedTypeToRequestType: Record<string, RequestType> = {
  grievance: 'grievance',
  document_upload: 'document_upload',
  bill_payment: 'payment',
  new_connection: 'connection',
}

const statusSteps: Record<string, { labelKey: string; activeStep: number }> = {
  submitted: { labelKey: 'status.submitted', activeStep: 0 },
  inProgress: { labelKey: 'status.inProgress', activeStep: 1 },
  underReview: { labelKey: 'status.underReview', activeStep: 2 },
  resolved: { labelKey: 'status.resolved', activeStep: 3 },
}

export function StatusTrackingPage() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { lastTransaction } = useKiosk()
  const [refId, setRefId] = useState(searchParams.get('ref') ?? '')
  const [result, setResult] = useState<{
    type: RequestType
    refId: string
    status: keyof typeof statusSteps
    date: string
  } | null>(null)
  const [notFound, setNotFound] = useState(false)

  const handleSearch = () => {
    setNotFound(false)
    setResult(null)
    const trimmed = refId.trim().toUpperCase()
    if (!trimmed) return

    // Demo: accept any ref starting with GRV- or TXN-, or use last transaction
    const isGrv = trimmed.startsWith('GRV') || trimmed.includes('GRV')
    const isTxn = trimmed.startsWith('TXN') || trimmed.includes('TXN')
    const useLast = lastTransaction && (trimmed === lastTransaction.id || trimmed === 'LAST')

    if (useLast) {
      const type: RequestType =
        storedTypeToRequestType[lastTransaction.type] ?? 'connection'
      setResult({
        type,
        refId: lastTransaction.id,
        status: 'inProgress',
        date: lastTransaction.timestamp,
      })
      return
    }
    if (isGrv || isTxn) {
      setResult({
        type: isGrv ? 'grievance' : 'payment',
        refId: trimmed,
        status: trimmed.length % 3 === 0 ? 'resolved' : 'inProgress',
        date: new Date().toISOString(),
      })
      return
    }
    setNotFound(true)
  }

  return (
    <Box className="max-w-lg mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('status.title')}
      </Typography>
      <Typography variant="body2" color="text.secondary" className="mb-4">
        {t('status.enterRef')}
      </Typography>

      <Paper className="p-6">
        <TextField
          label={t('status.referenceId')}
          value={refId}
          onChange={(e) => setRefId(e.target.value)}
          fullWidth
          margin="normal"
          placeholder="e.g. GRV-1234567890 or TXN-1234567890"
          inputProps={{
            'aria-label': t('status.referenceId'),
            autoCapitalize: 'characters',
          }}
        />
        <Button
          variant="contained"
          size="large"
          fullWidth
          startIcon={<SearchIcon />}
          onClick={handleSearch}
          className="mt-4 min-h-[56px]"
        >
          {t('status.track')}
        </Button>

        {notFound && (
          <Alert severity="warning" className="mt-4">
            {t('status.notFound')}
          </Alert>
        )}

        {result && (
          <Box className="mt-6 pt-4 border-t">
            <Typography variant="subtitle1" fontWeight={600} className="mb-2">
              {t('status.requestDetails')}
            </Typography>
            <Box className="flex flex-wrap gap-2 mb-3">
              <Chip label={result.refId} size="medium" />
              <Chip label={t(`status.type.${result.type}`)} color="primary" variant="outlined" />
            </Box>
            <Stepper activeStep={statusSteps[result.status].activeStep} orientation="vertical" className="mt-2">
              <Step completed={statusSteps[result.status].activeStep > 0}>
                <StepLabel>{t('status.submitted')}</StepLabel>
              </Step>
              <Step completed={statusSteps[result.status].activeStep > 1}>
                <StepLabel>{t('status.inProgress')}</StepLabel>
              </Step>
              <Step completed={statusSteps[result.status].activeStep > 2}>
                <StepLabel>{t('status.underReview')}</StepLabel>
              </Step>
              <Step completed={result.status === 'resolved'}>
                <StepLabel>{t('status.resolved')}</StepLabel>
              </Step>
            </Stepper>
            <Typography variant="caption" display="block" className="mt-2 text-slate-500">
              {t('status.updated')}: {new Date(result.date).toLocaleString()}
            </Typography>
          </Box>
        )}
      </Paper>
    </Box>
  )
}
