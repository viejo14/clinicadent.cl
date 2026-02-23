function Input({
  label,
  id,
  as = 'input',
  options = [],
  error,
  className = '',
  ...props
}) {
  const baseStyles =
    'mt-2 w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-slate-900 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20'

  return (
    <label htmlFor={id} className={`block text-sm font-medium text-slate-700 ${className}`}>
      {label}
      {as === 'select' && (
        <select id={id} className={baseStyles} {...props}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      )}
      {as === 'textarea' && <textarea id={id} className={`${baseStyles} min-h-24`} {...props} />}
      {as === 'input' && <input id={id} className={baseStyles} {...props} />}
      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  )
}

export default Input
