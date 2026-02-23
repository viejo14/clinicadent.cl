import { useRedirectNotice } from '../../hooks/useRedirectNotice'
import { APP_CONFIG } from '../../lib/constants'
import { buildWhatsAppUrl } from '../../lib/whatsapp'
import RedirectNoticeModal from '../ui/RedirectNoticeModal'

function WhatsAppFloatButton() {
  const {
    isNoticeOpen,
    destinationLabel,
    requestRedirect,
    cancelRedirect,
    confirmRedirect,
    syrtixWebsite,
    syrtixPhoneDisplay,
  } = useRedirectNotice()

  function onClick(event) {
    event.preventDefault()
    requestRedirect({
      url: buildWhatsAppUrl(APP_CONFIG.whatsappFloatMessage, APP_CONFIG.whatsappFloatPhone),
      target: '_blank',
      destinationLabel: 'WhatsApp',
    })
  }

  return (
    <>
      <div className="fixed bottom-5 right-5 z-[70] md:bottom-6 md:right-6">
        <a
          href={buildWhatsAppUrl(APP_CONFIG.whatsappFloatMessage, APP_CONFIG.whatsappFloatPhone)}
          onClick={onClick}
          aria-label="Escribir por WhatsApp"
          className="whatsapp-float relative inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-105 hover:bg-[#1ebe5d] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/30"
        >
          <span
            className="whatsapp-float-ring pointer-events-none absolute inset-0 rounded-full bg-[#25D366]/35"
            aria-hidden="true"
          />
          <svg viewBox="0 0 24 24" className="h-8 w-8 fill-current" aria-hidden="true">
            <path d="M12 2a9.93 9.93 0 0 0-8.6 15l-1.1 4a1 1 0 0 0 1.22 1.23l4-1.07A10 10 0 1 0 12 2Zm0 18a7.94 7.94 0 0 1-4-1.07 1 1 0 0 0-.74-.1l-2.1.56.56-2.1a1 1 0 0 0-.1-.75A8 8 0 1 1 12 20Zm4.52-5.7c-.24-.12-1.42-.7-1.64-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06a6.47 6.47 0 0 1-1.9-1.18 7.17 7.17 0 0 1-1.31-1.63c-.14-.24 0-.37.1-.49.1-.1.24-.28.36-.42a1.61 1.61 0 0 0 .24-.4.45.45 0 0 0-.02-.42c-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.4h-.46a.9.9 0 0 0-.64.3 2.71 2.71 0 0 0-.84 2.02A4.69 4.69 0 0 0 8.2 14a10.7 10.7 0 0 0 4.1 3.63 13.44 13.44 0 0 0 1.37.5 3.3 3.3 0 0 0 1.5.1 2.43 2.43 0 0 0 1.6-1.14 2 2 0 0 0 .14-1.14c-.06-.1-.22-.16-.46-.28Z" />
          </svg>
        </a>
      </div>
      <RedirectNoticeModal
        open={isNoticeOpen}
        destinationLabel={destinationLabel}
        syrtixWebsite={syrtixWebsite}
        syrtixPhoneDisplay={syrtixPhoneDisplay}
        onCancel={cancelRedirect}
        onConfirm={confirmRedirect}
      />
    </>
  )
}

export default WhatsAppFloatButton
