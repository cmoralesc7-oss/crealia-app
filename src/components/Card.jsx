export function Card({ className = '', children, ...props }) {
  return (
    <div
      className={`border border-neutral-border-soft rounded-xl bg-neutral-surface shadow-card ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

export function ContentCard({ title, description, tag, timestamp, status = 'Listo', imageSlot }) {
  return (
    <Card className="overflow-hidden">
      <div className="h-[190px] bg-[repeating-linear-gradient(45deg,#F1EFFE,#F1EFFE_11px,#EAE7FC_11px,#EAE7FC_22px)] flex items-center justify-center relative">
        {imageSlot ?? (
          <span className="font-mono text-[11px] text-[#8C84C8] tracking-wide">imagen generada</span>
        )}
        <span className="absolute top-3 left-3 text-[11px] font-semibold text-success bg-success-bg rounded-pill px-[11px] py-1">
          ● {status}
        </span>
      </div>
      <div className="p-[18px]">
        <div className="font-display font-semibold text-base mb-[5px]">{title}</div>
        <p className="text-[13px] text-neutral-text-secondary mb-3.5 leading-relaxed">{description}</p>
        <div className="flex items-center justify-between">
          <span className="text-[11px] font-semibold text-primary-500 bg-primary-50 rounded-pill px-2.5 py-1">
            {tag}
          </span>
          <span className="font-mono text-[11px] text-neutral-muted">{timestamp}</span>
        </div>
      </div>
    </Card>
  )
}

export function FeatureCard({ title, description, icon }) {
  return (
    <Card className="p-6">
      <div className="w-12 h-12 rounded-md bg-primary-50 flex items-center justify-center mb-[18px]">
        {icon ?? <div className="w-[18px] h-[18px] bg-primary-500 rounded-[4px] rotate-45" />}
      </div>
      <div className="font-display font-semibold text-lg mb-2">{title}</div>
      <p className="text-sm text-neutral-text-secondary leading-relaxed">{description}</p>
    </Card>
  )
}

export function PlanCard({
  badge,
  name,
  price,
  period = '/mes',
  description,
  note,
  includesLabel,
  features = [],
  cta,
  popular = true,
}) {
  return (
    <div
      className={`relative rounded-xl p-[26px] ${
        popular ? 'bg-white border-2 border-primary-500 shadow-plan-card' : 'bg-neutral-bg border border-neutral-border-soft shadow-card'
      }`}
    >
      {badge && (
        <span className="absolute -top-3 left-[26px] text-[11px] font-bold text-white bg-accent rounded-pill px-3 py-[5px] tracking-wide">
          {badge}
        </span>
      )}
      <div className="font-display font-semibold text-lg mb-1">{name}</div>
      <div className="flex items-baseline gap-1 mb-1">
        <span className="font-display font-bold text-[40px] tracking-tight">{price}</span>
        <span className="text-sm text-neutral-muted">{period}</span>
      </div>
      <p className="text-[13px] text-neutral-text-secondary mb-3">{description}</p>

      {includesLabel ? (
        <>
          {note !== undefined && <div className="text-xs text-success font-semibold min-h-[18px] mb-2">{note}</div>}
          {cta && <div className="mb-6">{cta}</div>}
          <div className="h-px bg-neutral-border-soft mb-5" />
          <div className="font-mono text-[10px] tracking-[0.12em] uppercase text-neutral-muted mb-3.5">
            {includesLabel}
          </div>
          <PlanFeatures features={features} />
        </>
      ) : (
        <>
          <PlanFeatures features={features} className="mb-[22px]" />
          {cta}
        </>
      )}
    </div>
  )
}

function PlanFeatures({ features, className = '' }) {
  return (
    <div className={`flex flex-col gap-2.5 ${className}`}>
      {features.map((f) => (
        <div key={f} className="flex items-start gap-2.5 text-[13.5px] text-neutral-text leading-snug">
          <span className="w-[18px] h-[18px] rounded-full bg-success-bg text-success text-[11px] inline-flex items-center justify-center font-bold flex-none mt-px">
            ✓
          </span>
          {f}
        </div>
      ))}
    </div>
  )
}

export default Card
