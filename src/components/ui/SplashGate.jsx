import { useEffect, useState } from 'react'

export default function SplashGate({
  children,
  pathname,
  route = '/',
  durationMs = 1000,
  storageKey = 'intro_splash_seen',
  imageSrc,
  imageAlt = 'Splash image',
}) {
  const [showSplash, setShowSplash] = useState(false)

  useEffect(() => {
    if (pathname !== route || sessionStorage.getItem(storageKey) === '1') {
      return
    }

    const showTimeoutId = window.setTimeout(() => {
      setShowSplash(true)
    }, 0)
    const hideTimeoutId = window.setTimeout(() => {
      setShowSplash(false)
      sessionStorage.setItem(storageKey, '1')
    }, durationMs)

    return () => {
      window.clearTimeout(showTimeoutId)
      window.clearTimeout(hideTimeoutId)
    }
  }, [durationMs, pathname, route, storageKey])

  if (showSplash) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-gray-100 p-4">
        <img src={imageSrc} alt={imageAlt} className="h-auto w-full max-w-md" />
      </div>
    )
  }

  return children
}
