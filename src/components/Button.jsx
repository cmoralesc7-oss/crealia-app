const variants = {
  primary:
    'text-white bg-accent shadow-button-primary hover:bg-accent-deep hover:shadow-button-primary-hover disabled:bg-accent-soft disabled:shadow-none disabled:cursor-not-allowed',
  secondary:
    'text-primary-500 bg-white border-[1.5px] border-primary-500 hover:text-primary-600 hover:bg-primary-50 hover:border-primary-600 disabled:text-primary-200 disabled:border-primary-100 disabled:cursor-not-allowed',
  tertiary:
    'text-primary-500 bg-transparent hover:text-primary-600 hover:bg-primary-50 disabled:text-neutral-muted disabled:cursor-not-allowed',
}

const spinnerColor = {
  primary: 'border-white/40 border-t-white',
  secondary: 'border-primary-500/30 border-t-primary-500',
  tertiary: 'border-primary-500/30 border-t-primary-500',
}

export default function Button({
  variant = 'primary',
  loading = false,
  disabled = false,
  className = '',
  children,
  ...props
}) {
  const isTertiary = variant === 'tertiary'
  return (
    <button
      disabled={disabled || loading}
      className={`inline-flex items-center gap-2 font-sans font-semibold text-[15px] rounded transition-colors ${
        isTertiary ? 'px-4 py-3' : 'px-[22px] py-3'
      } ${variants[variant]} ${loading ? 'cursor-wait' : ''} ${className}`}
      {...props}
    >
      {loading && (
        <span
          className={`w-[15px] h-[15px] rounded-full border-2 animate-crea-spin inline-block ${spinnerColor[variant]}`}
        />
      )}
      {children}
    </button>
  )
}
