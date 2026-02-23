import { Link } from 'react-router-dom'
import { buttonClasses } from '../components/ui/buttonClasses'
import { useSeo } from '../hooks/useSeo'

function NotFoundPage() {
  useSeo({
    title: 'Página no encontrada | Clinicadent',
    description: 'La página solicitada no existe. Vuelve al inicio de Clinicadent.',
  })

  return (
    <section className="section-space">
      <div className="container-app">
        <div className="rounded-3xl bg-white p-10 text-center shadow-soft">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">404</p>
          <h1 className="mt-4 text-3xl font-black text-secondary">Página no encontrada</h1>
          <p className="mt-3 text-slate-600">
            La ruta solicitada no existe o fue movida. Puedes volver al inicio.
          </p>
          <Link to="/" className={`mt-6 ${buttonClasses('primary')}`}>
            Volver al inicio
          </Link>
        </div>
      </div>
    </section>
  )
}

export default NotFoundPage
