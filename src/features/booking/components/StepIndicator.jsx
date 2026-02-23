import { BOOKING_STEPS } from '../booking.schema'

function StepIndicator({ currentStep }) {
  return (
    <ol className="grid gap-2 sm:grid-cols-3">
      {BOOKING_STEPS.map((step, index) => {
        const isActive = currentStep === index
        const isDone = currentStep > index

        return (
          <li
            key={step}
            className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
              isActive
                ? 'border-primary bg-primary/10 text-primary'
                : isDone
                  ? 'border-secondary bg-secondary/10 text-secondary'
                  : 'border-slate-200 bg-white text-slate-500'
            }`}
          >
            Paso {index + 1}: {step}
          </li>
        )
      })}
    </ol>
  )
}

export default StepIndicator
