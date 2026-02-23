import { DOCTOR_IMAGES } from '../../data/media'
import doctors from '../../data/doctors.json'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'

function AboutSection() {
  return (
    <section id="nosotros" className="section-space bg-white/60">
      <div className="container-app space-y-10">
        <SectionTitle
          eyebrow="Nosotros"
          title="Equipo cercano y altamente calificado"
          description="Nuestro enfoque combina experiencia clinica, trato humano y planes personalizados."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {doctors.map((doctor) => (
            <Card key={doctor.id} className="overflow-hidden p-0">
              <img
                src={DOCTOR_IMAGES[doctor.id]}
                alt={doctor.name}
                className="h-56 w-full object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                  Especialista
                </p>
                <h3 className="mt-2 text-lg font-bold text-secondary">{doctor.name}</h3>
                <p className="mt-2 text-sm text-slate-600">{doctor.specialty}</p>
                <p className="mt-4 text-sm font-medium text-slate-700">{doctor.experience}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default AboutSection
