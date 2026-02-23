import { useMemo, useState } from 'react'
import { APP_CONFIG } from '../lib/constants'

function formatPhoneForDisplay(phone) {
  const digits = String(phone || '').replace(/[^\d]/g, '')
  if (!digits) return '+56988126316'
  return digits.startsWith('56') ? `+${digits}` : `+56${digits}`
}

export function useRedirectNotice() {
  const [pendingRedirect, setPendingRedirect] = useState(null)
  const syrtixPhoneDisplay = useMemo(
    () => formatPhoneForDisplay(APP_CONFIG.whatsappFloatPhone),
    [],
  )

  function requestRedirect({ url, target = '_self', destinationLabel = 'el enlace de contacto' }) {
    setPendingRedirect({ url, target, destinationLabel })
  }

  function cancelRedirect() {
    setPendingRedirect(null)
  }

  function confirmRedirect() {
    if (!pendingRedirect?.url) return

    if (pendingRedirect.target === '_blank') {
      window.open(pendingRedirect.url, '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = pendingRedirect.url
    }

    setPendingRedirect(null)
  }

  return {
    isNoticeOpen: Boolean(pendingRedirect),
    destinationLabel: pendingRedirect?.destinationLabel ?? '',
    requestRedirect,
    cancelRedirect,
    confirmRedirect,
    syrtixWebsite: 'syrtix.com',
    syrtixPhoneDisplay,
  }
}
