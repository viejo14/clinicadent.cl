import { CLINIC_INFO, SOCIAL_LINKS } from '../../lib/constants'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-gray-100">
      <div className="container-app flex flex-col gap-6 py-10 text-sm text-slate-600 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center">
            <img src={CLINIC_INFO.logo} alt="Logo Clinicadent" className="h-10 w-auto object-contain" />
          </div>
          <p className="mt-3">{CLINIC_INFO.address}</p>
          <p>{CLINIC_INFO.phoneDisplay}</p>
          <p>{CLINIC_INFO.email}</p>
        </div>

        <div className="space-y-1">
          <p>{CLINIC_INFO.scheduleWeek}</p>
          <p>{CLINIC_INFO.scheduleSaturday}</p>
        </div>

        <div className="space-y-2">
          <p className="font-semibold text-secondary">Redes sociales</p>
          {SOCIAL_LINKS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              className="block transition hover:text-secondary"
            >
              {social.label}: {social.short}
            </a>
          ))}
          <p className="pt-2 text-xs">(c) {new Date().getFullYear()} Todos los derechos reservados.</p>
          <p className="text-xs text-slate-500">
            Si te gusto esta pagina, contactanos desde el boton de WhatsApp.
          </p>
          <div className="mt-1 flex flex-col gap-2 border-t border-slate-200 pt-3 text-sm text-slate-500">
            <a
              href="https://syrtix.com"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition hover:text-secondary"
            >
              <img src="/images/logo_syrtix.png" alt="Syrtix.com" className="h-7 w-auto object-contain" />
              <span>Powered by Syrtix</span>
            </a>
            <a
              href="https://openwebs.cl"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3 transition hover:text-secondary"
            >
              <img
                src="/images/logo2-openwebs.png"
                alt="En colaboracion con OpenWebs.cl"
                className="h-8 w-auto object-contain"
              />
              <span>En colaboracion con OpenWebs</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
