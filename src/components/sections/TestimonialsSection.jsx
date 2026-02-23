import { TESTIMONIAL_IMAGES } from '../../data/media'
import testimonials from '../../data/testimonials.json'
import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'

function TestimonialsSection() {
  return (
    <section id="testimonios" className="section-space">
      <div className="container-app space-y-10">
        <SectionTitle
          eyebrow="Experiencias"
          title="Pacientes que ya confiaron en Clinicadent"
          description="Opiniones reales de personas que completaron tratamientos con nuestro equipo."
        />
        <div className="grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Card key={testimonial.id} className="bg-gradient-to-b from-white to-blue-50/70">
              <div className="flex items-center gap-3">
                <img
                  src={TESTIMONIAL_IMAGES[testimonial.id]}
                  alt={testimonial.name}
                  className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
                  loading="lazy"
                />
                <div>
                  <p className="text-sm font-semibold text-secondary">{testimonial.name}</p>
                  <p className="text-xs text-amber-500">★★★★★</p>
                </div>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-slate-700">“{testimonial.text}”</p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
