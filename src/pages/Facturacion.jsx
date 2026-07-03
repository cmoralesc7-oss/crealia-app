import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import AppTopBar from '../components/AppTopBar'
import { useApp } from '../context/AppContext'

const planPricing = {
  Free: { price: '$0', period: '/mes' },
  Pro: { price: '$29', period: '/mes' },
  Business: { price: '$99', period: '/mes' },
}

const usage = [
  { label: 'Generaciones este mes', value: 'Ilimitadas', sub: '', check: true, pct: '100%', barColor: 'bg-success' },
  { label: 'Redes conectadas', value: '3', sub: 'de todas', check: false, pct: '100%', barColor: 'bg-primary-500' },
  { label: 'Miembros de equipo', value: '1', sub: 'de 3', check: false, pct: '33%', barColor: 'bg-accent' },
]

const invoices = [
  { date: '1 jun 2026', concept: 'Plan Pro · mensual', amount: '$29.00' },
  { date: '1 may 2026', concept: 'Plan Pro · mensual', amount: '$29.00' },
  { date: '1 abr 2026', concept: 'Plan Pro · mensual', amount: '$29.00' },
  { date: '1 mar 2026', concept: 'Plan Pro · mensual', amount: '$29.00' },
  { date: '1 feb 2026', concept: 'Plan Pro · mensual', amount: '$29.00' },
]

export default function Facturacion() {
  const navigate = useNavigate()
  const { plan, userName } = useApp()
  const pricing = planPricing[plan] || planPricing.Pro

  return (
    <div className="flex min-h-screen bg-dark-stage">
      <Sidebar />

      <main className="flex-1 px-10 pt-[34px] pb-20 overflow-auto">
        <AppTopBar />
        <div className="mb-7">
          <h1 className="font-display font-bold text-3xl text-white tracking-tight mb-1.5">Facturación y plan</h1>
          <p className="text-[15px] text-dark-muted">Gestiona tu suscripción, método de pago e historial de facturas</p>
        </div>

        <div className="flex flex-col gap-7 max-w-[1040px]">
          {/* SECCIÓN 1 · PLAN ACTUAL */}
          <section>
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B6480] mb-3">Plan actual</div>

            <div className="relative border-[1.5px] border-primary-600 rounded-xl bg-gradient-to-b from-[#15131F] to-[#101019] shadow-[0_8px_30px_rgba(91,75,232,.18)] px-7 py-7">
              <div className="flex items-start justify-between gap-6 flex-wrap">
                <div className="min-w-0">
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="font-display font-bold text-2xl text-white tracking-tight">{plan}</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-success bg-success/16 rounded-pill px-2.5 py-1">
                      <span className="w-[7px] h-[7px] rounded-full bg-success" />
                      Activo
                    </span>
                  </div>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-display font-bold text-[42px] text-white tracking-tight">{pricing.price}</span>
                    <span className="text-[15px] text-dark-muted-soft">{pricing.period}</span>
                  </div>
                  <div className="flex items-center gap-2 text-[13.5px] text-dark-muted-soft">
                    <span className="w-3.5 h-3.5 border-[1.5px] border-[#5B6480] rounded-[4px] flex-none" />
                    Se renueva el <span className="text-dark-text-secondary font-semibold">1 de julio de 2026</span>
                  </div>
                </div>

                <div className="flex flex-col items-end gap-3">
                  <button
                    onClick={() => navigate('/precios')}
                    className="font-sans font-semibold text-sm text-[#B9B0F5] bg-primary-500/12 border-[1.5px] border-primary-600 rounded-md px-5 py-2.5"
                  >
                    Cambiar de plan
                  </button>
                  <button className="font-sans font-medium text-[13px] text-dark-muted bg-transparent px-1.5 py-1 hover:text-[#E0857C] transition-colors">
                    Cancelar suscripción
                  </button>
                </div>
              </div>

              {/* usage indicators */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 mt-6 pt-6 border-t border-[#221F33]">
                {usage.map((u) => (
                  <div key={u.label} className="bg-[#0E0D16] border border-[#211F30] rounded-md px-[18px] py-4">
                    <div className="font-mono text-[10.5px] tracking-wide uppercase text-[#5B6480] mb-2.5">{u.label}</div>
                    <div className="flex items-baseline gap-1.5 mb-2.5">
                      <span className="font-display font-semibold text-lg text-white">{u.value}</span>
                      <span className="text-xs text-dark-muted">{u.sub}</span>
                      {u.check && (
                        <span className="ml-auto w-[18px] h-[18px] rounded-full bg-success/16 text-success text-[11px] font-bold inline-flex items-center justify-center">
                          ✓
                        </span>
                      )}
                    </div>
                    <div className="h-1.5 rounded-pill bg-[#1A1826] overflow-hidden">
                      <div className={`h-full rounded-pill ${u.barColor}`} style={{ width: u.pct }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* SECCIÓN 2 · MÉTODO DE PAGO */}
          <section>
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B6480] mb-3">Método de pago</div>

            <div className="border border-dark-border-soft rounded-xl bg-dark-base px-6 py-[22px] flex items-center justify-between gap-5 flex-wrap">
              <div className="flex items-center gap-[18px]">
                <div className="w-[58px] h-10 rounded-md bg-gradient-to-br from-[#1A2B5C] to-[#2456B8] flex items-end justify-start p-1.5 relative flex-none shadow-[inset_0_1px_0_rgba(255,255,255,.12)]">
                  <span className="absolute top-2 left-2 w-3.5 h-2.5 rounded-sm bg-white/55" />
                  <span className="font-display font-bold text-[11px] italic text-white tracking-tight">VISA</span>
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[15px] font-semibold text-white">Visa terminada en 4242</span>
                    <span className="text-[10.5px] font-semibold text-dark-text-secondary bg-white/[.06] rounded-pill px-2.5 py-[3px]">
                      Predeterminada
                    </span>
                  </div>
                  <div className="font-mono text-[12.5px] text-dark-muted">Expira 08 / 2027 · {userName}</div>
                </div>
              </div>
              <button className="font-sans font-semibold text-sm text-dark-text-secondary bg-dark-surface border-[1.5px] border-dark-border rounded-md px-[18px] py-2.5">
                Actualizar método de pago
              </button>
            </div>
          </section>

          {/* SECCIÓN 3 · HISTORIAL */}
          <section>
            <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B6480] mb-3">Historial de facturación</div>

            <div className="border border-dark-border-soft rounded-xl bg-dark-base overflow-hidden">
              <div className="grid grid-cols-[140px_1fr_120px_120px_60px] gap-4 px-6 py-3.5 font-mono text-[11px] text-[#5B6480] uppercase tracking-wide border-b border-dark-border-soft">
                <span>Fecha</span>
                <span>Concepto</span>
                <span>Importe</span>
                <span>Estado</span>
                <span className="text-right">Factura</span>
              </div>
              {invoices.map((r) => (
                <div
                  key={r.date}
                  className="grid grid-cols-[140px_1fr_120px_120px_60px] gap-4 px-6 py-4 items-center border-b border-black/20 hover:bg-dark-surface transition-colors"
                >
                  <span className="text-sm text-dark-text-secondary font-medium">{r.date}</span>
                  <span className="text-sm text-white">{r.concept}</span>
                  <span className="font-mono text-[13.5px] text-dark-text-secondary">{r.amount}</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-success bg-success/16 rounded-pill px-2.5 py-1 justify-self-start">
                    <span className="w-[7px] h-[7px] rounded-full bg-success" />
                    Pagado
                  </span>
                  <span
                    title="Descargar factura"
                    className="w-8 h-8 rounded-md bg-dark-surface border border-dark-border flex items-center justify-center cursor-pointer justify-self-end hover:bg-[#262C3A] hover:border-[#3A4256] transition-colors"
                  >
                    <span className="inline-block w-[11px] h-[11px] border-l-2 border-b-2 border-[#9AA3B0] -rotate-45 -mt-1" />
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* SECCIÓN 4 · UPGRADE A BUSINESS */}
          <section>
            <div className="flex items-center gap-[18px] border border-[#221F33] rounded-xl bg-gradient-to-r from-[#12111B] to-dark-base px-6 py-[22px] flex-wrap">
              <div className="w-11 h-11 rounded-md bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center flex-none">
                <div className="w-[15px] h-[15px] bg-dark-base rounded-[4px] rotate-45" />
              </div>
              <div className="flex-1 min-w-[200px]">
                <div className="font-display font-semibold text-base text-white mb-1">¿Tu equipo está creciendo?</div>
                <p className="text-[13.5px] text-[#7C808F] leading-relaxed">
                  El plan <strong className="text-[#B9B0F5] font-semibold">Business</strong> añade hasta 10 miembros, marca
                  compartida y aprobaciones de equipo.
                </p>
              </div>
              <button
                onClick={() => navigate('/precios')}
                className="font-sans font-semibold text-sm text-white bg-primary-500 rounded-md px-5 py-2.5 shadow-[0_4px_14px_rgba(91,75,232,.32)] flex-none"
              >
                Ver plan Business
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
