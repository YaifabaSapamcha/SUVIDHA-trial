import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Button, Stack } from '@mui/material'
import PaymentIcon from '@mui/icons-material/Payment'
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline'
import BuildIcon from '@mui/icons-material/Build'
import HistoryIcon from '@mui/icons-material/History'
import TrackChangesIcon from '@mui/icons-material/TrackChanges'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import { useKiosk } from '../context/KioskContext'
import type { ServiceType } from '../context/KioskContext'

const validServices: ServiceType[] = ['electricity', 'gas', 'water', 'sanitation', 'grievances']

export function ServicesPage() {
  const { service } = useParams<{ service: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { setCurrentService } = useKiosk()

  const s = (service ?? '') as ServiceType

  useEffect(() => {
    if (validServices.includes(s)) setCurrentService(s)
  }, [s, setCurrentService])

  if (!validServices.includes(s)) {
    navigate('/')
    return null
  }

  const serviceLabel = t(`services.${s}`)

  const isGrievance = s === 'grievances'

  const handleBill = () => navigate(`/bill/${s}`)
  const handleConnection = () => navigate(`/connection/${s}`)
  const handleGrievance = () => navigate('/grievance')
  const handleStatus = () => navigate('/status')
  const handleDocuments = () => navigate(`/documents/${s}`)

  return (
    <Box className="max-w-2xl mx-auto">
      <Typography variant="h5" component="h2" className="mb-6 font-bold text-primary" id="service-heading">
        {serviceLabel}
      </Typography>

      <Stack spacing={3} role="navigation" aria-label={`Actions for ${serviceLabel}`}>
        {!isGrievance && (
          <>
            <Button
              variant="contained"
              size="large"
              startIcon={<PaymentIcon />}
              onClick={handleBill}
              className="min-h-[56px] w-full justify-start px-6"
              aria-label={t('services.payBill')}
            >
              {t('services.payBill')}
            </Button>
            <Button
              variant="contained"
              color="secondary"
              size="large"
              startIcon={<AddCircleOutlineIcon />}
              onClick={handleConnection}
              className="min-h-[56px] w-full justify-start px-6"
              aria-label={t('services.newConnection')}
            >
              {t('services.newConnection')}
            </Button>
            <Button
              variant="outlined"
              size="large"
              startIcon={<BuildIcon />}
              className="min-h-[56px] w-full justify-start px-6"
              aria-label={t('services.submitMeter')}
            >
              {t('services.submitMeter')}
            </Button>
          </>
        )}
        <Button
          variant={isGrievance ? 'contained' : 'outlined'}
          size="large"
          startIcon={<BuildIcon />}
          onClick={handleGrievance}
          className="min-h-[56px] w-full justify-start px-6"
          aria-label={t('services.registerComplaint')}
        >
          {t('services.registerComplaint')}
        </Button>
        <Button
          variant="outlined"
          size="large"
          startIcon={<TrackChangesIcon />}
          onClick={handleStatus}
          className="min-h-[56px] w-full justify-start px-6"
          aria-label={t('services.checkStatus')}
        >
          {t('services.checkStatus')}
        </Button>
        <Button
          variant="outlined"
          size="large"
          startIcon={<CloudUploadIcon />}
          onClick={handleDocuments}
          className="min-h-[56px] w-full justify-start px-6"
          aria-label={t('documents.title')}
        >
          {t('documents.title')}
        </Button>
        <Button
          variant="outlined"
          size="large"
          startIcon={<HistoryIcon />}
          onClick={handleStatus}
          className="min-h-[56px] w-full justify-start px-6"
          aria-label={t('services.viewHistory')}
        >
          {t('services.viewHistory')}
        </Button>
      </Stack>
    </Box>
  )
}
