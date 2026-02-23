import { HERO_IMAGE } from '../../data/media'
import { CLINIC_INFO } from '../../lib/constants'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import { buttonClasses } from '../ui/buttonClasses'

function HeroSection() {
  return (
    <section id="inicio" className="section-space">
      <div className="container-app grid gap-10 overflow-hidden rounded-3xl surface-glass p-6 shadow-soft md:grid-cols-2 md:p-8">
        <div className="py-2 md:py-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">Clínica dental</p>
          <h1 className="mt-4 text-4xl font-black leading-tight text-secondary md:text-5xl">
            Sonríe con confianza junto a Clinicadent
          </h1>
          <p className="mt-5 text-slate-600">
            Atención odontológica integral para niños, jóvenes y adultos. Tratamientos personalizados
            con foco en salud oral, estética y bienestar.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={CLINIC_INFO.bookingUrl}
              target="_blank"
              rel="noreferrer"
              className={buttonClasses('primary')}
            >
              Reservar en Calendly
            </a>
            <a
              href={buildWhatsAppUrl('Hola Clinicadent, quiero reservar una evaluación dental.')}
              target="_blank"
              rel="noreferrer"
              className={buttonClasses('soft')}
            >
              Escribir por WhatsApp
            </a>
          </div>
        </div>

        <div className="relative min-h-[350px] overflow-hidden rounded-2xl">
          <img
            src={HERO_IMAGE}
            alt="Paciente en atención dental"
            className="h-full w-full object-cover"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-secondary/90 via-secondary/55 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-6 text-white md:p-8">
            <h2 className="text-2xl font-bold">Atención clínica moderna</h2>
            <ul className="mt-4 space-y-2 text-sm text-blue-100">
              <li>✔ Tratamientos dentales para toda la familia</li>
              <li>✔ Equipo odontológico especializado</li>
              <li>✔ Agendamiento online y soporte por WhatsApp</li>
              <li>✔ Protocolos clínicos y tecnología digital</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}

export default HeroSection
