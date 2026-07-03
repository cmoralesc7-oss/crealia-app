import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Button from '../components/Button'
import AppTopBar from '../components/AppTopBar'
import { useApp } from '../context/AppContext'

const metrics = [
  { label: 'Generaciones este mes', value: '47', iconBg: 'bg-primary-400/16', iconFg: 'bg-primary-400', showIcons: false },
  { label: 'Contenido listo', value: '12', iconBg: 'bg-success/16', iconFg: 'bg-success', showIcons: false },
  { label: 'Programado', value: '5', iconBg: 'bg-warning/16', iconFg: 'bg-warning', showIcons: false },
  { label: 'Redes conectadas', value: '3', iconBg: 'bg-accent/16', iconFg: 'bg-accent', showIcons: true },
]

const inProgress = [
  {
    title: 'Reel lanzamiento producto',
    kind: 'video',
    stripe: 'repeating-linear-gradient(45deg,#1E1B3A,#1E1B3A 11px,#272257 11px,#272257 22px)',
    stripeFg: '#8C84C8',
    status: 'Generando',
    statusFg: '#F59E0B',
    statusBg: 'rgba(245,158,11,.16)',
    spinning: true,
    network: 'TikTok',
    chipFg: '#C9CCD6',
    chipBg: 'rgba(168,173,189,.14)',
    action: 'Ver',
  },
  {
    title: 'Carrusel tips de marca',
    kind: 'imagen',
    stripe: 'repeating-linear-gradient(45deg,#1A1F2B,#1A1F2B 11px,#222838 11px,#222838 22px)',
    stripeFg: '#5B6480',
    status: 'Borrador',
    statusFg: '#A8ADBD',
    statusBg: 'rgba(168,173,189,.14)',
    spinning: false,
    network: 'Instagram',
    chipFg: '#E891C0',
    chipBg: 'rgba(193,53,132,.18)',
    action: 'Continuar',
  },
  {
    title: 'Anuncio descuento 20%',
    kind: 'imagen',
    stripe: 'repeating-linear-gradient(45deg,#1A1F2B,#1A1F2B 11px,#222838 11px,#222838 22px)',
    stripeFg: '#5B6480',
    status: 'Borrador',
    statusFg: '#A8ADBD',
    statusBg: 'rgba(168,173,189,.14)',
    spinning: false,
    network: 'Facebook',
    chipFg: '#6EA8F0',
    chipBg: 'rgba(24,119,242,.18)',
    action: 'Continuar',
  },
]

const recent = [
  {
    title: 'Promo café de verano',
    kind: 'imagen generada',
    stripe: 'repeating-linear-gradient(45deg,#1E1B3A,#1E1B3A 12px,#272257 12px,#272257 24px)',
    stripeFg: '#8C84C8',
    network: 'Instagram',
    chipFg: '#E891C0',
    chipBg: 'rgba(193,53,132,.18)',
    date: 'hoy',
  },
  {
    title: 'Tip del barista',
    kind: 'video generado',
    stripe: 'repeating-linear-gradient(45deg,#2B1A1A,#2B1A1A 12px,#3D2422 12px,#3D2422 24px)',
    stripeFg: '#D08478',
    network: 'TikTok',
    chipFg: '#C9CCD6',
    chipBg: 'rgba(168,173,189,.14)',
    date: 'hoy',
  },
  {
    title: 'Nuevo horario',
    kind: 'imagen generada',
    stripe: 'repeating-linear-gradient(45deg,#152333,#152333 12px,#1C3047 12px,#1C3047 24px)',
    stripeFg: '#6E92C8',
    network: 'Facebook',
    chipFg: '#6EA8F0',
    chipBg: 'rgba(24,119,242,.18)',
    date: 'ayer',
  },
  {
    title: 'Caso de cliente',
    kind: 'imagen generada',
    stripe: 'repeating-linear-gradient(45deg,#13212F,#13212F 12px,#1A2D40 12px,#1A2D40 24px)',
    stripeFg: '#5E8BB8',
    network: 'LinkedIn',
    chipFg: '#5E9BD6',
    chipBg: 'rgba(10,102,194,.2)',
    date: '2 días',
  },
]

export default function Dashboard() {
  const navigate = useNavigate()
  const { userName, plan } = useApp()
  const firstName = userName.split(' ')[0]

  return (
    <div className="flex min-h-screen bg-dark-stage">
      <Sidebar />

      <main className="flex-1 px-10 pt-[34px] pb-14 overflow-auto">
        <AppTopBar />
        {/* welcome header */}
        <div className="flex items-start justify-between gap-6 mb-[34px]">
          <div>
            <h1 className="font-display font-bold text-[32px] tracking-tight text-white mb-1.5">Hola, {firstName} 👋</h1>
            <p className="text-[17px] text-dark-muted-soft">¿Qué quieres crear hoy?</p>
          </div>
          <Button variant="primary" className="whitespace-nowrap" onClick={() => navigate('/crear')}>
            + Crear contenido
          </Button>
        </div>

        {/* metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {metrics.map((m) => (
            <div key={m.label} className="bg-dark-surface border border-dark-border-soft rounded-md p-5">
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className={`w-[30px] h-[30px] rounded-[9px] flex items-center justify-center ${m.iconBg}`}>
                  <span className={`w-3 h-3 rounded-[4px] ${m.iconFg}`} />
                </span>
                <span className="text-[13px] text-dark-muted-soft">{m.label}</span>
              </div>
              <div className="flex items-end gap-2.5">
                <span className="font-display font-bold text-[32px] text-white leading-none tracking-tight">{m.value}</span>
                {m.showIcons && (
                  <div className="flex gap-[5px] mb-1">
                    <span className="w-[18px] h-[18px] rounded-[6px] bg-social-instagram-fg" />
                    <span className="w-[18px] h-[18px] rounded-[6px] bg-neutral-text border border-dark-border" />
                    <span className="w-[18px] h-[18px] rounded-[6px] bg-social-facebook-fg" />
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* continue working */}
        <div className="flex items-center justify-between mb-[18px]">
          <h2 className="font-display font-semibold text-xl text-white">Continuar trabajando</h2>
          <span onClick={() => navigate('/biblioteca')} className="text-[13px] font-semibold text-primary-400 cursor-pointer">
            Ver todo
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-10">
          {inProgress.map((c) => (
            <div key={c.title} className="bg-dark-surface border border-dark-border-soft rounded-md overflow-hidden">
              <div className="h-[130px] flex items-center justify-center relative" style={{ background: c.stripe }}>
                <span className="font-mono text-[11px]" style={{ color: c.stripeFg }}>
                  {c.kind}
                </span>
                <span
                  className="absolute top-[11px] left-[11px] inline-flex items-center gap-1.5 text-[11px] font-semibold rounded-pill px-2.5 py-1"
                  style={{ color: c.statusFg, background: c.statusBg }}
                >
                  {c.spinning ? (
                    <span className="w-[11px] h-[11px] rounded-full border-2 border-warning/35 border-t-warning animate-crea-spin inline-block" />
                  ) : (
                    <span className="w-[7px] h-[7px] rounded-full" style={{ background: c.statusFg }} />
                  )}
                  {c.status}
                </span>
              </div>
              <div className="p-4">
                <div className="font-display font-semibold text-[15px] text-white mb-2">{c.title}</div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-semibold rounded-pill px-2.5 py-1"
                    style={{ color: c.chipFg, background: c.chipBg }}
                  >
                    {c.network}
                  </span>
                  <span className="text-[13px] font-semibold text-primary-400 cursor-pointer">{c.action}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* recent */}
        <div className="flex items-center justify-between mb-[18px]">
          <h2 className="font-display font-semibold text-xl text-white">Contenido reciente</h2>
          <span onClick={() => navigate('/biblioteca')} className="text-[13px] font-semibold text-primary-400 cursor-pointer">
            Ir a la biblioteca
          </span>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {recent.map((r) => (
            <div key={r.title} className="bg-dark-surface border border-dark-border-soft rounded-md overflow-hidden">
              <div className="aspect-[4/5] flex items-center justify-center relative" style={{ background: r.stripe }}>
                <span className="font-mono text-[10px]" style={{ color: r.stripeFg }}>
                  {r.kind}
                </span>
                <span className="absolute top-[11px] left-[11px] text-[11px] font-semibold text-success bg-success/16 rounded-pill px-2.5 py-1">
                  ● Listo
                </span>
              </div>
              <div className="p-3.5">
                <div className="font-display font-semibold text-sm text-white mb-2.5 truncate">{r.title}</div>
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-semibold rounded-pill px-[9px] py-1"
                    style={{ color: r.chipFg, background: r.chipBg }}
                  >
                    {r.network}
                  </span>
                  <span className="font-mono text-[11px] text-dark-muted">{r.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* plan usage banner */}
        <div className="bg-gradient-to-br from-[#1E1B3A] to-dark-surface border border-[#2A2557] rounded-xl px-7 py-6 flex items-center justify-between gap-7 flex-wrap">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-md bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center flex-none">
              <div className="w-4 h-4 bg-white rounded-[4px] rotate-45" />
            </div>
            <div>
              <div className="font-display font-semibold text-[17px] text-white mb-0.5">
                Plan {plan} · Generaciones ilimitadas
              </div>
              <div className="text-sm text-dark-text-secondary">Crea sin límites en todas tus redes sociales.</div>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-none">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-success bg-success/14 rounded-pill px-3.5 py-2">
              <span className="w-[7px] h-[7px] rounded-full bg-success" />
              Activo
            </div>
            <button className="font-sans font-semibold text-sm text-white bg-transparent border-[1.5px] border-[#3A3470] rounded-md px-[18px] py-2.5">
              Administrar
            </button>
          </div>
        </div>
      </main>
    </div>
  )
}
