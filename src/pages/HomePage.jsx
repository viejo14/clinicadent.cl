import AboutSection from '../components/sections/AboutSection'
import ContactSection from '../components/sections/ContactSection'
import HeroSection from '../components/sections/HeroSection'
import ServicesSection from '../components/sections/ServicesSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import { useSeo } from '../hooks/useSeo'

function HomePage() {
  useSeo({
    title: 'Clinicadent | Clínica Dental en Santiago',
    description:
      'Clinicadent ofrece tratamientos dentales, equipo especializado, reseñas de pacientes y agendamiento online externo por Calendly.',
  })

  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  )
}

export default HomePage
