export const BOOKING_STEPS = ['Tratamiento', 'Fecha y hora', 'Datos de contacto']

export const INITIAL_BOOKING_DATA = {
  service: '',
  doctor: '',
  date: '',
  time: '',
  name: '',
  phone: '',
  email: '',
  message: '',
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function validateBookingStep(step, formData) {
  const errors = {}

  if (step === 0) {
    if (!formData.service) errors.service = 'Selecciona un servicio.'
    if (!formData.doctor) errors.doctor = 'Selecciona un profesional.'
  }

  if (step === 1) {
    if (!formData.date) errors.date = 'Selecciona una fecha.'
    if (!formData.time) errors.time = 'Selecciona un horario.'
  }

  if (step === 2) {
    if (!formData.name.trim()) errors.name = 'Ingresa tu nombre.'
    if (!formData.phone.trim()) errors.phone = 'Ingresa tu teléfono.'
    if (!formData.email.trim()) {
      errors.email = 'Ingresa tu correo.'
    } else if (!emailRegex.test(formData.email)) {
      errors.email = 'Ingresa un correo válido.'
    }
  }

  return errors
}
