import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import Button from '../components/Button'
import { Card } from '../components/Card'
import Field from '../components/Field'

const stepLabels = {
  1: 'Sobre tu negocio',
  2: 'Tu identidad visual',
  3: 'Tus redes sociales',
  4: 'Listo para crear',
}

const industries = ['Gastronomía', 'Moda', 'Belleza', 'Tecnología', 'Servicios', 'Salud', 'Educación', 'Otro']

const toneOptions = ['Cercano y casual', 'Profesional', 'Divertido y atrevido', 'Inspirador', 'Minimalista']

const brandColors = [
  { label: 'Primario', hex: '#5B4BE8' },
  { label: 'Acento', hex: '#FF6B5C' },
  { label: 'Neutro', hex: '#1A1C23' },
]

const socialMeta = [
  { key: 'Instagram', desc: 'Posts, reels e historias', iconBg: 'bg-social-instagram-bg', iconFg: 'bg-social-instagram-fg' },
  { key: 'TikTok', desc: 'Videos cortos', iconBg: 'bg-social-tiktok-bg', iconFg: 'bg-social-tiktok-fg' },
  { key: 'Facebook', desc: 'Publicaciones y anuncios', iconBg: 'bg-social-facebook-bg', iconFg: 'bg-social-facebook-fg' },
  { key: 'LinkedIn', desc: 'Contenido profesional', iconBg: 'bg-social-linkedin-bg', iconFg: 'bg-social-linkedin-fg' },
]

export default function Onboarding() {
  const navigate = useNavigate()
  const { businessName, setBusinessName } = useApp()
  const [step, setStep] = useState(1)
  const [tone, setTone] = useState('Cercano y casual')
  const [socials, setSocials] = useState({ Instagram: true, TikTok: true, Facebook: false, LinkedIn: false })

  const goBack = () => setStep((s) => Math.max(1, s - 1))
  const goNext = () => setStep((s) => Math.min(4, s + 1))
  const toggleSocial = (key) => setSocials((s) => ({ ...s, [key]: !s[key] }))

  return (
    <div className="min-h-screen bg-neutral-bg flex flex-col">
      {/* TOP BAR */}
      <div className="px-10 py-[22px] flex items-center justify-between">
        <div className="flex items-center gap-[11px]">
          <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
            <div className="w-[11px] h-[11px] bg-white rounded-[3px] rotate-45" />
          </div>
          <span className="font-display font-bold text-lg tracking-tight">
            Crea<span className="text-accent">lia</span>
          </span>
        </div>
        {step < 4 && (
          <span
            onClick={() => navigate('/dashboard')}
            className="text-sm text-neutral-muted font-medium cursor-pointer"
          >
            Omitir por ahora
          </span>
        )}
      </div>

      {/* PROGRESS */}
      <div className="max-w-[520px] w-full mx-auto px-10 pt-2">
        <div className="flex items-center gap-2.5">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className={`flex-1 h-[6px] rounded-sm ${n <= step ? 'bg-primary-500' : 'bg-neutral-border-soft'}`} />
          ))}
        </div>
        <div className="flex items-center justify-between mt-2.5">
          <span className="font-mono text-[11px] tracking-widest uppercase text-primary-500 font-medium">
            {stepLabels[step]}
          </span>
          <span className="font-mono text-[11px] text-neutral-muted">Paso {step} de 4</span>
        </div>
      </div>

      {/* CONTENT */}
      <div className="flex-1 flex items-center justify-center px-10 py-8">
        <div className="w-full max-w-[560px]">
          {step === 1 && (
            <>
              <h1 className="font-display font-bold text-3xl md:text-[34px] tracking-tight mb-2 text-center">
                Cuéntanos sobre tu negocio
              </h1>
              <p className="text-base text-neutral-text-secondary mb-8 text-center">
                Esto ayuda a Crealia a generar contenido que suene a ti.
              </p>
              <Card className="p-[30px] flex flex-col gap-[18px]">
                <Field label="Nombre del negocio" value={businessName} onChange={(e) => setBusinessName(e.target.value)} />
                <div>
                  <label className="block text-[13px] font-semibold mb-[7px]">Rubro o industria</label>
                  <div className="w-full font-sans text-[15px] bg-white border-[1.5px] border-neutral-border rounded px-3.5 py-3 flex items-center justify-between">
                    <span>Gastronomía</span>
                    <span className="w-2 h-2 border-r-2 border-b-2 border-neutral-muted rotate-45 -mt-1" />
                  </div>
                  <div className="flex flex-wrap gap-[7px] mt-2.5">
                    {industries.map((name) => (
                      <span
                        key={name}
                        className={`text-xs font-medium rounded-pill px-[11px] py-[5px] ${
                          name === 'Gastronomía' ? 'text-primary-500 bg-primary-50' : 'text-neutral-muted bg-neutral-border-softer'
                        }`}
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold mb-[7px]">Descripción breve del negocio</label>
                  <textarea
                    defaultValue="Cafetería de especialidad con tueste propio. Ambiente acogedor, café de origen y repostería artesanal."
                    className="w-full font-sans text-[15px] text-neutral-text bg-white border-[1.5px] border-neutral-border rounded px-3.5 py-3 outline-none resize-none h-[90px] leading-relaxed focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
                  />
                </div>
              </Card>
            </>
          )}

          {step === 2 && (
            <>
              <h1 className="font-display font-bold text-3xl md:text-[34px] tracking-tight mb-2 text-center">
                Sube tu identidad de marca
              </h1>
              <p className="text-base text-neutral-text-secondary mb-8 text-center">
                La IA usará tu logo, colores y tono para crear contenido coherente.
              </p>
              <Card className="p-[30px] flex flex-col gap-[26px]">
                <div>
                  <label className="block text-[13px] font-semibold mb-2.5">Logo de tu marca</label>
                  <div className="border-2 border-dashed border-neutral-border rounded-md bg-neutral-bg p-8 text-center cursor-pointer">
                    <div className="w-12 h-12 rounded-md bg-primary-50 flex items-center justify-center mx-auto mb-3.5">
                      <div className="w-0 h-0 border-l-[9px] border-l-transparent border-r-[9px] border-r-transparent border-b-[13px] border-b-primary-500 -mt-1" />
                    </div>
                    <div className="text-[15px] font-semibold mb-1">Arrastra tu logo o haz clic para subir</div>
                    <div className="text-[13px] text-neutral-muted">PNG, JPG o SVG · máx. 5 MB</div>
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold mb-2.5">Colores de marca</label>
                  <div className="flex gap-3">
                    {brandColors.map((bc) => (
                      <div key={bc.label} className="flex-1 border border-neutral-border-soft rounded-md p-3 flex items-center gap-2.5">
                        <span
                          className="w-[30px] h-[30px] rounded-md flex-none border border-black/[.08]"
                          style={{ background: bc.hex }}
                        />
                        <div className="min-w-0">
                          <div className="text-[11px] text-neutral-muted">{bc.label}</div>
                          <div className="font-mono text-xs font-medium">{bc.hex}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-[13px] font-semibold mb-2.5">Tono de voz</label>
                  <div className="flex flex-wrap gap-[9px]">
                    {toneOptions.map((name) => {
                      const on = tone === name
                      return (
                        <span
                          key={name}
                          onClick={() => setTone(name)}
                          className={`text-sm font-semibold rounded-pill px-4 py-2.5 cursor-pointer border-[1.5px] transition-colors ${
                            on ? 'text-white bg-primary-500 border-primary-500' : 'text-neutral-text-secondary bg-white border-neutral-border'
                          }`}
                        >
                          {name}
                        </span>
                      )
                    })}
                  </div>
                </div>
              </Card>
            </>
          )}

          {step === 3 && (
            <>
              <h1 className="font-display font-bold text-3xl md:text-[34px] tracking-tight mb-2 text-center">
                ¿Dónde quieres publicar?
              </h1>
              <p className="text-base text-neutral-text-secondary mb-8 text-center">
                Elige las redes donde quieres crear contenido. Puedes cambiarlo después.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {socialMeta.map((s) => {
                  const on = socials[s.key]
                  return (
                    <div
                      key={s.key}
                      onClick={() => toggleSocial(s.key)}
                      className={`rounded-lg bg-white shadow-card p-[22px] cursor-pointer flex items-center gap-4 ${
                        on ? 'border-2 border-primary-500' : 'border border-neutral-border-soft'
                      }`}
                    >
                      <span className={`w-[46px] h-[46px] rounded-md flex items-center justify-center flex-none ${s.iconBg}`}>
                        <span className={`w-[18px] h-[18px] rounded-md ${s.iconFg}`} />
                      </span>
                      <div className="flex-1">
                        <div className="font-display font-semibold text-[17px]">{s.key}</div>
                        <div className="text-[13px] text-neutral-muted">{s.desc}</div>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-md flex items-center justify-center flex-none text-white text-[13px] font-bold ${
                          on ? 'bg-primary-500' : 'bg-white border-[1.5px] border-neutral-border'
                        }`}
                      >
                        {on ? '✓' : ''}
                      </span>
                    </div>
                  )
                })}
              </div>
            </>
          )}

          {step === 4 && (
            <div className="text-center">
              <div className="w-[88px] h-[88px] rounded-full bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center mx-auto mb-7 shadow-[0_12px_32px_rgba(91,75,232,.3)] animate-crea-pop">
                <span className="text-white text-4xl font-bold leading-none">✓</span>
              </div>
              <h1 className="font-display font-bold text-3xl md:text-[38px] tracking-tight mb-3.5">
                ¡Todo listo, {businessName}!
              </h1>
              <p className="text-lg text-neutral-text-secondary mx-auto mb-3 max-w-[440px] leading-relaxed">
                Tu perfil de marca está configurado. Crealia ya conoce tu negocio, tus colores y tu tono de voz.
              </p>
              <p className="text-[15px] text-neutral-muted mx-auto mb-9 max-w-[420px] leading-relaxed">
                Genera tu primera pieza de contenido en segundos.
              </p>
              <Button variant="primary" className="!text-[17px] !px-10 !py-[17px]" onClick={() => navigate('/dashboard')}>
                Ir a mi panel
              </Button>
            </div>
          )}
        </div>
      </div>

      {/* FOOTER NAV */}
      {step < 4 && (
        <div className="border-t border-neutral-border-soft bg-white">
          <div className="max-w-[560px] mx-auto px-10 py-[18px] flex items-center justify-between">
            {step > 1 ? (
              <button onClick={goBack} className="flex items-center gap-2 font-sans font-semibold text-[15px] text-primary-500">
                <span className="w-[7px] h-[7px] border-l-2 border-b-2 border-primary-500 rotate-45" />
                Atrás
              </button>
            ) : (
              <span />
            )}
            <Button variant="primary" onClick={goNext}>
              Continuar
            </Button>
          </div>
        </div>
      )}
    </div>
  )
}
