import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import Button from '../components/Button'
import NotificationsDropdown from '../components/NotificationsDropdown'

const popular = ['Cambiar contraseña', 'Conectar Instagram', 'Cancelar suscripción']

const categories = [
  { title: 'Primeros pasos', desc: 'Configura tu cuenta y crea tu primera pieza de contenido.', count: '8 artículos', iconBg: 'bg-primary-400/16', glyph: 'bg-primary-400' },
  { title: 'Generación de contenido', desc: 'Aprende a escribir buenos prompts y generar imágenes y videos.', count: '14 artículos', iconBg: 'bg-accent/16', glyph: 'bg-accent' },
  { title: 'Suscripción y pagos', desc: 'Planes, facturas, métodos de pago y cómo gestionar tu cobro.', count: '9 artículos', iconBg: 'bg-success/16', glyph: 'bg-success' },
  { title: 'Conectar redes sociales', desc: 'Vincula Instagram, TikTok, Facebook y LinkedIn a tu cuenta.', count: '6 artículos', iconBg: 'bg-social-facebook-fg/16', glyph: 'bg-social-facebook-fg' },
  { title: 'Equipo y permisos', desc: 'Invita miembros, asigna roles y organiza tu espacio de trabajo.', count: '5 artículos', iconBg: 'bg-primary-400/16', glyph: 'bg-primary-400' },
  { title: 'Solución de problemas', desc: 'Resuelve errores comunes de generación, publicación y acceso.', count: '11 artículos', iconBg: 'bg-warning/16', glyph: 'bg-warning' },
]

const faqData = [
  {
    question: '¿Cómo cambio mi contraseña?',
    answer:
      'Entra en Configuración → Seguridad y pulsa "Cambiar contraseña". Te pediremos tu contraseña actual y la nueva. Si la olvidaste, usa el enlace "¿Olvidaste tu contraseña?" en la pantalla de inicio de sesión y te enviaremos un correo para restablecerla.',
  },
  {
    question: '¿Por qué mi contenido tarda en generarse?',
    answer:
      'La mayoría de imágenes se generan en menos de un minuto, pero los videos y las piezas en alta resolución pueden tardar unos minutos más. En horas de mucha demanda el tiempo puede aumentar ligeramente. Si una generación supera los 10 minutos o se queda bloqueada, refresca la página o vuelve a lanzarla desde la Biblioteca.',
  },
  {
    question: '¿Cómo conecto una nueva red social?',
    answer:
      'Ve a Configuración → Redes sociales y pulsa "Conectar". Elige la plataforma (Instagram, TikTok, Facebook o LinkedIn), inicia sesión en la ventana emergente y autoriza a Crealia. Una vez conectada, podrás publicar y programar contenido directamente desde el editor.',
  },
  {
    question: '¿Cómo invito a un miembro a mi equipo?',
    answer:
      'Desde Equipo y permisos, pulsa "Invitar miembro", escribe su correo y asígnale un rol (Administrador, Editor o Visualizador). Recibirá una invitación por correo para unirse a tu espacio de trabajo. El número de miembros disponibles depende de tu plan.',
  },
  {
    question: '¿Puedo cambiar o cancelar mi suscripción?',
    answer:
      'Sí. En Facturación puedes subir o bajar de plan en cualquier momento; los cambios se aplican de inmediato con ajuste proporcional. Si cancelas, mantienes el acceso hasta el final del periodo ya pagado y luego pasas automáticamente al plan Free. No hay permanencia ni penalizaciones.',
  },
  {
    question: '¿Cómo descargo o publico el contenido generado?',
    answer:
      'Abre la pieza desde tu Biblioteca y usa "Descargar" para guardarla en tu dispositivo, o "Publicar" / "Programar" para enviarla directamente a tus redes conectadas. También puedes editarla antes de publicar desde el editor de Crealia.',
  },
]

export default function Ayuda() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="flex min-h-screen bg-dark-stage text-white">
      <Sidebar />

      <div className="flex-1 flex flex-col min-w-0">
        {/* TOP BAR */}
        <header className="flex items-center justify-between gap-6 px-10 py-4 border-b border-neutral-border-soft bg-white/85 backdrop-blur-md sticky top-0 z-10">
          <div className="font-display font-semibold text-lg tracking-tight">Centro de ayuda</div>
          <div className="flex items-center gap-3">
            <NotificationsDropdown />
            <button className="w-[42px] h-[42px] rounded-md border-[1.5px] border-primary-500 bg-primary-50 flex items-center justify-center font-display font-bold text-lg text-primary-500">
              ?
            </button>
            <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-primary-500 to-accent flex-none cursor-pointer" />
          </div>
        </header>

        <div className="overflow-auto">
          {/* HERO */}
          <section className="bg-gradient-to-b from-[#171426] to-dark-stage pt-16 pb-14 px-10 text-center">
            <div className="max-w-[680px] mx-auto">
              <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary-400 font-medium mb-4">
                Centro de soporte
              </div>
              <h1 className="font-display font-bold text-4xl md:text-5xl leading-tight tracking-tight mb-3.5 text-white">
                ¿Cómo podemos ayudarte?
              </h1>
              <p className="text-lg leading-relaxed text-dark-text-secondary mx-auto mb-8 max-w-[480px]">
                Encuentra guías, respuestas y trucos para sacarle el máximo partido a Crealia.
              </p>

              <div className="flex items-center gap-3.5 max-w-[600px] mx-auto bg-dark-surface border-[1.5px] border-dark-border rounded-lg pl-5 pr-1.5 py-1.5 shadow-[0_8px_28px_rgba(0,0,0,.35)]">
                <span className="relative w-5 h-5 flex-none">
                  <span className="absolute w-3.5 h-3.5 border-2 border-dark-muted-soft rounded-full" />
                  <span className="absolute left-3 top-[13px] w-[7px] h-0.5 bg-dark-muted-soft rotate-45" />
                </span>
                <input
                  defaultValue=""
                  placeholder="Busca en la ayuda..."
                  className="flex-1 min-w-0 font-sans text-base text-white placeholder:text-dark-muted bg-transparent border-none outline-none py-3"
                />
                <Button variant="primary" className="!text-sm !px-6 !py-3">
                  Buscar
                </Button>
              </div>
              <div className="flex items-center justify-center flex-wrap gap-2.5 mt-5">
                <span className="text-[13px] text-dark-muted">Populares:</span>
                {popular.map((p) => (
                  <span
                    key={p}
                    className="text-[13px] font-semibold text-primary-300 bg-primary-400/14 border border-primary-400/35 rounded-pill px-3.5 py-1.5 cursor-pointer"
                  >
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* CATEGORIES */}
          <section className="max-w-[1080px] mx-auto px-10 pt-14 pb-2">
            <h2 className="font-display font-semibold text-2xl tracking-tight mb-1.5 text-white">Explora por categoría</h2>
            <p className="text-[15px] text-dark-muted mb-7">Elige un tema para ver artículos y tutoriales paso a paso.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[18px]">
              {categories.map((c) => (
                <div
                  key={c.title}
                  className="border border-dark-border-soft rounded-xl bg-dark-surface px-6 py-6 cursor-pointer flex flex-col hover:-translate-y-0.5 hover:shadow-[0_14px_34px_rgba(0,0,0,.45)] hover:border-[#2E3447] transition-all"
                >
                  <div className={`w-12 h-12 rounded-md ${c.iconBg} flex items-center justify-center mb-[18px]`}>
                    <div className={`w-[17px] h-[17px] ${c.glyph} rounded-[4px] rotate-45`} />
                  </div>
                  <div className="font-display font-semibold text-lg mb-1.5 text-white">{c.title}</div>
                  <p className="text-[13.5px] text-dark-muted mb-4 leading-relaxed flex-1">{c.desc}</p>
                  <div className="flex items-center gap-1.5 text-[13px] font-semibold text-primary-400">
                    {c.count}
                    <span className="w-[5px] h-[5px] border-r-[1.5px] border-t-[1.5px] border-primary-400 rotate-45" />
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FAQ */}
          <section className="max-w-[760px] mx-auto px-10 pt-16 pb-2">
            <div className="text-center mb-9">
              <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary-400 font-medium mb-3.5">
                Preguntas frecuentes
              </div>
              <h2 className="font-display font-bold text-3xl tracking-tight text-white">Las dudas más comunes</h2>
            </div>
            <div className="flex flex-col gap-3">
              {faqData.map((q, i) => {
                const open = openFaq === i
                return (
                  <div key={q.question} className="border border-dark-border-soft rounded-md bg-dark-surface overflow-hidden">
                    <div
                      onClick={() => setOpenFaq(open ? -1 : i)}
                      className="px-6 py-5 flex items-center justify-between gap-4 cursor-pointer"
                    >
                      <span className="font-display font-semibold text-base text-white">{q.question}</span>
                      <span
                        className={`w-[22px] h-[22px] rounded-full text-base font-medium inline-flex items-center justify-center flex-none leading-none ${
                          open ? 'bg-primary-500 text-white' : 'bg-primary-400/16 text-primary-400'
                        }`}
                      >
                        {open ? '–' : '+'}
                      </span>
                    </div>
                    {open && <div className="px-6 pb-[22px] text-[15px] leading-relaxed text-dark-muted">{q.answer}</div>}
                  </div>
                )
              })}
            </div>
          </section>

          {/* CONTACT CARD */}
          <section className="max-w-[760px] mx-auto px-10 pt-12 pb-[72px]">
            <div className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-primary-500 to-primary-600 px-8 md:px-12 py-12 md:py-[52px] text-center">
              <div className="absolute -top-16 -right-10 w-[220px] h-[220px] rounded-full bg-accent/25 blur-2xl" />
              <div className="absolute -bottom-20 -left-8 w-[200px] h-[200px] rounded-full bg-white/10 blur-2xl" />
              <div className="relative">
                <h2 className="font-display font-bold text-2xl md:text-[30px] tracking-tight text-white mb-3 leading-snug">
                  ¿No encontraste lo que buscabas?
                </h2>
                <p className="text-base text-white/85 mx-auto mb-[30px] max-w-[420px] leading-relaxed">
                  Nuestro equipo de soporte está listo para ayudarte. Solemos responder en menos de 5 minutos.
                </p>
                <div className="flex items-center justify-center flex-wrap gap-3">
                  <Button variant="primary" className="!text-[15px] !px-[26px] !py-3.5 shadow-[0_8px_24px_rgba(255,107,92,.4)]">
                    Chatear con soporte
                  </Button>
                  <button className="font-sans font-semibold text-[15px] text-white bg-white/12 border-[1.5px] border-white/45 rounded-md px-[26px] py-3.5">
                    Enviar un correo
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
