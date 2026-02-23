import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CLINIC_INFO, NAV_LINKS } from '../../lib/constants'
import { buttonClasses } from '../ui/buttonClasses'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
      <div className="container-app flex h-20 items-center justify-between">
        <Link to="/" className="flex items-center gap-3 text-xl font-black tracking-tight text-secondary">
          <img src={CLINIC_INFO.logo} alt="Logo Clinicadent" className="h-10 w-10 rounded-xl" />
          <span>{CLINIC_INFO.name}</span>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-700 transition hover:text-secondary"
            >
              {link.label}
            </a>
          ))}
          <a
            href={CLINIC_INFO.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonClasses('primary')}
          >
            Reservar hora
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((state) => !state)}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold md:hidden"
        >
          Menú
        </button>
      </div>

      {open && (
        <div className="border-t border-slate-200 bg-white md:hidden">
          <div className="container-app flex flex-col gap-4 py-4">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm font-medium text-slate-700"
              >
                {link.label}
              </a>
            ))}
            <a
              href={CLINIC_INFO.bookingUrl}
              target="_blank"
              rel="noreferrer"
              onClick={() => setOpen(false)}
              className={buttonClasses('primary')}
            >
              Reservar hora
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
