const socialStyles = {
  Instagram: 'text-social-instagram-fg bg-social-instagram-bg',
  TikTok: 'text-social-tiktok-fg bg-social-tiktok-bg',
  Facebook: 'text-social-facebook-fg bg-social-facebook-bg',
  LinkedIn: 'text-social-linkedin-fg bg-social-linkedin-bg',
}

const socialDot = {
  Instagram: 'bg-social-instagram-fg',
  TikTok: 'bg-social-tiktok-fg',
  Facebook: 'bg-social-facebook-fg',
  LinkedIn: 'bg-social-linkedin-fg',
}

export function SocialChip({ network, className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-2 text-[13px] font-semibold rounded-pill px-3.5 py-[7px] ${socialStyles[network]} ${className}`}
    >
      <span className={`w-[9px] h-[9px] rounded-[3px] ${socialDot[network]}`} />
      {network}
    </span>
  )
}

const statusConfig = {
  draft: { label: 'Borrador', fg: 'text-neutral-secondary', bg: 'bg-neutral-border-softer', dot: 'bg-neutral-muted' },
  generating: { label: 'Generando', fg: 'text-warning-text', bg: 'bg-warning-bg', spinner: true },
  ready: { label: 'Listo', fg: 'text-success', bg: 'bg-success-bg', dot: 'bg-success' },
}

export function StatusChip({ status = 'ready', className = '' }) {
  const cfg = statusConfig[status]
  return (
    <span
      className={`inline-flex items-center gap-2 text-[13px] font-semibold rounded-pill px-3.5 py-[7px] ${cfg.fg} ${cfg.bg} ${className}`}
    >
      {cfg.spinner ? (
        <span className="w-[13px] h-[13px] rounded-full border-2 border-warning-text/30 border-t-warning-text animate-crea-spin inline-block" />
      ) : (
        <span className={`w-2 h-2 rounded-full ${cfg.dot}`} />
      )}
      {cfg.label}
    </span>
  )
}

const sizeStyles = {
  sm: 'text-[11px] px-[9px] py-[3px]',
  md: 'text-[13px] px-3 py-[5px]',
  lg: 'text-sm px-[15px] py-[7px]',
}

export function Chip({ size = 'md', className = '', children }) {
  return (
    <span
      className={`inline-flex items-center font-semibold text-primary-500 bg-primary-50 rounded-pill ${sizeStyles[size]} ${className}`}
    >
      {children}
    </span>
  )
}

export default Chip
