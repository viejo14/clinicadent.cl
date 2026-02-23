import { Navigate, Route, Routes } from 'react-router-dom'
import { useScrollToTop } from '../hooks/useScrollToTop'
import BookingRedirectPage from '../pages/BookingRedirectPage'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'

function ScrollToTop() {
  useScrollToTop()
  return null
}

export function AppRouter() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/agendar" element={<BookingRedirectPage />} />
        <Route path="/inicio" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </>
  )
}
