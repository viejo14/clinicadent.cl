import Footer from '../components/layout/Footer'
import Navbar from '../components/layout/Navbar'
import { AppRouter } from './router'

function App() {
  return (
    <div className="min-h-screen bg-neutral text-slate-900">
      <Navbar />
      <main>
        <AppRouter />
      </main>
      <Footer />
    </div>
  )
}

export default App
