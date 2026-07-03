import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import NetworkToggle from '../components/NetworkToggle'
import NotificationsDropdown from '../components/NotificationsDropdown'
import { useApp } from '../context/AppContext'

const socialMeta = [
  { name: 'Instagram', dot: '#C13584', fg: '#E891C0', bg: 'rgba(193,53,132,.18)', ratio: '1:1 · cuadrado' },
  { name: 'TikTok', dot: '#C9CCD6', fg: '#fff', bg: 'rgba(255,255,255,.10)', ratio: '9:16 · vertical' },
  { name: 'Facebook', dot: '#1877F2', fg: '#5C9DF5', bg: 'rgba(24,119,242,.16)', ratio: '4:5 · retrato' },
  { name: 'LinkedIn', dot: '#0A66C2', fg: '#4D97DB', bg: 'rgba(10,102,194,.18)', ratio: '1.91:1 · horizontal' },
]

const hashtagPool = ['#ColdBrew', '#CafeDeEspecialidad', '#Verano', '#CaféFrío', '#CafeArtesanal', '#MomentoCafé', '#VeranoFresco', '#SpecialtyCoffee', '#CaféLocal']

const defaultCaption =
  'Llegó el verano y con él nuestro nuevo Cold Brew de especialidad ☀️ Frío, suave y con ese punto dulce que estabas esperando. Pasá por Caféteca y refrescá tu día ❄️'

function StrokeIcon({ d, size = 24, color = '#262626', strokeWidth = 1.8 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={strokeWidth} strokeLinejoin="round">
      <path d={d} />
    </svg>
  )
}

function FillIcon({ d, size = 24, color = '#fff' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
      <path d={d} />
    </svg>
  )
}

const PATHS = {
  heart: 'M12 21s-7.5-4.6-9.6-9.2C1 8.3 2.6 5.5 5.6 5.5c1.9 0 3.2 1.1 4.4 2.6 1.2-1.5 2.5-2.6 4.4-2.6 3 0 4.6 2.8 3.2 6.3C19.5 16.4 12 21 12 21z',
  comment: 'M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 20l1.1-5A8.5 8.5 0 1 1 21 11.5z',
  share: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  bookmark: 'M6 3h12v18l-6-4-6 4V3z',
  thumb: 'M7 11v9M2 12v8h2M14 4l-1 5h6l-1.5 11H7l0-9 3-7h2a2 2 0 0 1 2 2z',
  send: 'M3 12h18M3 6h18M3 18h18',
}

function ImageBox({ ratio, label, filter, scale }) {
  return (
    <div className="relative w-full overflow-hidden bg-[#111]" style={{ aspectRatio: ratio }}>
      <div
        className="absolute inset-0"
        style={{
          background: 'repeating-linear-gradient(48deg,#7a4a2e,#7a4a2e 16px,#8f5836 16px,#8f5836 32px)',
          filter,
          transform: `scale(${scale})`,
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="font-mono text-[11px] text-white/85 bg-black/35 px-2.5 py-1 rounded">{label}</span>
      </div>
    </div>
  )
}

function BrandRow({ sub, businessName }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-primary-500 to-accent flex-none p-[2px]">
        <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
          <span className="font-display font-bold text-[13px] text-neutral-text">{businessName.charAt(0).toUpperCase()}</span>
        </div>
      </div>
      <div className="leading-tight">
        <div className="text-[13px] font-bold text-neutral-text">{businessName}</div>
        {sub && <div className="text-[11px] text-[#8A8E9E]">{sub}</div>}
      </div>
    </div>
  )
}

function SideIcon({ children, label }) {
  return (
    <div className="flex flex-col items-center gap-1">
      {children}
      <span className="text-[11px] font-semibold text-white">{label}</span>
    </div>
  )
}

function InstagramPreview({ caption, hashtags, filter, scale, businessName }) {
  return (
    <div className="bg-white font-sans">
      <div className="flex items-center justify-between px-3.5 py-2.5">
        <BrandRow sub="Patrocinado" businessName={businessName} />
        <span className="text-[#262626] text-xl tracking-widest leading-none">⋯</span>
      </div>
      <ImageBox ratio="1 / 1" label="imagen generada" filter={filter} scale={scale} />
      <div className="flex items-center justify-between px-3.5 pt-2.5 pb-1">
        <div className="flex gap-3.5">
          <StrokeIcon d={PATHS.heart} />
          <StrokeIcon d={PATHS.comment} />
          <StrokeIcon d={PATHS.share} />
        </div>
        <StrokeIcon d={PATHS.bookmark} />
      </div>
      <div className="px-3.5 pb-1 text-[13px] font-semibold text-[#262626]">1.248 Me gusta</div>
      <div className="px-3.5 pb-1 text-[13px] text-[#262626] leading-snug">
        <span className="font-bold">{businessName.toLowerCase()} </span>
        {caption} <span className="text-[#385898]">{hashtags.join(' ')}</span>
      </div>
      <div className="px-3.5 pb-3.5 pt-0.5 text-xs text-[#8e8e8e]">Ver los 86 comentarios</div>
    </div>
  )
}

function TikTokPreview({ caption, hashtags, filter, scale, businessName }) {
  return (
    <div className="relative bg-black">
      <ImageBox ratio="9 / 16" label="video generado" filter={filter} scale={scale} />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom,rgba(0,0,0,.25),transparent 30%,transparent 60%,rgba(0,0,0,.55))' }}
      />
      <div className="absolute right-3 bottom-[90px] flex flex-col gap-[18px] items-center">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-500 to-accent p-[2px]">
          <div className="w-full h-full rounded-full bg-white flex items-center justify-center">
            <span className="font-display font-bold text-[15px] text-neutral-text">{businessName.charAt(0).toUpperCase()}</span>
          </div>
        </div>
        <SideIcon label="24.5k">
          <FillIcon d={PATHS.heart} size={30} />
        </SideIcon>
        <SideIcon label="312">
          <FillIcon d={PATHS.comment} size={30} />
        </SideIcon>
        <SideIcon label="Compartir">
          <FillIcon d={PATHS.share} size={30} />
        </SideIcon>
      </div>
      <div className="absolute left-3.5 right-[70px] bottom-[18px] text-white">
        <div className="text-sm font-bold mb-1">@{businessName.toLowerCase().replace(/\s+/g, '')}</div>
        <div className="text-[12.5px] leading-snug">
          {caption} <span className="font-semibold">{hashtags.slice(0, 3).join(' ')}</span>
        </div>
      </div>
    </div>
  )
}

function FbAction({ d, label }) {
  return (
    <div className="flex-1 flex items-center justify-center gap-[7px] py-2.5 text-[13px] font-semibold text-[#65676B]">
      <StrokeIcon d={d} size={20} color="#65676B" />
      {label}
    </div>
  )
}

function FacebookPreview({ caption, hashtags, filter, scale, businessName }) {
  return (
    <div className="bg-white font-sans">
      <div className="flex items-center justify-between px-3.5 pt-3 pb-2">
        <BrandRow sub="Publicidad · 2 h" businessName={businessName} />
        <span className="text-[#65676B] text-xl leading-none">⋯</span>
      </div>
      <div className="px-3.5 pb-2.5 text-[13.5px] text-neutral-text leading-relaxed">
        {caption} <span className="text-[#385898]">{hashtags.slice(0, 3).join(' ')}</span>
      </div>
      <ImageBox ratio="4 / 5" label="imagen generada" filter={filter} scale={scale} />
      <div className="flex items-center justify-between px-3.5 py-2 text-xs text-[#65676B]">
        <span>👍❤️ 842</span>
        <span>63 comentarios · 12 veces compartido</span>
      </div>
      <div className="flex border-t border-b border-[#E4E6EB] mx-1.5">
        <FbAction d={PATHS.thumb} label="Me gusta" />
        <FbAction d={PATHS.comment} label="Comentar" />
        <FbAction d={PATHS.share} label="Compartir" />
      </div>
    </div>
  )
}

function LiAction({ d, label }) {
  return (
    <div className="flex-1 flex items-center justify-center gap-1.5 py-2.5 text-[12.5px] font-semibold text-[#666]">
      <StrokeIcon d={d} size={18} color="#666" />
      {label}
    </div>
  )
}

function LinkedInPreview({ caption, hashtags, filter, scale, businessName }) {
  return (
    <div className="bg-white font-sans">
      <div className="flex items-start justify-between px-3.5 pt-3 pb-2">
        <BrandRow sub="Cafetería de especialidad · Promocionado" businessName={businessName} />
        <span className="text-[#666] text-xl leading-none">⋯</span>
      </div>
      <div className="px-3.5 pt-0.5 pb-2.5 text-[13.5px] text-neutral-text leading-relaxed">
        {caption} <span className="text-[#0A66C2] font-semibold">{hashtags.slice(0, 3).join(' ')}</span>
      </div>
      <ImageBox ratio="1.91 / 1" label="imagen generada" filter={filter} scale={scale} />
      <div className="px-3.5 py-2 text-xs text-[#666]">👍💡 211 · 18 comentarios</div>
      <div className="flex border-t border-[#E8E8E8] mx-1.5">
        <LiAction d={PATHS.thumb} label="Recomendar" />
        <LiAction d={PATHS.comment} label="Comentar" />
        <LiAction d={PATHS.share} label="Compartir" />
        <LiAction d={PATHS.send} label="Enviar" />
      </div>
    </div>
  )
}

export default function Editor() {
  const navigate = useNavigate()
  const location = useLocation()
  const { businessName } = useApp()
  const incomingIdea = location.state?.idea
  const incomingNetwork = location.state?.network

  const [caption, setCaption] = useState(incomingIdea || defaultCaption)
  const [hashtags, setHashtags] = useState(['#ColdBrew', '#CafeDeEspecialidad', '#Verano', '#CaféFrío'])
  const [active, setActive] = useState(incomingNetwork || 'Instagram')
  const [crop, setCrop] = useState('Cuadrado')
  const [brightness, setBrightness] = useState(58)
  const [contrast, setContrast] = useState(52)
  const [zoom, setZoom] = useState(30)

  const activeMeta = socialMeta.find((s) => s.name === active) || socialMeta[0]
  const fullText = caption + ' ' + hashtags.join(' ')
  const charCount = fullText.length
  const countColor = charCount > 2200 ? 'text-error' : 'text-dark-muted-soft'

  const filter = `brightness(${(0.7 + (brightness / 100) * 0.7).toFixed(2)}) contrast(${(0.7 + (contrast / 100) * 0.7).toFixed(2)})`
  const scale = 1 + zoom / 100

  const removeHash = (tag) => setHashtags((hs) => hs.filter((h) => h !== tag))
  const addHash = () => {
    const next = hashtagPool.find((p) => !hashtags.includes(p))
    if (next) setHashtags((hs) => [...hs, next])
  }

  const sliders = [
    { key: 'brightness', label: 'Brillo', value: brightness, display: (brightness - 50 >= 0 ? '+' : '') + (brightness - 50), set: setBrightness },
    { key: 'contrast', label: 'Contraste', value: contrast, display: (contrast - 50 >= 0 ? '+' : '') + (contrast - 50), set: setContrast },
    { key: 'zoom', label: 'Recorte / Zoom', value: zoom, display: zoom + '%', set: setZoom },
  ]

  const previewProps = { caption, hashtags, filter, scale, businessName }
  const PreviewComponent = { Instagram: InstagramPreview, TikTok: TikTokPreview, Facebook: FacebookPreview, LinkedIn: LinkedInPreview }[active]

  return (
    <div className="flex min-h-screen bg-dark-stage">
      <Sidebar />

      <div className="flex-1 flex flex-col min-h-screen overflow-auto">
        {/* HEADER */}
        <header className="flex items-center justify-between gap-5 px-10 py-[22px] border-b border-dark-border-soft sticky top-0 bg-dark-stage/90 backdrop-blur-md z-10">
          <div className="flex items-center gap-[18px] min-w-0">
            <button
              onClick={() => navigate('/crear')}
              className="inline-flex items-center gap-2 font-sans font-semibold text-sm text-dark-text-secondary bg-transparent border-[1.5px] border-dark-border rounded-md px-3.5 py-2.5"
            >
              <span className="w-[7px] h-[7px] border-l-2 border-b-2 border-dark-text-secondary rotate-45" />
              Volver a variaciones
            </button>
            <div className="min-w-0">
              <h1 className="font-display font-bold text-[22px] text-white tracking-tight">Editar y previsualizar</h1>
              <div className="flex items-center gap-2 mt-[3px]">
                <span className="text-xs font-semibold text-[#E891C0] bg-[rgba(193,53,132,.18)] rounded-pill px-2.5 py-[3px]">
                  Variación 1
                </span>
                <span className="text-xs text-dark-muted truncate max-w-[280px]">
                  {incomingIdea ? incomingIdea.slice(0, 60) : 'Promo cold brew de verano'}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 flex-none">
            <NotificationsDropdown />
            <button
              onClick={() => navigate('/ayuda')}
              className="w-[42px] h-[42px] rounded-md border border-dark-border bg-dark-surface flex items-center justify-center font-display font-bold text-lg text-primary-400"
            >
              ?
            </button>
            <div className="w-px h-6 bg-dark-border-soft mx-1" />
            <button className="font-sans font-semibold text-sm text-dark-text-secondary bg-transparent border-[1.5px] border-dark-border rounded-md px-[18px] py-2.5">
              Guardar como borrador
            </button>
            <button
              onClick={() => navigate('/dashboard')}
              className="font-sans font-semibold text-sm text-white bg-accent rounded-md px-[22px] py-2.5 shadow-button-primary"
            >
              Continuar
            </button>
          </div>
        </header>

        {/* TWO COLUMNS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 flex-1">
          {/* LEFT · EDIT PANEL */}
          <div className="border-r border-dark-border-soft px-9 py-[30px] overflow-auto bg-dark-stage">
            {/* caption */}
            <div className="mb-7">
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[13px] font-semibold text-white">Texto del post</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-primary-300 bg-primary-400/14 rounded-pill px-2.5 py-1 cursor-pointer">
                  <span className="w-2 h-2 rounded-[2px] bg-primary-400 rotate-45" />
                  Reescribir con IA
                </span>
              </div>
              <textarea
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full font-sans text-[15px] text-white bg-dark-surface border-[1.5px] border-dark-border rounded-md p-3.5 outline-none resize-none h-[120px] leading-relaxed focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
              />
              <div className="flex items-center justify-between mt-2">
                <span className="text-xs text-dark-muted">Escrito por el agente · puedes editarlo</span>
                <span className={`font-mono text-xs ${countColor}`}>{charCount} / 2200</span>
              </div>
            </div>

            {/* hashtags */}
            <div className="mb-7">
              <div className="text-[13px] font-semibold text-white mb-2.5">Hashtags sugeridos</div>
              <div className="flex flex-wrap gap-2">
                {hashtags.map((h) => (
                  <span
                    key={h}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-primary-300 bg-primary-400/14 border border-primary-400/35 rounded-pill px-3 py-[7px]"
                  >
                    {h}
                    <span
                      onClick={() => removeHash(h)}
                      className="w-3.5 h-3.5 rounded-full bg-white/[.08] inline-flex items-center justify-center text-[11px] leading-none text-dark-text-secondary cursor-pointer"
                    >
                      ×
                    </span>
                  </span>
                ))}
                <span
                  onClick={addHash}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-dark-muted bg-transparent border border-dashed border-dark-border rounded-pill px-3.5 py-[7px] cursor-pointer"
                >
                  + Añadir
                </span>
              </div>
            </div>

            {/* image adjustments */}
            <div className="mb-7">
              <div className="text-[13px] font-semibold text-white mb-3.5">Ajustes de imagen</div>
              <div className="bg-dark-base border border-dark-border-soft rounded-md px-[18px] pt-[18px] pb-1.5">
                {sliders.map((sl) => (
                  <div key={sl.key} className="mb-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[13px] text-dark-text-secondary">{sl.label}</span>
                      <span className="font-mono text-xs text-dark-muted-soft">{sl.display}</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={sl.value}
                      onChange={(e) => sl.set(Number(e.target.value))}
                      className="w-full h-[5px] rounded-sm appearance-none bg-dark-border cursor-pointer"
                      style={{ accentColor: '#7969ED' }}
                    />
                  </div>
                ))}
                <div className="flex items-center gap-2 pb-3.5">
                  {['Cuadrado', 'Retrato', 'Vertical'].map((c) => (
                    <button
                      key={c}
                      onClick={() => setCrop(c)}
                      className={`flex-1 font-sans font-semibold text-xs rounded-sm py-2.5 border-[1.5px] transition-colors ${
                        crop === c ? 'text-white bg-primary-400/18 border-primary-500' : 'text-dark-muted-soft bg-dark-surface border-dark-border'
                      }`}
                    >
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* social selector */}
            <div>
              <div className="text-[13px] font-semibold text-white mb-1">Previsualizar en</div>
              <div className="text-xs text-dark-muted mb-3">Mira cómo se adapta el mismo contenido a cada red.</div>
              <div className="flex flex-wrap gap-2">
                {socialMeta.map((s) => (
                  <NetworkToggle key={s.name} name={s.name} dot={s.dot} active={active === s.name} onClick={() => setActive(s.name)} />
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT · PREVIEW */}
          <div className="px-8 md:px-10 py-8 overflow-auto flex flex-col items-center bg-[radial-gradient(circle_at_50%_0%,#12151D,#0B0D12_70%)]">
            <div className="flex items-center gap-2.5 mb-[22px] self-start">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold rounded-pill px-3 py-[5px]"
                style={{ color: activeMeta.fg ?? '#fff', background: activeMeta.bg ?? 'rgba(255,255,255,.1)' }}
              >
                <span className="w-2 h-2 rounded-[3px]" style={{ background: activeMeta.dot }} />
                {activeMeta.name}
              </span>
              <span className="text-[13px] text-dark-muted">Vista previa · cómo se vería publicado</span>
            </div>

            {/* phone mockup */}
            <div className="w-[380px] max-w-full rounded-[42px] bg-dark-base border border-[#20242F] p-[11px] shadow-[0_30px_70px_rgba(0,0,0,.55),0_0_0_1px_rgba(255,255,255,.03)]">
              <div className="rounded-[32px] overflow-hidden bg-white relative">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[130px] h-[26px] bg-dark-base rounded-b-2xl z-10" />
                <div className="flex items-center justify-between px-[22px] pt-[11px] pb-[7px] text-xs font-semibold text-neutral-text bg-white">
                  <span>9:41</span>
                  <span className="w-4 h-[9px] border border-neutral-text rounded-sm inline-block" />
                </div>
                <div>
                  <PreviewComponent {...previewProps} />
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 mt-5 text-xs text-dark-muted">
              <span className="w-3.5 h-3.5 rounded-full bg-success/16 text-success text-[9px] inline-flex items-center justify-center font-bold">
                ✓
              </span>
              Optimizado para {activeMeta.name} · {activeMeta.ratio}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
