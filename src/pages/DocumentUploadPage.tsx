import { useState, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import {
  Box,
  Typography,
  Button,
  Paper,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  IconButton,
  Grid,
} from '@mui/material'
import CloudUploadIcon from '@mui/icons-material/CloudUpload'
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile'
import DeleteOutlineIcon from '@mui/icons-material/DeleteOutline'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { useKiosk } from '../context/KioskContext'
import type { ServiceType } from '../context/KioskContext'

const validServices: ServiceType[] = ['electricity', 'gas', 'water', 'sanitation', 'grievances']

const DOC_TYPES: { value: string; labelKey: string }[] = [
  { value: 'id_proof', labelKey: 'documents.idProof' },
  { value: 'address_proof', labelKey: 'documents.addressProof' },
  { value: 'application_form', labelKey: 'documents.applicationForm' },
  { value: 'other', labelKey: 'documents.other' },
]

const MAX_FILES = 5
const MAX_SIZE_MB = 5

export function DocumentUploadPage() {
  const { service } = useParams<{ service: string }>()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { currentService, addTransaction } = useKiosk()
  const inputRef = useRef<HTMLInputElement>(null)
  const [files, setFiles] = useState<{ file: File; docType: string }[]>([])
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState('')

  const s = (service ?? currentService ?? '') as ServiceType
  const noServiceSelected = !s || !validServices.includes(s)
  const serviceLabel = validServices.includes(s) ? t(`services.${s}`) : t('services.grievances')

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError('')
    const selected = Array.from(e.target.files ?? [])
    if (files.length + selected.length > MAX_FILES) {
      setError(t('documents.maxFiles', { max: MAX_FILES }))
      return
    }
    const valid = selected.filter((f) => f.size <= MAX_SIZE_MB * 1024 * 1024)
    if (valid.length < selected.length) {
      setError(t('documents.maxSize', { mb: MAX_SIZE_MB }))
    }
    setFiles((prev) => [...prev, ...valid.map((file) => ({ file, docType: 'id_proof' }))])
    e.target.value = ''
  }

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = () => {
    setError('')
    if (files.length === 0) {
      setError(t('documents.selectAtLeastOne'))
      return
    }
    addTransaction({ type: 'document_upload' })
    setSuccess(true)
  }

  if (noServiceSelected) {
    return (
      <Box className="max-w-lg mx-auto">
        <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
          {t('documents.title')}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mb-4">
          {t('documents.selectService')}
        </Typography>
        <Grid container spacing={2}>
          {validServices.map((svc) => (
            <Grid item xs={6} key={svc}>
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={() => navigate(`/documents/${svc}`)}
                className="min-h-[56px]"
              >
                {t(`services.${svc}`)}
              </Button>
            </Grid>
          ))}
        </Grid>
      </Box>
    )
  }

  return (
    <Box className="max-w-lg mx-auto">
      <Typography variant="h5" component="h2" className="mb-2 font-bold text-primary">
        {t('documents.title')}
      </Typography>
      <Typography variant="body2" color="text.secondary" className="mb-4">
        {t('documents.forService')}: {serviceLabel}
      </Typography>

      {success ? (
        <Paper className="p-6">
          <Alert severity="success" icon={<CheckCircleIcon />} className="mb-4">
            {t('documents.success')}
          </Alert>
          <Button variant="contained" onClick={() => navigate('/')} className="min-h-[48px]">
            {t('app.home')}
          </Button>
        </Paper>
      ) : (
        <Paper className="p-6">
          {error && (
            <Alert severity="error" className="mb-4">
              {error}
            </Alert>
          )}
          <Typography variant="body2" className="mb-2">
            {t('documents.acceptedFormats')} (max {MAX_SIZE_MB} MB per file, {MAX_FILES} {t('documents.filesMax')})
          </Typography>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            multiple
            className="sr-only"
            onChange={handleSelect}
            aria-label={t('documents.chooseFiles')}
          />
          <Button
            variant="outlined"
            size="large"
            fullWidth
            startIcon={<CloudUploadIcon />}
            onClick={() => inputRef.current?.click()}
            className="min-h-[56px] mb-4"
          >
            {t('documents.chooseFiles')}
          </Button>

          {files.length > 0 && (
            <>
              <List dense>
                {files.map(({ file }, index) => (
                  <ListItem
                    key={`${file.name}-${index}`}
                    secondaryAction={
                      <IconButton
                        edge="end"
                        onClick={() => removeFile(index)}
                        aria-label={t('documents.remove')}
                        className="kiosk-touch"
                      >
                        <DeleteOutlineIcon />
                      </IconButton>
                    }
                  >
                    <ListItemIcon>
                      <InsertDriveFileIcon />
                    </ListItemIcon>
                    <ListItemText primary={file.name} secondary={`${(file.size / 1024).toFixed(1)} KB`} />
                  </ListItem>
                ))}
              </List>
              <Button
                variant="contained"
                size="large"
                fullWidth
                onClick={handleSubmit}
                className="mt-4 min-h-[56px]"
              >
                {t('documents.uploadSubmit')}
              </Button>
            </>
          )}
        </Paper>
      )}
    </Box>
  )
}
