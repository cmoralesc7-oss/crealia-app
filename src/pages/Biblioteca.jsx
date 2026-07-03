import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import NetworkToggle from '../components/NetworkToggle'
import AppTopBar from '../components/AppTopBar'

const netMeta = {
  Instagram: { dot: '#C13584', fg: '#E891C0', bg: 'rgba(193,53,132,.18)' },
  TikTok: { dot: '#C9CCD6', fg: '#C9CCD6', bg: 'rgba(255,255,255,.08)' },
  Facebook: { dot: '#1877F2', fg: '#5C9DF5', bg: 'rgba(24,119,242,.16)' },
  LinkedIn: { dot: '#0A66C2', fg: '#4D97DB', bg: 'rgba(10,102,194,.18)' },
}

const statusMeta = {
  Borrador: { fg: '#A8ADBD', bg: 'rgba(255,255,255,.06)', dot: '#6B7080' },
  Generando: { fg: '#E0A341', bg: 'rgba(245,158,11,.14)', dot: '#F59E0B' },
  Listo: { fg: '#4ADE80', bg: 'rgba(22,163,74,.16)', dot: '#16A34A' },
  Programado: { fg: '#9A8EF1', bg: 'rgba(121,105,237,.16)', dot: '#7969ED' },
}

const stripeMap = {
  Instagram: ['#2B1A2A', '#3D2438', '#D08CB8'],
  TikTok: ['#15191F', '#22282F', '#9AA3B0'],
  Facebook: ['#15202F', '#1C2D44', '#6E92C8'],
  LinkedIn: ['#13202B', '#1A2E3D', '#5E97C0'],
}

function stripeFor(net) {
  const [a, b, fg] = stripeMap[net] || stripeMap.Instagram
  return { stripe: `repeating-linear-gradient(45deg,${a},${a} 13px,${b} 13px,${b} 26px)`, stripeFg: fg }
}

const catalog = [
  { title: 'Promo cold brew de verano', net: 'Instagram', type: 'Imagen', status: 'Listo', date: 'hoy' },
  { title: 'Reel detrás de la barra', net: 'TikTok', type: 'Video', status: 'Programado', date: 'hoy' },
  { title: 'Nuevo grano de Colombia', net: 'Facebook', type: 'Imagen', status: 'Borrador', date: 'ayer' },
  { title: 'Tips para tu café en casa', net: 'LinkedIn', type: 'Imagen', status: 'Listo', date: 'ayer' },
  { title: 'Reel latte art en cámara lenta', net: 'Instagram', type: 'Video', status: 'Generando', date: '2 días' },
  { title: 'Carrusel menú de otoño', net: 'Instagram', type: 'Imagen', status: 'Programado', date: '3 días' },
  { title: 'Oferta 2x1 los martes', net: 'Facebook', type: 'Imagen', status: 'Listo', date: '4 días' },
  { title: 'Historia: granos recién tostados', net: 'TikTok', type: 'Video', status: 'Borrador', date: '5 días' },
  { title: 'Cita inspiradora del café', net: 'LinkedIn', type: 'Imagen', status: 'Listo', date: '1 sem' },
  { title: 'Anuncio horario extendido', net: 'Instagram', type: 'Imagen', status: 'Programado', date: '1 sem' },
]

const actionDefs = [
  { name: 'Editar', glyph: '✎', color: '#A8ADBD' },
  { name: 'Descargar', glyph: '↓', color: '#7AE0A0' },
  { name: 'Duplicar', glyph: '⧉', color: '#9A8EF1' },
  { name: 'Eliminar', glyph: '🗑', color: '#F08A82' },
]

function StatusDot({ status }) {
  const color = statusMeta[status].dot
  if (status === 'Generando') {
    return <span className="w-[9px] h-[9px] rounded-full border-2 animate-crea-spin inline-block" style={{ borderColor: color, borderTopColor: 'transparent' }} />
  }
  return <span className="w-[7px] h-[7px] rounded-full inline-block" style={{ background: color }} />
}

function NetChip({ net, size = 'normal' }) {
  const nm = netMeta[net]
  const sizeClass = size === 'small' ? 'text-[11px] px-2.5 py-[3px]' : 'text-[11px] px-2.5 py-1'
  return (
    <span
      className={`inline-flex items-center gap-1.5 font-semibold rounded-pill ${sizeClass}`}
      style={{ color: nm.fg, background: nm.bg }}
    >
      <span className="w-[7px] h-[7px] rounded-[2px]" style={{ background: nm.dot }} />
      {net}
    </span>
  )
}

function StatusChip({ status }) {
  const sm = statusMeta[status]
  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded-pill px-2.5 py-1" style={{ color: sm.fg, background: sm.bg }}>
      <StatusDot status={status} />
      {status}
    </span>
  )
}

export default function Biblioteca() {
  const navigate = useNavigate()
  const [search, setSearch] = useState('')
  const [type, setType] = useState('Todos')
  const [status, setStatus] = useState('Todos')
  const [socials, setSocials] = useState({ Instagram: false, TikTok: false, Facebook: false, LinkedIn: false })
  const [view, setView] = useState('grid')

  const toggleSocial = (name) => setSocials((s) => ({ ...s, [name]: !s[name] }))
  const anySocial = Object.values(socials).some(Boolean)

  const items = catalog.filter((c) => {
    if (type !== 'Todos' && c.type !== type) return false
    if (status !== 'Todos' && c.status !== status) return false
    if (anySocial && !socials[c.net]) return false
    if (search.trim() && !c.title.toLowerCase().includes(search.trim().toLowerCase())) return false
    return true
  })

  const clearFilters = () => {
    setSearch('')
    setType('Todos')
    setStatus('Todos')
    setSocials({ Instagram: false, TikTok: false, Facebook: false, LinkedIn: false })
  }

  return (
    <div className="flex min-h-screen bg-dark-stage">
      <Sidebar />

      <main className="flex-1 px-10 pt-[34px] pb-[70px] overflow-auto">
        <AppTopBar />
        {/* HEADER */}
        <div className="flex items-start justify-between gap-5 mb-[26px]">
          <div>
            <h1 className="font-display font-bold text-3xl text-white tracking-tight mb-1.5">Biblioteca</h1>
            <p className="text-[15px] text-dark-muted">Todo tu contenido generado, en un solo lugar</p>
          </div>
          <button
            onClick={() => navigate('/crear')}
            className="font-sans font-semibold text-[15px] text-white bg-accent rounded-md px-[22px] py-[13px] shadow-button-primary flex-none whitespace-nowrap"
          >
            + Crear contenido
          </button>
        </div>

        {/* FILTER BAR */}
        <div className="flex flex-col gap-3.5 bg-dark-base border border-dark-border-soft rounded-lg px-5 py-[18px] mb-6">
          {/* row 1: search + type + view */}
          <div className="flex items-center gap-3.5 flex-wrap">
            <div className="relative flex-1 min-w-[240px]">
              <span className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 border-2 border-[#5B6480] rounded-full" />
              <span className="absolute left-6 top-[calc(50%+3px)] w-[7px] h-[2px] bg-[#5B6480] rotate-45 rounded-sm" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Buscar contenido..."
                className="w-full font-sans text-sm text-white bg-dark-surface border-[1.5px] border-dark-border rounded-md pl-[38px] pr-3.5 py-2.5 outline-none focus:border-primary-500 transition-colors"
              />
            </div>

            {/* type segmented */}
            <div className="flex bg-dark-surface border border-dark-border rounded-md p-1 gap-0.5">
              {['Todos', 'Imagen', 'Video'].map((t) => (
                <button
                  key={t}
                  onClick={() => setType(t)}
                  className={`font-sans font-semibold text-[13px] rounded-sm px-3.5 py-2 transition-colors ${
                    type === t ? 'text-white bg-[#2A2547]' : 'text-dark-muted-soft bg-transparent'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            {/* view toggle */}
            <div className="flex bg-dark-surface border border-dark-border rounded-md p-1 gap-0.5">
              <button
                onClick={() => setView('grid')}
                title="Cuadrícula"
                className={`w-[38px] h-[34px] rounded-sm flex items-center justify-center ${view === 'grid' ? 'bg-primary-500' : 'bg-transparent'}`}
              >
                <span className="grid grid-cols-2 gap-[2px] w-3.5 h-3.5">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={`rounded-[1px] ${view === 'grid' ? 'bg-white' : 'bg-dark-muted'}`} />
                  ))}
                </span>
              </button>
              <button
                onClick={() => setView('list')}
                title="Lista"
                className={`w-[38px] h-[34px] rounded-sm flex items-center justify-center ${view === 'list' ? 'bg-primary-500' : 'bg-transparent'}`}
              >
                <span className="flex flex-col gap-[3px] w-3.5">
                  {[0, 1, 2].map((i) => (
                    <span key={i} className={`h-[2px] rounded-[1px] ${view === 'list' ? 'bg-white' : 'bg-dark-muted'}`} />
                  ))}
                </span>
              </button>
            </div>
          </div>

          {/* row 2: social + status filters */}
          <div className="flex items-center gap-5 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-semibold text-[#5B6480] uppercase tracking-wide mr-0.5">Red</span>
              {Object.keys(netMeta).map((name) => (
                <NetworkToggle key={name} name={name} dot={netMeta[name].dot} active={socials[name]} onClick={() => toggleSocial(name)} size="sm" />
              ))}
            </div>
            <div className="w-px h-[22px] bg-dark-border-soft" />
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-[11px] font-semibold text-[#5B6480] uppercase tracking-wide mr-0.5">Estado</span>
              {['Todos', 'Borrador', 'Generando', 'Listo', 'Programado'].map((s) => (
                <NetworkToggle
                  key={s}
                  name={s}
                  dot={s === 'Todos' ? '#6B7080' : statusMeta[s].dot}
                  active={status === s}
                  onClick={() => setStatus(s)}
                  size="sm"
                />
              ))}
            </div>
          </div>
        </div>

        {/* result count */}
        <div className="flex items-center justify-between mb-[18px]">
          <span className="text-[13px] text-dark-muted">
            <span className="text-dark-text-secondary font-semibold">{items.length}</span> piezas · vista {view === 'grid' ? 'cuadrícula' : 'lista'}
          </span>
          <span className="text-[13px] font-semibold text-primary-400 cursor-pointer">Ordenar: Más reciente</span>
        </div>

        {items.length === 0 ? (
          <div className="border border-dark-border-soft rounded-lg bg-dark-base py-16 px-6 flex flex-col items-center text-center">
            <div className="relative w-[104px] h-[104px] mb-6 flex items-center justify-center">
              <div className="absolute inset-0 rounded-2xl bg-dark-surface border border-dark-border-soft" />
              <div className="absolute w-[46px] h-[58px] rounded-md bg-dark-surface border-[1.5px] border-dark-border -rotate-[9deg] -translate-x-[15px]" />
              <div className="absolute w-[46px] h-[58px] rounded-md bg-dark-elevated border-[1.5px] border-[#2E3447] rotate-[7deg] translate-x-[15px]" />
              <div className="relative w-[30px] h-[30px] rounded-md bg-gradient-to-br from-primary-500 to-accent rotate-45 shadow-[0_6px_20px_rgba(91,75,232,.4)]" />
            </div>
            <h2 className="font-display font-semibold text-xl text-white mb-2">No se encontraron resultados</h2>
            <p className="text-[15px] text-dark-muted mb-6 max-w-[360px] leading-relaxed">
              Ningún contenido coincide con los filtros o la búsqueda actuales. Prueba a cambiar los criterios.
            </p>
            <button
              onClick={clearFilters}
              className="font-sans font-semibold text-[15px] text-white bg-accent rounded-md px-6 py-[13px] shadow-button-primary"
            >
              Limpiar filtros
            </button>
          </div>
        ) : view === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[18px]">
            {items.map((it) => {
              const sp = stripeFor(it.net)
              const isVideo = it.type === 'Video'
              return (
                <div
                  key={it.title}
                  className="group bg-dark-surface border border-dark-border-soft rounded-lg overflow-hidden transition-all duration-150 hover:-translate-y-[3px] hover:border-[#2E3447] hover:shadow-[0_14px_34px_rgba(0,0,0,.45)]"
                >
                  <div className="aspect-square relative flex items-center justify-center" style={{ background: sp.stripe }}>
                    <span className="font-mono text-[11px]" style={{ color: sp.stripeFg }}>
                      {it.type}
                    </span>
                    {isVideo && (
                      <span className="absolute w-[38px] h-[38px] rounded-full bg-black/45 backdrop-blur-[2px] flex items-center justify-center">
                        <span className="w-0 h-0 border-l-[11px] border-l-white border-y-[7px] border-y-transparent ml-[3px]" />
                      </span>
                    )}
                    <span className="absolute top-2.5 left-2.5">
                      <StatusChip status={it.status} />
                    </span>
                    <div className="absolute top-[9px] right-[9px] flex gap-1.5 opacity-0 -translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-150">
                      {actionDefs.map((a) => (
                        <span
                          key={a.name}
                          title={a.name}
                          className="w-[30px] h-[30px] rounded-md bg-dark-base/[.82] backdrop-blur-sm border border-dark-border flex items-center justify-center cursor-pointer hover:bg-[#262C3A]"
                        >
                          <span className="text-[13px] leading-none" style={{ color: a.color }}>
                            {a.glyph}
                          </span>
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="px-3.5 pt-3 pb-3.5">
                    <div className="font-display font-semibold text-sm text-white truncate mb-2">{it.title}</div>
                    <div className="flex items-center justify-between">
                      <NetChip net={it.net} />
                      <span className="font-mono text-[11px] text-[#5B6480]">{it.date}</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="bg-dark-base border border-dark-border-soft rounded-lg overflow-hidden">
            <div className="grid grid-cols-[1fr_130px_130px_120px_96px] gap-3.5 px-[22px] py-3.5 font-mono text-[11px] text-[#5B6480] uppercase tracking-wide border-b border-dark-border-soft">
              <span>Contenido</span>
              <span>Red</span>
              <span>Estado</span>
              <span>Fecha</span>
              <span className="text-right">Acciones</span>
            </div>
            {items.map((it) => {
              const sp = stripeFor(it.net)
              const isVideo = it.type === 'Video'
              return (
                <div
                  key={it.title}
                  className="group grid grid-cols-[1fr_130px_130px_120px_96px] gap-3.5 px-[22px] py-4 items-center border-b border-black/20 cursor-pointer hover:bg-dark-surface transition-colors"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-[46px] h-[46px] rounded-md flex-none relative flex items-center justify-center" style={{ background: sp.stripe }}>
                      {isVideo && <span className="w-0 h-0 border-l-[9px] border-l-white border-y-[6px] border-y-transparent ml-0.5" />}
                    </div>
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-white truncate">{it.title}</div>
                      <div className="font-mono text-[11px] text-[#5B6480]">{it.type}</div>
                    </div>
                  </div>
                  <span className="justify-self-start">
                    <NetChip net={it.net} />
                  </span>
                  <span className="justify-self-start">
                    <StatusChip status={it.status} />
                  </span>
                  <span className="font-mono text-xs text-dark-muted-soft">{it.date}</span>
                  <div className="flex gap-1.5 justify-self-end opacity-0 group-hover:opacity-100 transition-opacity">
                    {actionDefs.map((a) => (
                      <span
                        key={a.name}
                        title={a.name}
                        className="w-7 h-7 rounded-md bg-dark-surface border border-dark-border flex items-center justify-center cursor-pointer"
                      >
                        <span className="text-[13px] leading-none" style={{ color: a.color }}>
                          {a.glyph}
                        </span>
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </main>
    </div>
  )
}
