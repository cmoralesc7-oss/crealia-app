import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const steps = [
  { n: '✓', text: 'Creaste tu cuenta con tu correo', state: 'done' },
  { n: '2', text: 'Ingresa el código de verificación', state: 'active' },
  { n: '3', text: 'Empieza a generar contenido', state: 'idle' },
]

export default function VerificarCorreo() {
  const navigate = useNavigate()
  const { email } = useApp()
  const [digits, setDigits] = useState(['', '', '', '', '', ''])
  const [focus, setFocus] = useState(0)
  const [seconds, setSeconds] = useState(45)
  const inputRefs = useRef([])

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : s))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const setDigit = (i, val) => {
    setDigits((ds) => {
      const next = ds.slice()
      next[i] = val
      return next
    })
  }

  const onInput = (i, e) => {
    const v = e.target.value.replace(/[^0-9]/g, '').slice(-1)
    setDigit(i, v)
    if (v && i < 5) {
      inputRefs.current[i + 1]?.focus()
      setFocus(i + 1)
    }
  }

  const onKeyDown = (i, e) => {
    if (e.key === 'Backspace' && !digits[i] && i > 0) {
      inputRefs.current[i - 1]?.focus()
      setFocus(i - 1)
    } else if (e.key === 'ArrowLeft' && i > 0) {
      inputRefs.current[i - 1]?.focus()
      setFocus(i - 1)
    } else if (e.key === 'ArrowRight' && i < 5) {
      inputRefs.current[i + 1]?.focus()
      setFocus(i + 1)
    }
  }

  const ready = seconds === 0
  const mm = String(Math.floor(seconds / 60)).padStart(2, '0')
  const ss = String(seconds % 60).padStart(2, '0')
  const resendLabel = ready ? 'Reenviar código' : `Reenviar en ${mm}:${ss}`

  const onResend = () => {
    if (ready) setSeconds(45)
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen bg-neutral-bg text-neutral-text">
      {/* LEFT · BRAND */}
      <div className="hidden lg:flex bg-dark-base text-white p-14 flex-col relative overflow-hidden">
        <div className="absolute -top-20 -right-16 w-[300px] h-[300px] rounded-full bg-[radial-gradient(circle,rgba(91,75,232,.4),transparent_70%)] blur-2xl" />
        <div className="absolute -bottom-24 -left-10 w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(22,163,74,.28),transparent_70%)] blur-2xl" />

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
            Solo un paso
            <br />
            para empezar
          </h1>
          <p className="text-[17px] leading-relaxed text-dark-text-secondary mb-10">
            Confirma tu correo para activar tu cuenta y desbloquear el agente de Crealia para todas tus redes.
          </p>

          <div className="bg-dark-surface border border-dark-border rounded-xl p-4 shadow-[0_24px_60px_rgba(0,0,0,.4)]">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-[42px] h-[42px] rounded-md bg-gradient-to-br from-success to-[#3DBC6E] flex items-center justify-center flex-none">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="5" width="18" height="14" rx="3" stroke="#fff" strokeWidth="2" />
                  <path d="M4 7.5l8 5.5 8-5.5" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <div>
                <div className="text-sm font-semibold text-[#E6E7EE]">Activación de tu cuenta</div>
                <div className="text-xs text-dark-muted">Código válido por 10 minutos</div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {steps.map((s) => (
                <div
                  key={s.text}
                  className={`flex items-center gap-2.5 rounded-md px-3.5 py-2.5 border ${
                    s.state === 'active' ? 'bg-dark-base border-[#2A2E50]' : 'bg-dark-base border-dark-elevated'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full text-[11px] font-bold flex-none inline-flex items-center justify-center ${
                      s.state === 'done'
                        ? 'bg-success/16 text-success'
                        : s.state === 'active'
                          ? 'bg-primary-400/20 text-primary-300'
                          : 'bg-dark-elevated text-dark-muted'
                    }`}
                  >
                    {s.n}
                  </span>
                  <span
                    className={`text-[13px] ${
                      s.state === 'idle' ? 'text-dark-muted-soft' : s.state === 'active' ? 'text-[#E6E7EE] font-medium' : 'text-[#C8CBD6]'
                    }`}
                  >
                    {s.text}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="relative flex items-center gap-2 text-[13px] text-dark-muted">
          <span className="w-4 h-4 rounded-full bg-success/16 text-success text-[10px] inline-flex items-center justify-center font-bold">
            ✓
          </span>
          Verificamos tu correo para mantener tu cuenta segura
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

          <div className="w-[54px] h-[54px] rounded-md bg-success/10 flex items-center justify-center mb-[22px]">
            <svg width="27" height="27" viewBox="0 0 24 24" fill="none">
              <path d="M4 6h16a1 1 0 0 1 1 1v7" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              <path d="M3 7v10a1 1 0 0 0 1 1h9" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
              <path d="M3.5 7l8.5 6 5-3.5" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="18" cy="18" r="4.5" fill="#16A34A" />
              <path d="M16.2 18l1.3 1.3 2.3-2.5" stroke="#fff" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>

          <h2 className="font-display font-bold text-[27px] tracking-tight mb-2">Confirma tu correo electrónico</h2>
          <p className="text-[15px] text-neutral-text-secondary leading-relaxed mb-7">
            Enviamos un código de verificación a <span className="text-neutral-text font-semibold">{email}</span>. Ingrésalo
            abajo para activar tu cuenta.
          </p>

          <label className="block text-[13px] font-semibold mb-2.5">Código de verificación</label>
          <div className="grid grid-cols-6 gap-2.5 mb-[18px]">
            {digits.map((value, i) => {
              const active = focus === i
              const filled = !!value
              return (
                <input
                  key={i}
                  ref={(el) => (inputRefs.current[i] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={value}
                  onChange={(e) => onInput(i, e)}
                  onKeyDown={(e) => onKeyDown(i, e)}
                  onFocus={() => setFocus(i)}
                  className={`w-full h-[60px] text-center font-display font-semibold text-2xl text-neutral-text bg-white rounded-md outline-none border-[1.5px] transition-shadow ${
                    active ? 'border-primary-500 shadow-focus-primary' : filled ? 'border-primary-200' : 'border-neutral-border'
                  }`}
                />
              )
            })}
          </div>

          <p className="text-sm text-neutral-text-secondary mb-[26px]">
            ¿No recibiste el código?{' '}
            <span
              onClick={onResend}
              className={`font-semibold ${ready ? 'text-primary-500 cursor-pointer' : 'text-neutral-muted cursor-default'}`}
            >
              {resendLabel}
            </span>
          </p>

          <button
            onClick={() => navigate('/onboarding')}
            className="w-full font-sans font-semibold text-base text-white bg-accent rounded-md py-3.5 shadow-button-primary"
          >
            Verificar y continuar
          </button>

          <div className="flex justify-center mt-6">
            <span onClick={() => navigate('/acceso')} className="text-sm text-primary-500 font-semibold cursor-pointer">
              Usar otro correo
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
