import Button from './Button'
import Modal from './Modal'

function RedirectNoticeModal({
  open,
  destinationLabel,
  syrtixWebsite,
  syrtixPhoneDisplay,
  onCancel,
  onConfirm,
}) {
  return (
    <Modal open={open} title="Antes de continuar">
      <p>Este es un modelo de tu proxima pagina.</p>
      <p className="mt-2">
        A continuacion seras redirigido a {destinationLabel}. Si quieres lanzar tu sitio profesional,
        contactanos en {syrtixWebsite} o {syrtixPhoneDisplay}.
      </p>
      <div className="mt-5 flex flex-wrap justify-end gap-3">
        <Button variant="soft" onClick={onCancel}>
          Cancelar
        </Button>
        <Button onClick={onConfirm}>Continuar</Button>
      </div>
    </Modal>
  )
}

export default RedirectNoticeModal
