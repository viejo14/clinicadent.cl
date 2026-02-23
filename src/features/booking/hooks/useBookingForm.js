import { useState } from 'react'
import {
  BOOKING_STEPS,
  INITIAL_BOOKING_DATA,
  validateBookingStep,
} from '../booking.schema'

export function useBookingForm() {
  const [step, setStep] = useState(0)
  const [formData, setFormData] = useState(INITIAL_BOOKING_DATA)
  const [errors, setErrors] = useState({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const isLastStep = step === BOOKING_STEPS.length - 1

  function updateField(field, value) {
    setFormData((prev) => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  function previousStep() {
    setStep((prev) => Math.max(prev - 1, 0))
    setErrors({})
  }

  function nextStep() {
    const nextErrors = validateBookingStep(step, formData)
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) return false

    if (isLastStep) {
      setIsSubmitted(true)
      return true
    }

    setStep((prev) => Math.min(prev + 1, BOOKING_STEPS.length - 1))
    return true
  }

  return {
    formData,
    errors,
    step,
    isLastStep,
    isSubmitted,
    updateField,
    previousStep,
    nextStep,
  }
}
