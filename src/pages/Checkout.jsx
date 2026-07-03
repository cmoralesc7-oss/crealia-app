import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Button from '../components/Button'
import Field from '../components/Field'
import { Card } from '../components/Card'

const benefits = ['Generaciones ilimitadas', 'Todas las redes sociales', 'Programación automática', 'Sin marca de agua']

const MONTHLY_PRICE = 29

export default function Checkout() {
  const navigate = useNavigate()
  const [annual, setAnnual] = useState(false)
  const [method, setMethod] = useState('card')

  const annualTotal = Math.round(MONTHLY_PRICE * 12 * 0.8)
  const annualSubtotal = MONTHLY_PRICE * 12
  const discount = annualSubtotal - annualTotal
  const isCard = method === 'card'

  const planPrice = annual ? '$' + annualTotal : '$' + MONTHLY_PRICE
  const planPeriod = annual ? '/año' : '/mes'
  const subtotal = annual ? '$' + annualSubtotal + '.00' : '$' + MONTHLY_PRICE + '.00'
  const total = annual ? '$' + annualTotal + '.00' : '$' + MONTHLY_PRICE + '.00'
  const totalPeriod = annual ? ' /año' : ' /mes'
  const renewalNote = annual
    ? 'Se renueva automáticamente cada año. Puedes cancelar en cualquier momento desde tu cuenta.'
    : 'Se renueva automáticamente cada mes. Puedes cancelar en cualquier momento desde tu cuenta.'

  return (
    <div className="bg-neutral-bg min-h-screen text-neutral-text">
      {/* TOP BAR */}
      <div className="border-b border-neutral-border-soft bg-white">
        <div className="max-w-[1080px] mx-auto px-10 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-[11px]">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
              <div className="w-[11px] h-[11px] bg-white rounded-[3px] rotate-45" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Crea<span className="text-accent">lia</span>
            </span>
          </Link>
          <div className="flex items-center gap-2 text-[13px] text-neutral-text-secondary">
            <span className="w-[15px] h-[15px] rounded-full bg-success-bg text-success text-[9px] inline-flex items-center justify-center font-bold">
              🔒
            </span>
            Pago seguro
          </div>
        </div>
      </div>

      <div className="max-w-[1080px] mx-auto px-10 pt-11 pb-[72px] grid grid-cols-1 lg:grid-cols-[1.5fr_1fr] gap-10 items-start">
        {/* LEFT · PAYMENT FORM */}
        <div>
          <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-primary-500 font-medium mb-3.5">
            Paso 2 de 2 · Completa tu pago
          </div>
          <div className="flex items-center gap-3 mb-9">
            <div className="flex items-center gap-2">
              <span className="w-[26px] h-[26px] rounded-full bg-success text-white text-xs font-bold inline-flex items-center justify-center">
                ✓
              </span>
              <span className="text-sm font-semibold">Plan</span>
            </div>
            <div className="flex-1 h-0.5 bg-primary-500 max-w-[60px]" />
            <div className="flex items-center gap-2">
              <span className="w-[26px] h-[26px] rounded-full bg-primary-500 text-white text-[13px] font-bold inline-flex items-center justify-center">
                2
              </span>
              <span className="text-sm font-semibold">Pago</span>
            </div>
          </div>

          {/* billing info */}
          <Card className="p-7 mb-5">
            <h3 className="font-display font-semibold text-lg mb-[22px]">Información de facturación</h3>
            <div className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field label="Nombre completo" placeholder="Marina Ruiz" />
                <Field label="Correo electrónico" type="email" placeholder="tu@empresa.com" />
              </div>
              <Field label="Nombre del negocio o emprendimiento" placeholder="Caféteca" />
              <div>
                <label className="block text-[13px] font-semibold mb-[7px]">País</label>
                <div className="w-full font-sans text-[15px] bg-white border-[1.5px] border-neutral-border rounded px-3.5 py-3 flex items-center justify-between">
                  <span className="flex-1">España</span>
                  <span className="w-2 h-2 border-r-2 border-b-2 border-neutral-muted rotate-45 -mt-1" />
                </div>
              </div>
            </div>
          </Card>

          {/* payment method */}
          <Card className="p-7 mb-6">
            <h3 className="font-display font-semibold text-lg mb-[18px]">Método de pago</h3>
            <div className="grid grid-cols-2 gap-3 mb-[22px]">
              <button
                onClick={() => setMethod('card')}
                className={`flex items-center justify-center gap-2.5 font-sans font-semibold text-[15px] rounded-md py-3.5 transition-colors ${
                  isCard ? 'bg-primary-50 border-2 border-primary-500 text-primary-500' : 'bg-white border-[1.5px] border-neutral-border text-neutral-text-secondary'
                }`}
              >
                <span className="w-[22px] h-[15px] rounded-[3px] bg-gradient-to-br from-primary-500 to-primary-400 inline-block" />
                Tarjeta
              </button>
              <button
                onClick={() => setMethod('paypal')}
                className={`flex items-center justify-center gap-2 font-sans font-semibold text-[15px] rounded-md py-3.5 transition-colors ${
                  !isCard ? 'bg-primary-50 border-2 border-primary-500' : 'bg-white border-[1.5px] border-neutral-border'
                }`}
              >
                <span className="font-display font-bold italic text-[#003087]">
                  Pay<span className="text-[#009cde]">Pal</span>
                </span>
              </button>
            </div>

            {isCard ? (
              <div className="flex flex-col gap-4">
                <div>
                  <label className="block text-[13px] font-semibold mb-[7px]">Número de tarjeta</label>
                  <div className="relative">
                    <input
                      defaultValue="4242 4242 4242 4242"
                      className="w-full font-sans text-[15px] text-neutral-text bg-white border-[1.5px] border-primary-500 rounded px-3.5 py-3 pr-[90px] outline-none shadow-focus-primary"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1.5">
                      <span className="w-[30px] h-5 rounded [font-style:italic] bg-[#1A1F71] text-white font-display font-bold text-[9px] inline-flex items-center justify-center">
                        VISA
                      </span>
                      <span className="w-[30px] h-5 rounded bg-white border border-neutral-border-soft inline-flex items-center justify-center relative">
                        <span className="w-[11px] h-[11px] rounded-full bg-[#EB001B] absolute left-[5px]" />
                        <span className="w-[11px] h-[11px] rounded-full bg-[#F79E1B] opacity-85 absolute right-[5px]" />
                      </span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3.5">
                  <Field label="Fecha de expiración" placeholder="MM / AA" />
                  <Field label="CVC" placeholder="123" />
                </div>
                <Field label="Nombre en la tarjeta" placeholder="Marina Ruiz" />
              </div>
            ) : (
              <div className="bg-neutral-bg border border-neutral-border-soft rounded-md p-6 text-center text-sm text-neutral-text-secondary leading-relaxed">
                Serás redirigido a PayPal para completar tu pago de forma segura tras confirmar.
              </div>
            )}
          </Card>

          {/* terms */}
          <label className="flex items-start gap-2.5 cursor-pointer mb-[22px]">
            <span className="w-5 h-5 rounded-[6px] bg-primary-500 inline-flex items-center justify-center flex-none mt-px text-white text-xs font-bold">
              ✓
            </span>
            <span className="text-[13px] text-neutral-text-secondary leading-relaxed">
              Acepto los <span className="text-primary-500 font-semibold underline">Términos del servicio</span> y la{' '}
              <span className="text-primary-500 font-semibold underline">Política de privacidad</span>.
            </span>
          </label>

          <Button
            variant="primary"
            className="w-full justify-center !text-[17px] !py-[17px]"
            onClick={() => navigate('/onboarding')}
          >
            Confirmar pago y empezar — {total}
          </Button>
          <div className="flex items-center justify-center gap-2 mt-4 text-[13px] text-neutral-muted">
            <span>🔒</span>Pago seguro y cifrado. Cancela cuando quieras.
          </div>
        </div>

        {/* RIGHT · ORDER SUMMARY */}
        <div className="lg:sticky lg:top-6">
          <Card className="p-6 shadow-[0_4px_20px_rgba(20,20,40,.06)]">
            <h3 className="font-display font-semibold text-lg mb-5">Resumen de tu plan</h3>

            <div className="relative border-2 border-primary-500 rounded-lg p-[22px] mb-5">
              <span className="absolute -top-3 left-[22px] text-[11px] font-bold text-white bg-accent rounded-pill px-3 py-[5px] tracking-wide">
                POPULAR
              </span>
              <div className="flex items-baseline justify-between mb-1">
                <span className="font-display font-semibold text-lg">Plan Pro</span>
                <span className="font-display font-bold text-2xl tracking-tight">
                  {planPrice}
                  <span className="text-[13px] text-neutral-muted font-normal">{planPeriod}</span>
                </span>
              </div>
              <p className="text-[13px] text-neutral-text-secondary mb-4">Para marcas que publican a diario.</p>
              <div className="flex flex-col gap-2.5">
                {benefits.map((b) => (
                  <div key={b} className="flex items-center gap-2.5 text-[13.5px]">
                    <span className="w-[18px] h-[18px] rounded-full bg-success-bg text-success text-[11px] inline-flex items-center justify-center font-bold flex-none">
                      ✓
                    </span>
                    {b}
                  </div>
                ))}
              </div>
            </div>

            {/* billing cycle toggle */}
            <div className="flex items-center gap-2 bg-neutral-border-softer rounded px-1 py-1 mb-5">
              <button
                onClick={() => setAnnual(false)}
                className={`flex-1 font-sans font-semibold text-[13px] rounded-sm py-2.5 transition-shadow ${
                  !annual ? 'bg-white text-neutral-text shadow-[0_1px_3px_rgba(20,20,40,.1)]' : 'bg-transparent text-neutral-text-secondary'
                }`}
              >
                Mensual
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={`flex-1 font-sans font-semibold text-[13px] rounded-sm py-2.5 inline-flex items-center justify-center gap-1.5 transition-shadow ${
                  annual ? 'bg-white text-neutral-text shadow-[0_1px_3px_rgba(20,20,40,.1)]' : 'bg-transparent text-neutral-text-secondary'
                }`}
              >
                Anual
                <span className="text-[10px] font-bold text-success bg-success-bg rounded-pill px-[7px] py-0.5">-20%</span>
              </button>
            </div>

            {/* breakdown */}
            <div className="flex flex-col gap-3 pb-4 border-b border-neutral-border-soft">
              <div className="flex items-center justify-between text-sm text-neutral-text-secondary">
                <span>Subtotal</span>
                <span className="text-neutral-text">{subtotal}</span>
              </div>
              {annual && (
                <div className="flex items-center justify-between text-sm text-success">
                  <span>Descuento anual (20%)</span>
                  <span>-${discount}.00</span>
                </div>
              )}
              <div className="flex items-center justify-between text-sm text-neutral-text-secondary">
                <span>Impuestos</span>
                <span className="text-neutral-text">$0.00</span>
              </div>
            </div>

            <div className="flex items-baseline justify-between pt-4 mb-[18px]">
              <span className="font-display font-semibold text-base">Total</span>
              <span className="font-display font-bold text-2xl tracking-tight">
                {total}
                <span className="text-[13px] text-neutral-muted font-normal">{totalPeriod}</span>
              </span>
            </div>

            <div className="bg-neutral-bg rounded-md p-3.5 text-[12.5px] text-neutral-muted leading-relaxed">
              {renewalNote}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
