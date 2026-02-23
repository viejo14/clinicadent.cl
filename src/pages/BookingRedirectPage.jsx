import { useEffect } from 'react'
import { CLINIC_INFO } from '../lib/constants'
import { buttonClasses } from '../components/ui/buttonClasses'

function BookingRedirectPage() {
  useEffect(() => {
    window.location.replace(CLINIC_INFO.bookingUrl)
  }, [])

  return (
    <section className="section-space">
      <div className="container-app">
        <div className="rounded-3xl bg-white p-8 text-center shadow-soft">
          <p className="text-sm text-slate-600">Redirigiendo a Calendly...</p>
          <a
            href={CLINIC_INFO.bookingUrl}
            target="_blank"
            rel="noreferrer"
            className={`mt-4 ${buttonClasses('primary')}`}
          >
            Abrir agenda online
          </a>
        </div>
      </div>
    </section>
  )
}

export default BookingRedirectPage
