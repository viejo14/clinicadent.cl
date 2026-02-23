import { HERO_IMAGE } from '../../data/media'
import { useRedirectNotice } from '../../hooks/useRedirectNotice'
import { CLINIC_INFO } from '../../lib/constants'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { buttonClasses } from '../ui/buttonClasses'
import RedirectNoticeModal from '../ui/RedirectNoticeModal'

function HeroSection() {
  const {
    isNoticeOpen,
    destinationLabel,
    requestRedirect,
    cancelRedirect,
    confirmRedirect,
    syrtixWebsite,
    syrtixPhoneDisplay,
  } = useRedirectNotice()

  function onWhatsAppClick(event) {
    event.preventDefault()
    requestRedirect({
      url: buildWhatsAppUrl('Hola Clinicadent, quiero reservar una evaluacion dental.'),
      target: '_blank',
      destinationLabel: 'WhatsApp',
    })
  }

  return (
    <>
      <section id="inicio" className="section-space">
        <div className="container-app grid gap-10 overflow-hidden rounded-3xl surface-glass p-6 shadow-soft md:grid-cols-2 md:p-8">
          <div className="py-2 md:py-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Clinica dental</p>
            <h1 className="mt-4 text-4xl font-black leading-tight text-secondary md:text-5xl">
              Sonrie con confianza junto a Clinicadent
            </h1>
            <p className="mt-5 text-slate-600">
              Atencion odontologica integral para ninos, jovenes y adultos. Tratamientos personalizados
              con foco en salud oral, estetica y bienestar.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={CLINIC_INFO.bookingPath} className={buttonClasses('primary')}>
                Reservar hora
              </a>
              <a
                href={buildWhatsAppUrl('Hola Clinicadent, quiero reservar una evaluacion dental.')}
                onClick={onWhatsAppClick}
                className={buttonClasses('soft')}
              >
                Escribir por WhatsApp
              </a>
            </div>
          </div>

          <div className="relative min-h-[350px] overflow-hidden rounded-2xl">
            <img
              src={HERO_IMAGE}
              alt="Paciente en atencion dental"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/55 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
              <h2 className="text-2xl font-bold">Atencion clinica moderna</h2>
              <ul className="mt-4 space-y-2 text-sm text-blue-100">
                <li>Tratamientos dentales para toda la familia</li>
                <li>Equipo odontologico especializado</li>
                <li>Agendamiento online y soporte por WhatsApp</li>
                <li>Protocolos clinicos y tecnologia digital</li>
              </ul>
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

export default HeroSection
