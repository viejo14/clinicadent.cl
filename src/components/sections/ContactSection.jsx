import { useState } from 'react'
import { CONTACT_IMAGE } from '../../data/media'
import { useRedirectNotice } from '../../hooks/useRedirectNotice'
import { CLINIC_INFO, SOCIAL_LINKS } from '../../lib/constants'
import { buildMailtoUrl } from '../../lib/mailto'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import Button from '../ui/Button'
import Card from '../ui/Card'
import Input from '../ui/Input'
import { buttonClasses } from '../ui/buttonClasses'
import RedirectNoticeModal from '../ui/RedirectNoticeModal'
import SectionTitle from '../ui/SectionTitle'

function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const {
    isNoticeOpen,
    destinationLabel,
    requestRedirect,
    cancelRedirect,
    confirmRedirect,
    syrtixWebsite,
    syrtixPhoneDisplay,
  } = useRedirectNotice()

  function onChange(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  function onSubmit(event) {
    event.preventDefault()

    const mailUrl = buildMailtoUrl({
      to: CLINIC_INFO.email,
      subject: 'Consulta desde sitio web Clinicadent',
      body: `Nombre: ${formData.name}\nEmail: ${formData.email}\nMensaje: ${formData.message}`,
    })

    requestRedirect({
      url: mailUrl,
      destinationLabel: 'tu cliente de correo',
    })
  }

  function onWhatsAppClick(event) {
    event.preventDefault()
    requestRedirect({
      url: buildWhatsAppUrl('Hola Clinicadent, quiero reservar una hora de atencion dental.'),
      target: '_blank',
      destinationLabel: 'WhatsApp',
    })
  }

  return (
    <>
      <section id="contacto" className="section-space bg-white">
        <div className="container-app space-y-10">
          <SectionTitle
            eyebrow="Contacto"
            title="Reserva y contacto directo"
            description="Agenda online en Calendly, escribe por WhatsApp o envia tu consulta desde el formulario."
          />
          <div className="grid gap-5 md:grid-cols-2">
            <Card className="overflow-hidden p-0">
              <img
                src={CONTACT_IMAGE}
                alt="Recepcion de la clinica dental"
                className="h-56 w-full object-cover"
                loading="lazy"
              />
              <div className="space-y-4 p-6">
                <h3 className="text-lg font-bold text-secondary">Datos de contacto</h3>
                <div className="space-y-2 text-sm text-slate-600">
                  <p>
                    <span className="font-semibold text-slate-800">Telefono:</span>{' '}
                    {CLINIC_INFO.phoneDisplay}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Email:</span> {CLINIC_INFO.email}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-800">Direccion:</span> {CLINIC_INFO.address}
                  </p>
                  <p>{CLINIC_INFO.scheduleWeek}</p>
                  <p>{CLINIC_INFO.scheduleSaturday}</p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <a href={CLINIC_INFO.bookingPath} className={buttonClasses('primary')}>
                    Reservar hora
                  </a>
                  <a
                    href={buildWhatsAppUrl('Hola Clinicadent, quiero reservar una hora de atencion dental.')}
                    onClick={onWhatsAppClick}
                    className={buttonClasses('soft')}
                  >
                    WhatsApp
                  </a>
                </div>

                <div className="pt-2 text-sm text-slate-600">
                  <p className="font-semibold text-secondary">Redes sociales</p>
                  <div className="mt-2 flex flex-wrap gap-3">
                    {SOCIAL_LINKS.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700"
                      >
                        {social.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <div className="space-y-5">
              <Card className="overflow-hidden p-0">
                <iframe
                  title="Mapa Clinicadent"
                  className="min-h-[260px] w-full"
                  src="https://maps.google.com/maps?q=Av.%20Apoquindo%201234%20Las%20Condes&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                />
              </Card>

              <Card>
                <h3 className="text-lg font-bold text-secondary">Formulario de consulta</h3>
                <form className="mt-4 space-y-3" onSubmit={onSubmit}>
                  <Input
                    id="lead-name"
                    label="Nombre"
                    value={formData.name}
                    onChange={(event) => onChange('name', event.target.value)}
                    required
                  />
                  <Input
                    id="lead-email"
                    label="Correo electronico"
                    type="email"
                    value={formData.email}
                    onChange={(event) => onChange('email', event.target.value)}
                    required
                  />
                  <Input
                    id="lead-message"
                    as="textarea"
                    label="Mensaje"
                    value={formData.message}
                    onChange={(event) => onChange('message', event.target.value)}
                    required
                  />
                  <Button type="submit" block>
                    Enviar consulta
                  </Button>
                </form>
              </Card>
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

export default ContactSection
