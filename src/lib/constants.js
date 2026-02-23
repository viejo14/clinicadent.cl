function getEnvValue(key, fallback = '') {
  const value = import.meta.env[key]
  if (typeof value !== 'string') return fallback

  const trimmed = value.trim()
  return trimmed.length ? trimmed : fallback
}

export const CLINIC_INFO = {
  name: getEnvValue('VITE_CLINIC_NAME', 'Clinicadent'),
  logo: getEnvValue('VITE_CLINIC_LOGO', '/images/logo-clinicadent-2.webp'),
  phoneDisplay: getEnvValue('VITE_CLINIC_PHONE_DISPLAY', '+56 9 8765 4321'),
  whatsappPhone: getEnvValue('VITE_CLINIC_WHATSAPP_PHONE', '56987654321'),
  email: getEnvValue('VITE_CLINIC_EMAIL', 'contacto@clinicadent.cl'),
  address: getEnvValue('VITE_CLINIC_ADDRESS', 'Av. Apoquindo 1234, Las Condes, Santiago'),
  scheduleWeek: getEnvValue('VITE_CLINIC_SCHEDULE_WEEK', 'Lunes a Viernes: 09:00 - 19:00'),
  scheduleSaturday: getEnvValue('VITE_CLINIC_SCHEDULE_SATURDAY', 'Sabado: 09:00 - 14:00'),
  bookingPath: getEnvValue('VITE_CLINIC_BOOKING_PATH', '/agendar'),
  bookingUrl: getEnvValue('VITE_CLINIC_BOOKING_URL', 'https://calendly.com/franciscocampos0754/30min'),
}

export const NAV_LINKS = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Tratamientos', href: '/#servicios' },
  { label: 'Equipo', href: '/#nosotros' },
  { label: 'Testimonios', href: '/#testimonios' },
  { label: 'Contacto', href: '/#contacto' },
]

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'instagram://user?username=clinicadent', short: '@clinicadent' },
  { label: 'Facebook', href: 'fb://profile/clinicadent', short: 'Clinicadent' },
  { label: 'LinkedIn', href: 'linkedin://company/clinicadent', short: 'Clinicadent' },
]

export const APP_CONFIG = {
  whatsappFloatPhone: getEnvValue('VITE_WHATSAPP_FLOAT_PHONE', CLINIC_INFO.whatsappPhone),
  whatsappFloatMessage: getEnvValue(
    'VITE_WHATSAPP_FLOAT_MESSAGE',
    'Hola Clinicadent, quiero agendar una evaluacion dental.',
  ),
}
