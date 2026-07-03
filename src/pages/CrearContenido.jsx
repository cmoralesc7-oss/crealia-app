import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import NetworkToggle from '../components/NetworkToggle'
import AppTopBar from '../components/AppTopBar'
import { useApp } from '../context/AppContext'

const socialMeta = [
  { name: 'Instagram', dot: '#C13584' },
  { name: 'TikTok', dot: '#C9CCD6' },
  { name: 'Facebook', dot: '#1877F2' },
  { name: 'LinkedIn', dot: '#0A66C2' },
]

const formats = [
  { key: 'square', label: 'Cuadrada 1:1', full: 'Formato: Imagen cuadrada' },
  { key: 'story', label: 'Historia/Reel 9:16', full: 'Formato: Historia o Reel' },
  { key: 'post', label: 'Post 4:5', full: 'Formato: Post 4:5' },
]

const suggestions = ['Anuncio de producto', 'Oferta especial', 'Detrás de cámaras', 'Testimonio de cliente']

const genMessages = ['Analizando tu idea…', 'Aplicando tu identidad de marca…', 'Creando variaciones…']

const variationMeta = [
  { stripe: 'repeating-linear-gradient(45deg,#1E1B3A,#1E1B3A 12px,#272257 12px,#272257 24px)', stripeFg: '#8C84C8' },
  { stripe: 'repeating-linear-gradient(45deg,#2B1A1A,#2B1A1A 12px,#3D2422 12px,#3D2422 24px)', stripeFg: '#D08478' },
  { stripe: 'repeating-linear-gradient(45deg,#152333,#152333 12px,#1C3047 12px,#1C3047 24px)', stripeFg: '#6E92C8' },
]

const actionColors = [
  { name: 'Regenerar', color: '#7969ED' },
  { name: 'Descargar', color: '#16A34A' },
  { name: 'Editar', color: '#A8ADBD' },
  { name: 'Programar', color: '#F59E0B' },
]

const chipStyle = {
  Instagram: { fg: '#E891C0', bg: 'rgba(193,53,132,.18)' },
  TikTok: { fg: '#C9CCD6', bg: 'rgba(168,173,189,.14)' },
  Facebook: { fg: '#6EA8F0', bg: 'rgba(24,119,242,.18)' },
  LinkedIn: { fg: '#5E9BD6', bg: 'rgba(10,102,194,.2)' },
}

export default function CrearContenido() {
  const navigate = useNavigate()
  const { businessName } = useApp()
  const [contentType, setContentType] = useState('image')
  const [socials, setSocials] = useState({ Instagram: true, TikTok: false, Facebook: false, LinkedIn: false })
  const [format, setFormat] = useState('square')
  const [idea, setIdea] = useState('Post para Instagram anunciando nuestro nuevo cold brew, tono fresco y veraniego ☀️')
  const [view, setView] = useState('empty')
  const [genStep, setGenStep] = useState(0)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const toggleSocial = (name) => setSocials((s) => ({ ...s, [name]: !s[name] }))

  const startGenerating = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
    setView('generating')
    setGenStep(0)
    timers.current.push(setTimeout(() => setGenStep(1), 900))
    timers.current.push(setTimeout(() => setGenStep(2), 1800))
    timers.current.push(setTimeout(() => setView('result'), 2600))
  }

  const activeNetwork = Object.keys(socials).find((k) => socials[k]) || 'Instagram'
  const currentFormat = formats.find((f) => f.key === format)
  const panelDisabled = view === 'generating'

  const useAndContinue = () => {
    navigate('/editor', { state: { idea, network: activeNetwork } })
  }

  return (
    <div className="flex min-h-screen bg-dark-stage">
      <Sidebar />

      <main className="flex-1 grid grid-cols-1 lg:grid-cols-[380px_1fr] min-h-screen">
        {/* CONFIG PANEL */}
        <div
          className={`bg-dark-base border-r border-dark-border-soft py-[30px] px-7 overflow-auto transition-opacity duration-300 ${
            panelDisabled ? 'opacity-45 pointer-events-none' : 'opacity-100'
          }`}
        >
          <h1 className="font-display font-bold text-2xl text-white tracking-tight mb-[26px]">Crea contenido nuevo</h1>

          {/* content type */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-dark-muted-soft mb-2.5">Tipo de contenido</div>
            <div className="grid grid-cols-2 gap-2 bg-dark-surface rounded-md p-[5px]">
              <button
                onClick={() => setContentType('image')}
                className={`font-sans font-semibold text-sm rounded-sm py-2.5 flex items-center justify-center gap-2 transition-colors ${
                  contentType === 'image' ? 'bg-white text-neutral-text' : 'bg-transparent text-dark-muted-soft'
                }`}
              >
                <span className={`w-[13px] h-[13px] rounded-[3px] ${contentType === 'image' ? 'bg-neutral-text' : 'bg-dark-muted-soft'}`} />
                Imagen
              </button>
              <button
                onClick={() => setContentType('video')}
                className={`font-sans font-semibold text-sm rounded-sm py-2.5 flex items-center justify-center gap-2 transition-colors ${
                  contentType === 'video' ? 'bg-white text-neutral-text' : 'bg-transparent text-dark-muted-soft'
                }`}
              >
                <span
                  className={`w-0 h-0 border-y-[6px] border-y-transparent border-l-[9px] ${
                    contentType === 'video' ? 'border-l-neutral-text' : 'border-l-dark-muted-soft'
                  }`}
                />
                Video
              </button>
            </div>
          </div>

          {/* network */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-dark-muted-soft mb-2.5">Red social destino</div>
            <div className="flex flex-wrap gap-2">
              {socialMeta.map((s) => (
                <NetworkToggle key={s.name} name={s.name} dot={s.dot} active={socials[s.name]} onClick={() => toggleSocial(s.name)} />
              ))}
            </div>
          </div>

          {/* format */}
          <div className="mb-6">
            <div className="text-xs font-semibold text-dark-muted-soft mb-2.5">Formato</div>
            <div className="w-full font-sans text-sm text-white bg-dark-surface border-[1.5px] border-dark-border rounded px-3.5 py-3 flex items-center justify-between">
              <span>{currentFormat.full}</span>
              <span className="w-2 h-2 border-r-2 border-b-2 border-dark-muted rotate-45 -mt-1" />
            </div>
            <div className="flex flex-wrap gap-[7px] mt-2.5">
              {formats.map((f) => (
                <span
                  key={f.key}
                  onClick={() => setFormat(f.key)}
                  className={`text-[11px] font-medium rounded-pill px-2.5 py-1 cursor-pointer transition-colors ${
                    format === f.key ? 'text-primary-400 bg-primary-400/16' : 'text-dark-muted bg-dark-surface'
                  }`}
                >
                  {f.label}
                </span>
              ))}
            </div>
          </div>

          {/* prompt */}
          <div className="mb-3.5">
            <div className="text-xs font-semibold text-dark-muted-soft mb-2.5">Describe tu idea</div>
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Ej: Post para Instagram anunciando nuestro nuevo cold brew, tono fresco y veraniego"
              className="w-full font-sans text-sm text-white bg-dark-surface border-[1.5px] border-dark-border rounded-md px-3.5 py-3.5 outline-none resize-none h-[104px] leading-relaxed focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
            />
          </div>

          {/* quick chips */}
          <div className="flex flex-wrap gap-[7px] mb-6">
            {suggestions.map((q) => (
              <span
                key={q}
                onClick={() => setIdea((prev) => (prev ? prev + ' ' + q : q))}
                className="text-xs font-medium text-dark-text-secondary bg-dark-surface border border-dark-border rounded-pill px-3 py-1.5 cursor-pointer hover:border-primary-500 transition-colors"
              >
                + {q}
              </span>
            ))}
          </div>

          {/* brand toggle */}
          <div className="bg-dark-surface border border-dark-border rounded-md px-4 py-3.5 mb-6">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-sm font-semibold text-white">Usar mi identidad de marca</span>
              <div className="w-[42px] h-6 rounded-pill bg-primary-500 relative">
                <div className="w-[18px] h-[18px] rounded-full bg-white absolute top-[3px] right-[3px]" />
              </div>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="flex gap-[5px]">
                <span className="w-5 h-5 rounded-[6px] bg-primary-500 border border-white/10" />
                <span className="w-5 h-5 rounded-[6px] bg-accent border border-white/10" />
                <span className="w-5 h-5 rounded-[6px] bg-neutral-text border border-white/10" />
              </div>
              <span className="text-xs text-dark-muted">{businessName} · colores y tono</span>
            </div>
          </div>

          {/* generate */}
          <button
            onClick={startGenerating}
            className="w-full font-sans font-semibold text-base text-white bg-accent rounded-md py-[15px] shadow-button-primary"
          >
            ✨ Generar contenido
          </button>
        </div>

        {/* PREVIEW / RESULT */}
        <div className="bg-dark-stage p-8 md:p-10 overflow-auto">
          <AppTopBar />
          {view === 'empty' && (
            <div className="min-h-[560px] h-full flex flex-col items-center justify-center text-center">
              <div className="w-[88px] h-[88px] rounded-lg bg-dark-surface border border-dark-border-soft flex items-center justify-center mb-6">
                <div className="w-[30px] h-[30px] rounded-md bg-gradient-to-br from-primary-500 to-accent rotate-45" />
              </div>
              <h2 className="font-display font-semibold text-[22px] text-white mb-2">Tu contenido generado aparecerá aquí</h2>
              <p className="text-[15px] text-dark-muted max-w-[340px] leading-relaxed">
                Describe tu idea en el panel de la izquierda y pulsa{' '}
                <span className="text-dark-text-secondary font-medium">Generar contenido</span> para crear tus primeras
                variaciones.
              </p>
            </div>
          )}

          {view === 'generating' && (
            <div className="min-h-[560px] h-full flex flex-col items-center justify-center text-center">
              <div className="relative w-[130px] h-[130px] flex items-center justify-center mb-9">
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary-500 border-r-accent animate-crea-spin" />
                <div className="w-[74px] h-[74px] rounded-[21px] bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
                  <div className="w-[26px] h-[26px] bg-white rounded-md rotate-45" />
                </div>
              </div>
              <h2 className="font-display font-bold text-2xl text-white tracking-tight mb-2.5">Generando tu contenido…</h2>
              <p className="text-base text-dark-text-secondary mb-7 min-h-[24px]">{genMessages[genStep]}</p>

              <div className="flex items-center gap-2.5 w-[280px] mb-9">
                {[0, 1, 2].map((i) => (
                  <div key={i} className="flex-1 h-[6px] rounded-sm bg-dark-border-soft overflow-hidden relative">
                    <div
                      className="absolute inset-0 rounded-sm bg-gradient-to-r from-primary-500 to-accent transition-[width] duration-500"
                      style={{ width: genStep > i ? '100%' : genStep === i ? '60%' : '0%' }}
                    />
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2.5 bg-dark-surface border border-dark-border-soft rounded-md px-4 py-3 max-w-[440px]">
                <NetworkToggle name={activeNetwork} dot={socialMeta.find((s) => s.name === activeNetwork)?.dot} active size="sm" />
                <span className="text-[11px] font-semibold text-primary-400 bg-primary-400/16 rounded-pill px-[11px] py-[5px] flex-none">
                  {currentFormat.label}
                </span>
                <span className="text-[13px] text-dark-muted whitespace-nowrap overflow-hidden text-ellipsis">"{idea.slice(0, 40)}…"</span>
              </div>

              <div className="text-[13px] text-dark-muted/70 mt-[22px]">Esto puede tardar unos segundos</div>
            </div>
          )}

          {view === 'result' && (
            <>
              <div className="flex items-center justify-between mb-1.5">
                <h2 className="font-display font-semibold text-[22px] text-white">Variaciones generadas</h2>
                <span onClick={() => setView('empty')} className="text-[13px] font-semibold text-primary-400 cursor-pointer">
                  Editar configuración
                </span>
              </div>
              <div className="flex items-center gap-2 text-[13px] text-dark-muted mb-6">
                <span className="w-[15px] h-[15px] rounded-full bg-success/16 text-success text-[9px] inline-flex items-center justify-center font-bold">
                  ✓
                </span>
                3 variaciones generadas en 3s
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-[18px] mb-8">
                {variationMeta.map((v, i) => (
                  <div key={i} className="bg-dark-surface border border-dark-border-soft rounded-lg overflow-hidden animate-crea-pop">
                    <div className="aspect-square flex items-center justify-center relative" style={{ background: v.stripe }}>
                      <span className="font-mono text-[11px]" style={{ color: v.stripeFg }}>
                        imagen generada
                      </span>
                      <span className="absolute top-[11px] left-[11px] text-[11px] font-semibold text-success bg-success/18 rounded-pill px-2.5 py-1">
                        ● Listo
                      </span>
                      <span className="absolute top-[11px] right-[11px] text-[10px] font-semibold text-dark-text-secondary bg-black/45 rounded-pill px-2.5 py-1">
                        Variación {i + 1}
                      </span>
                    </div>
                    <div className="p-[13px] flex items-center justify-between">
                      <span
                        className="text-[11px] font-semibold rounded-pill px-2.5 py-1"
                        style={{ color: chipStyle[activeNetwork].fg, background: chipStyle[activeNetwork].bg }}
                      >
                        {activeNetwork}
                      </span>
                      <div className="flex items-center gap-[7px]">
                        {actionColors.map((a) => (
                          <span
                            key={a.name}
                            title={a.name}
                            className="w-[30px] h-[30px] rounded-md bg-dark-elevated inline-flex items-center justify-center cursor-pointer"
                          >
                            <span className="w-3 h-3 rounded-[3px]" style={{ background: a.color }} />
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={startGenerating}
                  className="font-sans font-semibold text-[15px] text-dark-text-secondary bg-transparent border-[1.5px] border-dark-border rounded-md px-[22px] py-[13px]"
                >
                  Generar más variaciones
                </button>
                <button
                  onClick={useAndContinue}
                  className="font-sans font-semibold text-[15px] text-white bg-accent rounded-md px-6 py-[13px] shadow-button-primary"
                >
                  Usar esta y continuar
                </button>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  )
}
