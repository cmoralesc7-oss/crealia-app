import { useState } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Field from '../components/Field'

export default function Acceso() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [tab, setTab] = useState(searchParams.get('tab') === 'login' ? 'login' : 'signup')
  const isSignup = tab === 'signup'

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen bg-neutral-bg text-neutral-text">
      {/* LEFT · BRAND */}
      <div className="hidden lg:flex bg-dark-base text-white p-14 flex-col relative overflow-hidden">
        <div className="absolute -top-20 -right-16 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(91,75,232,.4),transparent_70%)] blur-2xl" />
        <div className="absolute -bottom-24 -left-10 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(255,107,92,.3),transparent_70%)] blur-2xl" />

        <div className="flex items-center gap-[11px] relative">
          <div className="w-[34px] h-[34px] rounded-md bg-gradient-to-br from-primary-400 to-accent flex items-center justify-center">
            <div className="w-3 h-3 bg-dark-base rounded-[3px] rotate-45" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Crea<span className="text-accent">lia</span>
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center relative max-w-[440px]">
          <h1 className="font-display font-bold text-4xl leading-[1.1] tracking-tight mb-[18px]">
            Tu próxima publicación,
            <br />
            lista en segundos
          </h1>
          <p className="text-[17px] leading-relaxed text-dark-text-secondary mb-10">
            Describe tu idea y deja que el agente de Crealia genere imágenes y videos para todas tus redes sociales.
          </p>

          <div className="bg-dark-surface border border-dark-border rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,.4)]">
            <div className="bg-dark-base border border-dark-elevated rounded-md px-[15px] py-[13px] mb-[13px]">
              <div className="font-mono text-[10px] text-dark-muted uppercase tracking-widest mb-1.5">Tu idea</div>
              <div className="text-[13.5px] text-[#E6E7EE] leading-relaxed">
                "Post para Instagram de nuestro nuevo cold brew ☀️"
              </div>
            </div>
            <div className="grid grid-cols-2 gap-[11px]">
              <div className="rounded-md overflow-hidden bg-dark-stage border border-dark-elevated">
                <div className="aspect-square bg-[repeating-linear-gradient(45deg,#1E1B3A,#1E1B3A_10px,#272257_10px,#272257_20px)] flex items-center justify-center font-mono text-[9px] text-[#8C84C8]">
                  imagen generada
                </div>
                <div className="px-2.5 py-2 flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-social-instagram-fg bg-[rgba(193,53,132,.16)] rounded-pill px-2 py-[3px]">
                    Instagram
                  </span>
                  <span className="text-[9px] font-semibold text-success">● Listo</span>
                </div>
              </div>
              <div className="rounded-md overflow-hidden bg-dark-stage border border-dark-elevated">
                <div className="aspect-square bg-[repeating-linear-gradient(45deg,#1A1F2B,#1A1F2B_10px,#222838_10px,#222838_20px)] flex items-center justify-center font-mono text-[9px] text-[#5B6480]">
                  imagen generada
                </div>
                <div className="px-2.5 py-2 flex items-center justify-between">
                  <span className="text-[9px] font-semibold text-dark-text-secondary bg-[rgba(168,173,189,.14)] rounded-pill px-2 py-[3px]">
                    TikTok
                  </span>
                  <span className="text-[9px] font-semibold text-warning-text inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full border-2 border-warning-text/40 border-t-warning animate-crea-spin inline-block" />
                    Generando
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-[13px] text-dark-muted">
          <span className="w-4 h-4 rounded-full bg-success/16 text-success text-[10px] inline-flex items-center justify-center font-bold">
            ✓
          </span>
          Más de 12.000 marcas crean su contenido con Crealia
        </div>
      </div>

      {/* RIGHT · FORM */}
      <div className="flex flex-col items-center justify-center p-8 md:p-12">
        <div className="w-full max-w-[400px]">
          <div className="flex items-center gap-[11px] mb-8 lg:hidden">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
              <div className="w-[11px] h-[11px] bg-white rounded-[3px] rotate-45" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Crea<span className="text-accent">lia</span>
            </span>
          </div>

          {/* tabs */}
          <div className="grid grid-cols-2 gap-1.5 bg-neutral-border-softer rounded-md p-1.5 mb-7">
            <button
              onClick={() => setTab('signup')}
              className={`font-sans font-semibold text-sm rounded-sm py-2.5 transition-shadow ${
                isSignup ? 'bg-white text-neutral-text shadow-[0_1px_3px_rgba(20,20,40,.1)]' : 'bg-transparent text-neutral-text-secondary'
              }`}
            >
              Crear cuenta
            </button>
            <button
              onClick={() => setTab('login')}
              className={`font-sans font-semibold text-sm rounded-sm py-2.5 transition-shadow ${
                !isSignup ? 'bg-white text-neutral-text shadow-[0_1px_3px_rgba(20,20,40,.1)]' : 'bg-transparent text-neutral-text-secondary'
              }`}
            >
              Iniciar sesión
            </button>
          </div>

          <h2 className="font-display font-bold text-2xl tracking-tight mb-1.5">
            {isSignup ? 'Crea tu cuenta gratis' : 'Bienvenido de nuevo'}
          </h2>
          <p className="text-[15px] text-neutral-text-secondary mb-6">
            {isSignup
              ? 'Empieza a generar contenido en minutos. Sin tarjeta de crédito.'
              : 'Inicia sesión para seguir creando contenido con Crealia.'}
          </p>

          {/* social buttons */}
          <div className="flex flex-col gap-[11px] mb-[22px]">
            <button className="flex items-center justify-center gap-[11px] font-sans font-semibold text-[15px] text-neutral-text bg-white border-[1.5px] border-neutral-border rounded px-3 py-3">
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62z" />
                <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.8.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18z" />
                <path fill="#FBBC05" d="M3.97 10.72a5.4 5.4 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33z" />
                <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58A9 9 0 0 0 .96 4.95L3.97 7.28C4.68 5.16 6.66 3.58 9 3.58z" />
              </svg>
              Continuar con Google
            </button>
            <button className="flex items-center justify-center gap-[11px] font-sans font-semibold text-[15px] text-neutral-text bg-white border-[1.5px] border-neutral-border rounded px-3 py-3">
              <svg width="17" height="17" viewBox="0 0 17 17">
                <path fill="#F25022" d="M0 0h8v8H0z" />
                <path fill="#7FBA00" d="M9 0h8v8H9z" />
                <path fill="#00A4EF" d="M0 9h8v8H0z" />
                <path fill="#FFB900" d="M9 9h8v8H9z" />
              </svg>
              Continuar con Microsoft
            </button>
          </div>

          <div className="flex items-center gap-3.5 mb-[22px]">
            <div className="flex-1 h-px bg-neutral-border-soft" />
            <span className="text-xs text-neutral-muted">o continúa con tu correo</span>
            <div className="flex-1 h-px bg-neutral-border-soft" />
          </div>

          {isSignup ? (
            <>
              <div className="flex flex-col gap-4">
                <Field label="Nombre completo" placeholder="Marina Ruiz" />
                <Field label="Correo electrónico" type="email" placeholder="tu@empresa.com" />
                <div>
                  <label className="block text-[13px] font-semibold mb-[7px]">Contraseña</label>
                  <input
                    type="password"
                    placeholder="Crea una contraseña"
                    className="w-full font-sans text-[15px] text-neutral-text bg-white border-[1.5px] border-primary-500 rounded px-3.5 py-3 outline-none shadow-focus-primary"
                  />
                  <div className="flex items-center gap-2 mt-2.5">
                    <div className="flex-1 flex gap-1.5">
                      <div className="flex-1 h-[5px] rounded-sm bg-success" />
                      <div className="flex-1 h-[5px] rounded-sm bg-success" />
                      <div className="flex-1 h-[5px] rounded-sm bg-success" />
                      <div className="flex-1 h-[5px] rounded-sm bg-neutral-border" />
                    </div>
                    <span className="text-xs font-semibold text-success">Fuerte</span>
                  </div>
                </div>
                <Field label="Nombre del negocio o emprendimiento" placeholder="Caféteca" />
                <label className="flex items-start gap-2.5 cursor-pointer">
                  <span className="w-5 h-5 rounded-[6px] bg-primary-500 inline-flex items-center justify-center flex-none mt-px text-white text-xs font-bold">
                    ✓
                  </span>
                  <span className="text-[13px] text-neutral-text-secondary leading-relaxed">
                    Acepto los <span className="text-primary-500 font-semibold underline">Términos del servicio</span> y
                    la <span className="text-primary-500 font-semibold underline">Política de privacidad</span>.
                  </span>
                </label>
                <Button
                  variant="primary"
                  className="w-full justify-center !text-base !py-3.5 mt-0.5"
                  onClick={() => navigate('/onboarding')}
                >
                  Crear cuenta gratis
                </Button>
              </div>
              <p className="text-center text-sm text-neutral-text-secondary mt-[22px]">
                ¿Ya tienes cuenta?{' '}
                <span onClick={() => setTab('login')} className="text-primary-500 font-semibold cursor-pointer">
                  Inicia sesión
                </span>
              </p>
            </>
          ) : (
            <>
              <div className="flex flex-col gap-4">
                <Field label="Correo electrónico" type="email" placeholder="tu@empresa.com" />
                <div>
                  <div className="flex items-center justify-between mb-[7px]">
                    <label className="text-[13px] font-semibold">Contraseña</label>
                    <span
                      onClick={() => navigate('/recuperar-contrasena')}
                      className="text-[13px] text-primary-500 font-semibold cursor-pointer"
                    >
                      ¿Olvidaste tu contraseña?
                    </span>
                  </div>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full font-sans text-[15px] text-neutral-text bg-white border-[1.5px] border-neutral-border rounded px-3.5 py-3 outline-none focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
                  />
                </div>
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <span className="w-5 h-5 rounded-[6px] bg-white border-[1.5px] border-neutral-border inline-flex items-center justify-center flex-none" />
                  <span className="text-sm text-neutral-text-secondary">Recordarme en este equipo</span>
                </label>
                <Button
                  variant="primary"
                  className="w-full justify-center !text-base !py-3.5 mt-0.5"
                  onClick={() => navigate('/dashboard')}
                >
                  Iniciar sesión
                </Button>
              </div>
              <p className="text-center text-sm text-neutral-text-secondary mt-[22px]">
                ¿No tienes cuenta?{' '}
                <span onClick={() => setTab('signup')} className="text-primary-500 font-semibold cursor-pointer">
                  Regístrate gratis
                </span>
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
