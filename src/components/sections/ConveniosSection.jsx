import Card from '../ui/Card'
import SectionTitle from '../ui/SectionTitle'

const paymentOptions = [
  'Tarjetas de crédito y débito',
  'Transferencia bancaria',
  'Pago en cuotas con tarjetas adheridas',
]

const activeConvenios = ['Convenios empresa', 'Seguros complementarios', 'Planes familiares']

function ConveniosSection() {
  return (
    <section className="section-space bg-white">
      <div className="container-app space-y-10">
        <SectionTitle
          eyebrow="Convenios"
          title="Facilitamos tus tratamientos con más opciones de pago"
          description="Te orientamos para aprovechar tus beneficios y mantener un tratamiento continuo."
        />
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <h3 className="text-lg font-bold text-secondary">Medios de pago</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {paymentOptions.map((option) => (
                <li key={option}>• {option}</li>
              ))}
            </ul>
          </Card>
          <Card>
            <h3 className="text-lg font-bold text-secondary">Convenios activos</h3>
            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {activeConvenios.map((convenio) => (
                <li key={convenio}>• {convenio}</li>
              ))}
            </ul>
          </Card>
        </div>
      </div>
    </section>
  )
}

export default ConveniosSection
