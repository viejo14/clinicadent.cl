const variantClasses = {
  primary: 'bg-primary text-white hover:bg-teal-600',
  secondary: 'bg-secondary text-white hover:bg-blue-900',
  soft: 'bg-white text-secondary border border-blue-100 hover:bg-blue-50',
}

export function buttonClasses(variant = 'primary', block = false) {
  const width = block ? 'w-full' : ''
  return `inline-flex items-center justify-center rounded-xl px-5 py-3 text-sm font-semibold transition ${variantClasses[variant]} ${width}`
}
