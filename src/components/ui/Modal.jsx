function Modal({ open, title, children }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-900/50 p-4">
      <div className="w-full max-w-lg rounded-2xl bg-white p-6 shadow-soft">
        <h3 className="text-lg font-semibold text-secondary">{title}</h3>
        <div className="mt-3 text-sm text-slate-700">{children}</div>
      </div>
    </div>
  )
}

export default Modal
