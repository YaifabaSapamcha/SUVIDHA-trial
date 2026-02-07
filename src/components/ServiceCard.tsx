import { Card, CardActionArea, CardContent, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'

const serviceKeys = {
  electricity: 'services.electricity',
  gas: 'services.gas',
  water: 'services.water',
  sanitation: 'services.sanitation',
  grievances: 'services.grievances',
} as const

type ServiceKey = keyof typeof serviceKeys

const icons: Record<ServiceKey, string> = {
  electricity: '⚡',
  gas: '🔥',
  water: '💧',
  sanitation: '♻️',
  grievances: '📋',
}

interface ServiceCardProps {
  service: ServiceKey
}

export function ServiceCard({ service }: ServiceCardProps) {
  const navigate = useNavigate()
  const { t } = useTranslation()

  return (
    <Card
      elevation={2}
      className="rounded-xl overflow-hidden transition-shadow hover:shadow-lg focus-within:ring-2 focus-within:ring-primary"
    >
      <CardActionArea
        onClick={() => navigate(`/services/${service}`)}
        className="min-h-[120px] md:min-h-[140px] p-4"
        aria-label={t(serviceKeys[service])}
      >
        <CardContent className="text-center">
          <span className="text-4xl md:text-5xl mb-2 block" aria-hidden="true">
            {icons[service]}
          </span>
          <Typography variant="h6" component="span" fontWeight={600}>
            {t(serviceKeys[service])}
          </Typography>
        </CardContent>
      </CardActionArea>
    </Card>
  )
}
