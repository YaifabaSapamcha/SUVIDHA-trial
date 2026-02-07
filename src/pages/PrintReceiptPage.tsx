import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { Box, Typography, Button, Paper } from '@mui/material'
import PrintIcon from '@mui/icons-material/Print'
import { useKiosk } from '../context/KioskContext'

export function PrintReceiptPage() {
  const navigate = useNavigate()
  const { t } = useTranslation()
  const { lastTransaction } = useKiosk()

  const handlePrint = () => window.print()

  return (
    <Box className="max-w-lg mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('print.receipt')}
      </Typography>
      <Paper className="p-6 print-area" id="receipt-content">
        <Typography variant="h6" className="mb-2">
          {t('app.title')}
        </Typography>
        <Typography variant="body2" color="text.secondary" className="mb-4">
          Government of India · DPDP Compliant
        </Typography>
        <hr className="my-4" />
        {lastTransaction && (
          <>
            <Typography variant="body1">
              <strong>Type:</strong> {lastTransaction.type}
            </Typography>
            {lastTransaction.amount != null && (
              <Typography variant="body1">
                <strong>Amount:</strong> ₹{lastTransaction.amount}
              </Typography>
            )}
            <Typography variant="body1">
              <strong>Ref:</strong> {lastTransaction.id}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {new Date(lastTransaction.timestamp).toLocaleString()}
            </Typography>
          </>
        )}
        <hr className="my-4" />
        <Typography variant="caption" display="block">
          Thank you for using Unified Civic Services KIOSK.
        </Typography>
      </Paper>
      <Box className="mt-4 flex gap-4 no-print">
        <Button variant="contained" startIcon={<PrintIcon />} onClick={handlePrint} className="min-h-[48px]">
          Print
        </Button>
        <Button variant="outlined" onClick={() => navigate('/')} className="min-h-[48px]">
          {t('app.home')}
        </Button>
      </Box>
    </Box>
  )
}
