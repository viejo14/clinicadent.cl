import { TESTIMONIAL_IMAGES } from '../../data/media'
import testimonials from '../../data/testimonials.json'
import SectionTitle from '../ui/SectionTitle'

function TestimonialsSection() {
  const loopTestimonials = [...testimonials, ...testimonials]
  const animationDuration = `${Math.max(24, testimonials.length * 4)}s`

  return (
    <section id="testimonios" className="section-space">
      <div className="container-app space-y-10">
        <SectionTitle
          eyebrow="Experiencias"
          title="Pacientes que ya confiaron en Clinicadent"
          description="Opiniones reales de personas que completaron tratamientos con nuestro equipo."
        />
        <div className="testimonials-marquee">
          <div className="testimonials-track" style={{ animationDuration }}>
            {loopTestimonials.map((testimonial, index) => {
              const isDuplicate = index >= testimonials.length
              const avatar = TESTIMONIAL_IMAGES[testimonial.id] || TESTIMONIAL_IMAGES['testimonio-1']

              return (
                <article
                  key={`${testimonial.id}-${index}`}
                  className="w-[280px] shrink-0 rounded-2xl bg-gradient-to-b from-white to-blue-50/70 p-6 shadow-soft md:w-[320px]"
                  aria-hidden={isDuplicate}
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={avatar}
                      alt={testimonial.name}
                      className="h-12 w-12 rounded-full object-cover ring-2 ring-primary/20"
                      loading="lazy"
                    />
                    <div>
                      <p className="text-sm font-semibold text-secondary">{testimonial.name}</p>
                      <p className="text-xs font-semibold uppercase tracking-[0.12em] text-amber-500">5.0 / 5</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">"{testimonial.text}"</p>
                </article>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}

export default TestimonialsSection
