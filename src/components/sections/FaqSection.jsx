import faqs from '../../data/faqs.json'
import SectionTitle from '../ui/SectionTitle'

function FaqSection() {
  return (
    <section id="faq" className="section-space">
      <div className="container-app space-y-10">
        <SectionTitle
          eyebrow="FAQ"
          title="Resolvemos tus principales dudas"
          description="Si necesitas ayuda adicional, nuestro equipo puede orientarte por WhatsApp o teléfono."
        />
        <div className="mx-auto max-w-3xl space-y-4">
          {faqs.map((faq) => (
            <details key={faq.id} className="rounded-2xl bg-white p-5 shadow-soft">
              <summary className="cursor-pointer list-none pr-6 text-base font-semibold text-secondary">
                {faq.question}
              </summary>
              <p className="mt-3 text-sm text-slate-600">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FaqSection
