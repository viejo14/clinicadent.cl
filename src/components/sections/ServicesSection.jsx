import { SERVICE_IMAGES } from '../../data/media'
import services from '../../data/services.json'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'

function ServicesSection() {
  const fallbackServiceImage = '/images/service-fallback.svg'

  const handleServiceImageError = (event) => {
    if (event.currentTarget.src.endsWith(fallbackServiceImage)) return
    event.currentTarget.src = fallbackServiceImage
  }

  return (
    <section id="servicios" className="section-space">
      <div className="container-app space-y-10">
        <SectionTitle
          eyebrow="Servicios"
          title="Tratamientos para una salud oral completa"
          description="Desde prevencion hasta estetica avanzada, adaptamos cada plan al diagnostico de cada paciente."
        />
        <div className="grid gap-5 md:grid-cols-2">
          {services.map((service) => (
            <Card key={service.id} className="overflow-hidden p-0">
              <img
                src={SERVICE_IMAGES[service.id]}
                alt={service.name}
                className="h-48 w-full object-cover"
                loading="lazy"
                onError={handleServiceImageError}
              />
              <div className="p-6">
                <h3 className="text-xl font-bold text-secondary">{service.name}</h3>
                <p className="mt-3 text-sm text-slate-600">{service.description}</p>
                <div className="mt-5 flex items-center justify-between text-sm">
                  <span className="rounded-full bg-primary/10 px-3 py-1 font-semibold text-primary">
                    {service.duration}
                  </span>
                  <span className="font-semibold text-slate-700">Desde {service.priceFrom}</span>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ServicesSection
