import { useMemo, useState } from 'react'
import { CLINIC_INFO } from '../lib/constants'
import doctors from '../data/doctors.json'
import { buttonClasses } from '../components/ui/buttonClasses'
import RedirectNoticeModal from '../components/ui/RedirectNoticeModal'
import { useRedirectNotice } from '../hooks/useRedirectNotice'
import { useSeo } from '../hooks/useSeo'

function normalizeBookingUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `https://${url}`
}

function buildEmbedUrl(url) {
  if (!url) return ''

  try {
    const parsedUrl = new URL(url)
    parsedUrl.searchParams.set('hide_gdpr_banner', '1')
    parsedUrl.searchParams.set('hide_event_type_details', '1')
    return parsedUrl.toString()
  } catch {
    return url
  }
}

function BookingRedirectPage() {
  const {
    isNoticeOpen,
    destinationLabel,
    requestRedirect,
    cancelRedirect,
    confirmRedirect,
    syrtixWebsite,
    syrtixPhoneDisplay,
  } = useRedirectNotice()
  useSeo({
    title: 'Agendar hora | Clinicadent',
    description: 'Reserva tu evaluacion dental online con Calendly y selecciona al profesional de preferencia.',
  })

  const defaultBookingUrl = normalizeBookingUrl(CLINIC_INFO.bookingUrl)
  const doctorsWithBooking = useMemo(
    () =>
      doctors.map((doctor) => ({
        ...doctor,
        bookingUrl: normalizeBookingUrl(doctor.bookingUrl || defaultBookingUrl),
      })),
    [defaultBookingUrl]
  )

  const [selectedDoctorId, setSelectedDoctorId] = useState(doctorsWithBooking[0]?.id ?? null)
  const selectedDoctor = doctorsWithBooking.find((doctor) => doctor.id === selectedDoctorId) ?? null
  const selectedBookingUrl = selectedDoctor?.bookingUrl || defaultBookingUrl
  const calendlyEmbedUrl = buildEmbedUrl(selectedBookingUrl)

  function onOpenAgenda(event) {
    event.preventDefault()
    requestRedirect({
      url: selectedBookingUrl,
      target: '_blank',
      destinationLabel: 'la agenda en Calendly',
    })
  }

  return (
    <>
      <section className="section-space">
        <div className="container-app">
          <div className="space-y-5">
          <div className="rounded-3xl bg-white p-6 shadow-soft md:p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Agenda online</p>
            <h1 className="mt-2 text-3xl font-black text-secondary md:text-4xl">Reserva tu hora por profesional</h1>
            <p className="mt-3 max-w-2xl text-sm text-slate-600 md:text-base">
              Elige doctor, revisa horarios disponibles en Calendly y confirma tu cita en minutos.
            </p>
          </div>

          <div className="rounded-3xl bg-white p-5 shadow-soft md:p-6">
            <p className="text-sm font-semibold text-secondary">Selecciona profesional</p>
            <div className="mt-4 grid gap-3 md:grid-cols-3">
              {doctorsWithBooking.map((doctor) => {
                const isSelected = doctor.id === selectedDoctorId

                return (
                  <button
                    key={doctor.id}
                    type="button"
                    onClick={() => setSelectedDoctorId(doctor.id)}
                    className={`rounded-2xl border p-4 text-left transition ${
                      isSelected
                        ? 'border-primary bg-primary/5 shadow-soft'
                        : 'border-slate-200 bg-white hover:border-primary/50'
                    }`}
                  >
                    <p className="text-sm font-bold text-secondary">{doctor.name}</p>
                    <p className="mt-1 text-xs text-slate-600">{doctor.specialty}</p>
                  </button>
                )
              })}
            </div>
            {selectedDoctor && (
              <p className="mt-3 text-xs text-slate-500">
                Agenda activa: <span className="font-semibold text-slate-700">{selectedDoctor.name}</span>
              </p>
            )}
          </div>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft">
            <iframe
              title={`Calendly ${selectedDoctor?.name || CLINIC_INFO.name}`}
              src={calendlyEmbedUrl}
              className="h-[720px] w-full md:h-[780px]"
              loading="lazy"
            />
          </div>

            <div className="rounded-2xl bg-slate-100 p-4 text-sm text-slate-600">
              Si no ves el calendario, abre el enlace directo:
              <a href={selectedBookingUrl} onClick={onOpenAgenda} className={`ml-2 ${buttonClasses('soft')}`}>
                Abrir agenda
              </a>
            </div>
          </div>
        </div>
      </section>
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

export default BookingRedirectPage
