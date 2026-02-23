import { CLINIC_INFO, SOCIAL_LINKS } from '../../lib/constants'

function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="container-app flex flex-col gap-6 py-10 text-sm text-slate-600 md:flex-row md:items-start md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <img src={CLINIC_INFO.logo} alt="Logo Clinicadent" className="h-10 w-10 rounded-xl" />
            <p className="font-semibold text-secondary">{CLINIC_INFO.name}</p>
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
              target="_blank"
              rel="noreferrer"
              className="block transition hover:text-secondary"
            >
              {social.label}: {social.short}
            </a>
          ))}
          <p className="pt-2 text-xs">© {new Date().getFullYear()} Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
