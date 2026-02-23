import { useMemo } from 'react'
import doctors from '../../../data/doctors.json'
import schedules from '../../../data/schedules.mock.json'
import services from '../../../data/services.json'
import { CLINIC_INFO } from '../../../lib/constants'
import { buildMailtoUrl } from '../../../lib/mailto'
import { buildWhatsAppUrl } from '../../../lib/whatsapp'
import { useRedirectNotice } from '../../../hooks/useRedirectNotice'
import Button from '../../../components/ui/Button'
import Card from '../../../components/ui/Card'
import Input from '../../../components/ui/Input'
import RedirectNoticeModal from '../../../components/ui/RedirectNoticeModal'
import { buttonClasses } from '../../../components/ui/buttonClasses'
import { BOOKING_STEPS } from '../booking.schema'
import { useBookingForm } from '../hooks/useBookingForm'
import { buildBookingMessage } from '../utils/bookingMessage'
import { getAvailableTimeSlots } from '../utils/timeSlots'
import StepIndicator from './StepIndicator'

const today = new Date().toISOString().split('T')[0]

function BookingWizard() {
  const {
    isNoticeOpen,
    destinationLabel,
    requestRedirect,
    cancelRedirect,
    confirmRedirect,
    syrtixWebsite,
    syrtixPhoneDisplay,
  } = useRedirectNotice()
  const { formData, errors, step, isLastStep, isSubmitted, updateField, previousStep, nextStep } =
    useBookingForm()

  const availableTimes = useMemo(
    () => getAvailableTimeSlots(formData.date, schedules),
    [formData.date],
  )

  const selectedService = services.find((service) => service.id === formData.service)
  const selectedDoctor = doctors.find((doctor) => doctor.id === formData.doctor)

  const summaryData = {
    ...formData,
    service: selectedService?.name ?? formData.service,
    doctor: selectedDoctor?.name ?? formData.doctor,
  }

  const bookingMessage = buildBookingMessage(summaryData)

  const whatsappUrl = buildWhatsAppUrl(bookingMessage)
  const emailUrl = buildMailtoUrl({
    to: CLINIC_INFO.email,
    subject: 'Solicitud de hora - Clinicadent',
    body: bookingMessage,
  })

  function onWhatsAppSubmit(event) {
    event.preventDefault()
    requestRedirect({
      url: whatsappUrl,
      target: '_blank',
      destinationLabel: 'WhatsApp',
    })
  }

  function onEmailSubmit(event) {
    event.preventDefault()
    requestRedirect({
      url: emailUrl,
      destinationLabel: 'tu cliente de correo',
    })
  }

  return (
    <>
      <Card className="space-y-6">
        <StepIndicator currentStep={step} />

      {!isSubmitted && (
        <>
          <h2 className="text-2xl font-bold text-secondary">
            Paso {step + 1}: {BOOKING_STEPS[step]}
          </h2>

          {step === 0 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                as="select"
                id="service"
                label="Servicio"
                value={formData.service}
                onChange={(event) => updateField('service', event.target.value)}
                options={[
                  { value: '', label: 'Selecciona un servicio' },
                  ...services.map((service) => ({
                    value: service.id,
                    label: service.name,
                  })),
                ]}
                error={errors.service}
              />
              <Input
                as="select"
                id="doctor"
                label="Profesional"
                value={formData.doctor}
                onChange={(event) => updateField('doctor', event.target.value)}
                options={[
                  { value: '', label: 'Selecciona un profesional' },
                  ...doctors.map((doctor) => ({
                    value: doctor.id,
                    label: doctor.name,
                  })),
                ]}
                error={errors.doctor}
              />
            </div>
          )}

          {step === 1 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                as="input"
                id="date"
                label="Fecha"
                type="date"
                min={today}
                value={formData.date}
                onChange={(event) => {
                  const nextDate = event.target.value
                  updateField('date', nextDate)
                  updateField('time', '')
                }}
                error={errors.date}
              />
              <Input
                as="select"
                id="time"
                label="Hora"
                value={formData.time}
                onChange={(event) => updateField('time', event.target.value)}
                options={[
                  { value: '', label: 'Selecciona un horario' },
                  ...availableTimes.map((hour) => ({ value: hour, label: hour })),
                ]}
                error={errors.time}
              />
            </div>
          )}

          {step === 2 && (
            <div className="grid gap-4 md:grid-cols-2">
              <Input
                as="input"
                id="name"
                label="Nombre y apellido"
                value={formData.name}
                onChange={(event) => updateField('name', event.target.value)}
                error={errors.name}
                placeholder="Ej: Ana Pérez"
              />
              <Input
                as="input"
                id="phone"
                label="Teléfono"
                value={formData.phone}
                onChange={(event) => updateField('phone', event.target.value)}
                error={errors.phone}
                placeholder="+56 9 1234 5678"
              />
              <Input
                as="input"
                id="email"
                label="Correo electrónico"
                type="email"
                value={formData.email}
                onChange={(event) => updateField('email', event.target.value)}
                error={errors.email}
                placeholder="correo@ejemplo.com"
              />
              <Input
                as="textarea"
                id="message"
                label="Mensaje adicional (opcional)"
                value={formData.message}
                onChange={(event) => updateField('message', event.target.value)}
                placeholder="Cuéntanos si tienes dolor o necesitas una hora específica."
              />
            </div>
          )}

          <div className="flex flex-wrap justify-between gap-3">
            <Button variant="soft" onClick={previousStep} disabled={step === 0}>
              Volver
            </Button>
            <Button onClick={nextStep}>{isLastStep ? 'Confirmar solicitud' : 'Siguiente paso'}</Button>
          </div>
        </>
      )}

      {isSubmitted && (
        <div className="space-y-5">
          <div className="rounded-xl bg-emerald-50 p-4 text-sm text-emerald-800">
            ¡Solicitud lista! Elige cómo quieres enviarla.
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-700">
            <p>
              <span className="font-semibold text-slate-900">Servicio:</span> {summaryData.service}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Profesional:</span> {summaryData.doctor}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Fecha y hora:</span> {summaryData.date},{' '}
              {summaryData.time}
            </p>
            <p>
              <span className="font-semibold text-slate-900">Paciente:</span> {summaryData.name}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={whatsappUrl} onClick={onWhatsAppSubmit} className={buttonClasses('primary')}>
              Enviar por WhatsApp
            </a>
            <a href={emailUrl} onClick={onEmailSubmit} className={buttonClasses('secondary')}>
              Enviar por email
            </a>
          </div>
        </div>
      )}
      </Card>
      <RedirectNoticeModal
        open={isNoticeOpen}
        destinationLabel={destinationLabel}
        syrtixWebsite={syrtixWebsite}
        syrtixPhoneDisplay={syrtixPhoneDisplay}
        onCancel={cancelRedirect}
        onConfirm={confirmRedirect}
      />
    </>
  )
}

export default BookingWizard
