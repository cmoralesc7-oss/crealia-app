import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Field from '../components/Field'

const steps = [
  { n: '✓', text: 'Solicitas el enlace con tu correo', done: true },
  { n: '✓', text: 'Lo abres desde tu bandeja de entrada', done: true },
  { n: '3', text: 'Eliges una nueva contraseña', done: false },
]

export default function RecuperarContrasena() {
  const navigate = useNavigate()
  const [view, setView] = useState('request')
  const [email, setEmail] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) setView('sent')
  }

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
            Recupera el acceso
            <br />a tu cuenta
          </h1>
          <p className="text-[17px] leading-relaxed text-dark-text-secondary mb-10">
            Restablece tu contraseña en un par de clics y vuelve a generar contenido para todas tus redes.
          </p>

          <div className="bg-dark-surface border border-dark-border rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,.4)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[42px] h-[42px] rounded-md bg-gradient-to-br from-primary-500 to-primary-400 flex items-center justify-center flex-none">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#fff" strokeWidth="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#E6E7EE]">Recuperación segura</div>
                <div className="text-xs text-dark-muted">Enlace cifrado válido por 30 minutos</div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {steps.map((s) => (
                <div
                  key={s.text}
                  className={`flex items-center gap-2.5 rounded-md px-3.5 py-2.5 border ${
                    s.done ? 'bg-dark-base border-dark-elevated' : 'bg-dark-base border-[#2A2E50]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold flex-none inline-flex items-center justify-center ${
                      s.done ? 'bg-success/16 text-success' : 'bg-primary-400/20 text-primary-300'
                    }`}
                  >
                    {s.n}
                  </span>
                  <span className={`text-[13px] ${s.done ? 'text-[#C8CBD6]' : 'text-[#E6E7EE] font-medium'}`}>{s.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-[13px] text-dark-muted">
          <span className="w-4 h-4 rounded-full bg-success/16 text-success text-[10px] inline-flex items-center justify-center font-bold">
            ✓
          </span>
          Tus datos están protegidos con cifrado de extremo a extremo
        </div>
      </div>

      {/* RIGHT · FORM */}
      <div className="flex flex-col items-center justify-center p-8 md:p-12">
        <div className="w-full max-w-[400px]">
          <div className="flex items-center gap-[11px] mb-9">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
              <div className="w-[11px] h-[11px] bg-white rounded-[3px] rotate-45" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Crea<span className="text-accent">lia</span>
            </span>
          </div>

          {view === 'request' ? (
            <>
              <div className="w-[54px] h-[54px] rounded-md bg-primary-500/10 flex items-center justify-center mb-[22px]">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="10" width="16" height="11" rx="2.5" stroke="#5B4BE8" strokeWidth="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" stroke="#5B4BE8" strokeWidth="2" strokeLinecap="round" />
                  <circle cx="12" cy="15.5" r="1.6" fill="#5B4BE8" />
                </svg>
              </div>

              <h2 className="font-display font-bold text-[27px] tracking-tight mb-[7px]">Recupera tu contraseña</h2>
              <p className="text-[15px] text-neutral-text-secondary leading-relaxed mb-7">
                Te enviaremos un enlace para restablecerla.
              </p>

              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <Field
                  label="Correo electrónico"
                  type="email"
                  placeholder="tu@empresa.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className="w-full font-sans font-semibold text-base text-white bg-accent rounded-md py-3.5 shadow-button-primary mt-0.5"
                >
                  Enviar enlace de recuperación
                </button>
              </form>

              <div className="flex justify-center mt-[26px]">
                <span
                  onClick={() => navigate('/acceso?tab=login')}
                  className="inline-flex items-center gap-1.5 text-sm text-primary-500 font-semibold cursor-pointer"
                >
                  ← Volver a iniciar sesión
                </span>
              </div>
            </>
          ) : (
            <div className="text-center">
              <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center mx-auto mb-[26px] shadow-[0_14px_34px_rgba(91,75,232,.32)] animate-crea-pop">
                <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="3" stroke="#fff" strokeWidth="2" />
                  <path d="M4 7.5l8 5.5 8-5.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>

              <h2 className="font-display font-bold text-[27px] tracking-tight mb-2">Revisa tu correo</h2>
              <p className="text-[15px] text-neutral-text-secondary leading-relaxed mx-auto mb-[26px] max-w-[330px]">
                Enviamos un enlace a <span className="text-neutral-text font-semibold">{email}</span>. Si no lo ves, revisa
                tu carpeta de spam.
              </p>

              <div className="flex items-center justify-center gap-2 bg-primary-50 border border-primary-100 rounded-md px-4 py-2.5 mb-6">
                <span className="w-[18px] h-[18px] rounded-full bg-primary-500/14 text-primary-500 text-[11px] inline-flex items-center justify-center flex-none">
                  ⏱
                </span>
                <span className="text-[13px] text-neutral-text-secondary">
                  El enlace caduca en <span className="font-semibold text-neutral-text">30 minutos</span>
                </span>
              </div>

              <p className="text-sm text-neutral-text-secondary mb-6">
                ¿No te llegó?{' '}
                <span onClick={() => setView('request')} className="text-primary-500 font-semibold cursor-pointer">
                  Reenviar correo
                </span>
              </p>

              <button
                onClick={() => navigate('/acceso?tab=login')}
                className="w-full font-sans font-semibold text-[15px] text-neutral-text bg-white border-[1.5px] border-neutral-border rounded-md py-3.5"
              >
                ← Volver a iniciar sesión
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
