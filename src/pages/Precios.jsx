import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import Footer from '../components/Footer'
import FinalCta from '../components/FinalCta'
import { PlanCard } from '../components/Card'

const compare = [
  { label: 'Generaciones mensuales', free: '10', pro: 'Ilimitadas', business: 'Ilimitadas' },
  { label: 'Redes sociales conectadas', free: '1', pro: 'Todas', business: 'Todas' },
  { label: 'Miembros de equipo', free: '1', pro: 'Hasta 3', business: 'Hasta 10' },
  { label: 'Generación de imágenes', free: '✓', pro: '✓', business: '✓' },
  { label: 'Generación de videos', free: '—', pro: '✓', business: '✓' },
  { label: 'Programación automática', free: '—', pro: '✓', business: '✓' },
  { label: 'Plantillas premium', free: '—', pro: '✓', business: '✓' },
  { label: 'Sin marca de agua', free: '—', pro: '✓', business: '✓' },
  { label: 'Acceso a la API', free: '—', pro: '—', business: '✓' },
  { label: 'Marca y estilos propios', free: '—', pro: '—', business: '✓' },
  { label: 'Soporte', free: 'Comunidad', pro: 'Chat prioritario', business: 'Dedicado 24/7' },
]

const faqData = [
  {
    question: '¿Cómo funciona la facturación?',
    answer:
      'Te cobramos de forma automática al inicio de cada periodo, mensual o anual según el plan que elijas. Recibirás cada factura por correo y podrás descargarlas desde tu panel en cualquier momento.',
  },
  {
    question: '¿Puedo cambiar de plan más adelante?',
    answer:
      'Sí. Puedes subir o bajar de plan cuando quieras desde la configuración de tu cuenta. Al mejorar tu plan, el cambio es inmediato y se ajusta el cobro de forma proporcional.',
  },
  {
    question: '¿Qué pasa si me quedo sin generaciones?',
    answer:
      'En el plan Free, al llegar al límite mensual podrás seguir editando tu contenido pero no generar nuevo hasta el siguiente ciclo. En Pro y Business las generaciones son ilimitadas, así que nunca te quedas sin crear.',
  },
  {
    question: '¿Necesito tarjeta de crédito para empezar?',
    answer:
      'No. Puedes crear tu cuenta y usar el plan Free sin introducir ningún dato de pago. Solo te pediremos una tarjeta cuando decidas pasar a un plan de pago.',
  },
  {
    question: '¿Puedo cancelar cuando quiera?',
    answer:
      'Por supuesto. No hay permanencia ni penalizaciones. Si cancelas, mantienes el acceso a tu plan hasta el final del periodo ya pagado y luego pasas automáticamente al plan Free.',
  },
  {
    question: '¿Ofrecen descuentos por pago anual?',
    answer:
      'Sí. Al elegir facturación anual ahorras un 20% frente al pago mensual en los planes Pro y Business. El descuento se aplica automáticamente al activar la opción Anual.',
  },
]

export default function Precios() {
  const navigate = useNavigate()
  const [annual, setAnnual] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const fmt = (m) => (annual ? '$' + Math.round(m * 12 * 0.8) : '$' + m)
  const period = annual ? '/año' : '/mes'

  return (
    <div className="bg-neutral-bg text-neutral-text">
      <Navbar sticky activePage="Precios" />

      {/* HEADER */}
      <section className="max-w-[1200px] mx-auto px-10 pt-[72px] pb-10 text-center">
        <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary-500 font-medium mb-4">
          Precios
        </div>
        <h1 className="font-display font-bold text-4xl md:text-[56px] leading-[1.05] tracking-tight mb-[18px]">
          Planes para cada etapa
          <br />
          de tu marca
        </h1>
        <p className="text-lg leading-relaxed text-neutral-text-secondary mx-auto mb-9 max-w-[520px]">
          Empieza gratis y escala cuando lo necesites. Sin permanencia, cancela cuando quieras.
        </p>

        <div className="inline-flex items-center gap-3.5 bg-white border border-neutral-border-soft rounded-md p-1.5 shadow-card">
          <button
            onClick={() => setAnnual(false)}
            className={`font-sans font-semibold text-sm rounded-sm px-5 py-2.5 transition-colors ${
              !annual ? 'bg-primary-500 text-white' : 'bg-transparent text-neutral-text-secondary'
            }`}
          >
            Mensual
          </button>
          <button
            onClick={() => setAnnual(true)}
            className={`font-sans font-semibold text-sm rounded-sm px-5 py-2.5 transition-colors inline-flex items-center gap-2 ${
              annual ? 'bg-primary-500 text-white' : 'bg-transparent text-neutral-text-secondary'
            }`}
          >
            Anual
            <span className="text-[11px] font-bold text-success bg-success-bg rounded-pill px-2.5 py-[3px]">
              Ahorra 20%
            </span>
          </button>
        </div>
      </section>

      {/* PLAN CARDS */}
      <section className="max-w-[1080px] mx-auto px-10 pt-6 pb-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
          <PlanCard
            popular={false}
            name="Free"
            price="$0"
            period="/mes"
            description="Para probar Crealia y crear tus primeras piezas."
            includesLabel="Incluye"
            features={[
              '10 generaciones al mes',
              '1 red social conectada',
              '1 miembro de equipo',
              'Acceso a plantillas básicas',
              'Marca de agua de Crealia',
              'Soporte por comunidad',
            ]}
            cta={
              <Button variant="secondary" className="w-full justify-center" onClick={() => navigate('/acceso')}>
                Empezar gratis
              </Button>
            }
          />
          <PlanCard
            badge="POPULAR"
            name="Pro"
            price={annual ? fmt(29) : '$29'}
            period={period}
            description="Para marcas que publican a diario en varias redes."
            note={annual ? 'Ahorras $70 al año' : ''}
            includesLabel="Todo lo de Free, y además"
            features={[
              'Generaciones ilimitadas',
              'Todas las redes sociales',
              'Hasta 3 miembros de equipo',
              'Programación automática',
              'Sin marca de agua',
              'Plantillas premium',
              'Soporte prioritario por chat',
            ]}
            cta={
              <Button variant="primary" className="w-full justify-center" onClick={() => navigate('/checkout')}>
                Elegir Pro
              </Button>
            }
          />
          <PlanCard
            popular={false}
            name="Business"
            price={annual ? fmt(99) : '$99'}
            period={period}
            description="Para equipos y agencias en crecimiento."
            note={annual ? 'Ahorras $238 al año' : ''}
            includesLabel="Todo lo de Pro, y además"
            features={[
              'Hasta 10 miembros de equipo',
              'Acceso a la API de Crealia',
              'Marca y estilos personalizados',
              'Roles y permisos por equipo',
              'Gestor de cuenta dedicado',
              'Soporte prioritario 24/7',
              'Facturación centralizada',
            ]}
            cta={<Button variant="secondary" className="w-full justify-center">Hablar con ventas</Button>}
          />
        </div>
      </section>

      {/* COMPARISON TABLE */}
      <section className="max-w-[1080px] mx-auto px-10 pt-16 pb-10">
        <div className="text-center mb-10">
          <h2 className="font-display font-bold text-3xl tracking-tight mb-3">Compara los planes en detalle</h2>
          <p className="text-lg text-neutral-text-secondary">Todo lo que incluye cada plan, lado a lado.</p>
        </div>

        <div className="border border-neutral-border-soft rounded-xl bg-white shadow-card overflow-hidden overflow-x-auto">
          <div className="min-w-[640px]">
            <div className="grid grid-cols-[2fr_1fr_1fr_1fr] bg-neutral-bg border-b border-neutral-border-soft">
              <div className="px-6 py-5 font-display font-semibold text-[15px]">Características</div>
              <div className="px-4 py-5 text-center font-display font-semibold text-[15px]">Free</div>
              <div className="px-4 py-5 text-center font-display font-semibold text-[15px] text-primary-500 bg-primary-50">
                Pro
              </div>
              <div className="px-4 py-5 text-center font-display font-semibold text-[15px]">Business</div>
            </div>
            {compare.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[2fr_1fr_1fr_1fr] border-b border-neutral-border-softer items-stretch"
              >
                <div className="px-6 py-4 text-sm font-medium flex items-center">{row.label}</div>
                <div className="px-4 py-4 text-center text-[13.5px] text-neutral-text-secondary flex items-center justify-center">
                  {row.free}
                </div>
                <div className="px-4 py-4 text-center text-[13.5px] font-semibold bg-primary-50 flex items-center justify-center">
                  {row.pro}
                </div>
                <div className="px-4 py-4 text-center text-[13.5px] text-neutral-text-secondary flex items-center justify-center">
                  {row.business}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-[760px] mx-auto px-10 pt-16 pb-10">
        <div className="text-center mb-10">
          <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary-500 font-medium mb-3.5">
            Preguntas frecuentes
          </div>
          <h2 className="font-display font-bold text-3xl tracking-tight">¿Tienes dudas?</h2>
        </div>
        <div className="flex flex-col gap-3">
          {faqData.map((q, i) => {
            const open = openFaq === i
            return (
              <div key={q.question} className="border border-neutral-border-soft rounded-md bg-white shadow-card overflow-hidden">
                <div
                  onClick={() => setOpenFaq(open ? -1 : i)}
                  className="px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                >
                  <span className="font-display font-semibold text-base">{q.question}</span>
                  <span
                    className={`w-[22px] h-[22px] rounded-full text-base font-medium inline-flex items-center justify-center flex-none leading-none ${
                      open ? 'bg-primary-500 text-white' : 'bg-primary-50 text-primary-500'
                    }`}
                  >
                    {open ? '–' : '+'}
                  </span>
                </div>
                {open && <div className="px-6 pb-[22px] text-[15px] leading-relaxed text-neutral-text-secondary">{q.answer}</div>}
              </div>
            )
          })}
        </div>
      </section>

      <FinalCta />
      <Footer />
    </div>
  )
}
