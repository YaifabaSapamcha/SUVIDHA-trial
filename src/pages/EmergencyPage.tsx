import { useTranslation } from 'react-i18next'
import { Box, Typography, Paper, Alert, List, ListItem, ListItemIcon, ListItemText } from '@mui/material'
import WarningAmberIcon from '@mui/icons-material/WarningAmber'
import CloudIcon from '@mui/icons-material/Cloud'
import ConstructionIcon from '@mui/icons-material/Construction'
import InfoIcon from '@mui/icons-material/Info'

const demoAlerts = [
  { id: '1', type: 'outage', key: 'emergency.outages', text: 'Scheduled maintenance in Sector 12 – 2–4 PM today.', Icon: WarningAmberIcon },
  { id: '2', type: 'weather', key: 'emergency.weather', text: 'Heavy rain alert. Water logging possible in low-lying areas.', Icon: CloudIcon },
  { id: '3', type: 'construction', key: 'emergency.construction', text: 'Road work on MG Road until Feb 15. Use alternate route.', Icon: ConstructionIcon },
]

export function EmergencyPage() {
  const { t } = useTranslation()

  return (
    <Box className="max-w-2xl mx-auto">
      <Typography variant="h5" component="h2" className="mb-4 font-bold text-primary">
        {t('emergency.title')}
      </Typography>
      <Paper className="p-4">
        {demoAlerts.length > 0 ? (
          <List aria-label="Active alerts">
            {demoAlerts.map(({ id, key, text, Icon }) => (
              <ListItem key={id} className="border-b border-slate-200 last:border-0">
                <ListItemIcon>
                  <Icon color="warning" aria-hidden />
                </ListItemIcon>
                <ListItemText primary={t(key)} secondary={text} />
              </ListItem>
            ))}
          </List>
        ) : (
          <Alert icon={<InfoIcon />} severity="info">
            {t('emergency.noActiveAlerts')}
          </Alert>
        )}
      </Paper>
    </Box>
  )
}
