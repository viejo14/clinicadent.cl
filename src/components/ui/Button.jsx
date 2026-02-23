import { buttonClasses } from './buttonClasses'

function Button({
  children,
  type = 'button',
  variant = 'primary',
  block = false,
  onClick,
  disabled = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${buttonClasses(variant, block)} disabled:cursor-not-allowed disabled:opacity-60`}
    >
      {children}
    </button>
  )
}

export default Button
