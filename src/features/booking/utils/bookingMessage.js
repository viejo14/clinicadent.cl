export function buildBookingMessage(formData) {
  return [
    'Hola Clinicadent, quiero solicitar una hora.',
    '',
    `Servicio: ${formData.service}`,
    `Profesional: ${formData.doctor}`,
    `Fecha: ${formData.date}`,
    `Hora: ${formData.time}`,
    `Paciente: ${formData.name}`,
    `Teléfono: ${formData.phone}`,
    `Email: ${formData.email}`,
    formData.message ? `Mensaje: ${formData.message}` : '',
  ]
    .filter(Boolean)
    .join('\n')
}
