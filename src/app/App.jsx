import { useLocation } from 'react-router-dom'
import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import WhatsAppFloatButton from '../components/layout/WhatsAppFloatButton'
import SplashGate from '../components/ui/SplashGate'
import { AppRouter } from './router'

function App() {
  const { pathname } = useLocation()

  return (
    <SplashGate
      pathname={pathname}
      route="/"
      storageKey="clinicadent_intro_seen"
      imageSrc="/images/gif-logo-clinicadent.gif"
      imageAlt="Presentacion de Clinicadent"
    >
      <div className="min-h-screen bg-neutral text-slate-900">
        <Navbar />
        <main>
          <AppRouter />
        </main>
        <Footer />
        <WhatsAppFloatButton />
      </div>
    </SplashGate>
  )
}

export default App
