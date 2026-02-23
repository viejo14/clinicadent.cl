import { CLINIC_INFO } from './constants'

export function buildWhatsAppUrl(message, phone = CLINIC_INFO.whatsappPhone) {
  const sanitizedPhone = phone.replace(/[^\d]/g, '')
  return `https://wa.me/${sanitizedPhone}?text=${encodeURIComponent(message)}`
}
