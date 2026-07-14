import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Button from '../components/Button'
import Footer from '../components/Footer'
import FinalCta from '../components/FinalCta'
import { FeatureCard, PlanCard } from '../components/Card'
import { SocialChip } from '../components/Chip'
import VideoEmbed from '../components/VideoEmbed'

const logos = ['Bloom', 'Nordic', 'Caféteca', 'Lumen', 'Verde', 'Studio9']

const features = [
  {
    title: 'Imágenes con IA',
    desc: 'Genera fotos y diseños originales para tus posts a partir de una simple descripción.',
    iconBg: 'bg-primary-50',
    iconFg: 'bg-primary-500',
  },
  {
    title: 'Videos automáticos',
    desc: 'Crea reels y clips cortos listos para publicar, con ritmo y formato pensados para redes.',
    iconBg: 'bg-accent-tint',
    iconFg: 'bg-accent',
  },
  {
    title: 'Adaptación por red',
    desc: 'Cada pieza se ajusta sola al formato de Instagram, TikTok, Facebook o LinkedIn.',
    iconBg: 'bg-primary-50',
    iconFg: 'bg-primary-500',
  },
  {
    title: 'Agente conversacional',
    desc: 'Aprende el tono de tu marca y te propone ideas hablando contigo en lenguaje natural.',
    iconBg: 'bg-accent-tint',
    iconFg: 'bg-accent',
  },
]

const steps = [
  { n: '1', title: 'Describe lo que necesitas', desc: 'Cuéntale a Crealia tu idea, producto o campaña en tus propias palabras.' },
  { n: '2', title: 'La IA lo genera', desc: 'El agente crea imágenes y videos adaptados a tu marca y a cada red social.' },
  { n: '3', title: 'Publica o programa', desc: 'Aprueba el resultado y publícalo al instante o prográmalo para más tarde.' },
]

const gallery = [
  { title: 'Promo café de verano', kind: 'imagen generada', stripe: 'repeating-linear-gradient(45deg,#F1EFFE,#F1EFFE 12px,#EAE7FC 12px,#EAE7FC 24px)', stripeFg: '#8C84C8', network: 'Instagram' },
  { title: 'Reel lanzamiento', kind: 'video generado', stripe: 'repeating-linear-gradient(45deg,#FFE9E5,#FFE9E5 12px,#FFD8D1 12px,#FFD8D1 24px)', stripeFg: '#D08478', network: 'TikTok' },
  { title: 'Anuncio temporada', kind: 'imagen generada', stripe: 'repeating-linear-gradient(45deg,#EAF2FE,#EAF2FE 12px,#DBE9FC 12px,#DBE9FC 24px)', stripeFg: '#6E92C8', network: 'Facebook' },
  { title: 'Post de marca', kind: 'imagen generada', stripe: 'repeating-linear-gradient(45deg,#F1EFFE,#F1EFFE 12px,#EAE7FC 12px,#EAE7FC 24px)', stripeFg: '#8C84C8', network: 'LinkedIn' },
]

const testimonials = [
  {
    quote: 'Antes tardaba toda una tarde en preparar mis posts. Ahora genero la semana completa en 15 minutos.',
    name: 'Marina Ruiz',
    business: 'Caféteca · cafetería',
    avatar: 'from-primary-500 to-accent',
  },
  {
    quote: 'No sé diseñar, pero Crealia entiende el tono de mi tienda y todo se ve coherente y profesional.',
    name: 'Diego Salas',
    business: 'Bloom · floristería',
    avatar: 'from-accent to-warning',
  },
  {
    quote: 'Lo mejor es la adaptación por red: una idea se convierte en contenido para Instagram, TikTok y LinkedIn.',
    name: 'Lucía Ferrer',
    business: 'Studio9 · agencia',
    avatar: 'from-primary-400 to-primary-500',
  },
]

function SectionEyebrow({ children }) {
  return (
    <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-primary-500 font-medium mb-3.5">
      {children}
    </div>
  )
}

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="bg-neutral-bg text-neutral-text">
      <Navbar sticky />

      {/* HERO */}
      <section className="max-w-[1200px] mx-auto px-10 pt-16 md:pt-[84px] pb-14 md:pb-[72px] grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
        <div>
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-primary-500 bg-primary-50 rounded-pill px-3.5 py-1.5 mb-6">
            <span className="w-[7px] h-[7px] rounded-[2px] bg-primary-500 rotate-45" />
            Tu agente creativo de IA
          </div>
          <h1 className="font-display font-bold text-5xl md:text-[62px] leading-[1.03] tracking-tight mb-5">
            Crea contenido
            <br />
            que <span className="text-primary-500">conecta</span>
          </h1>
          <p className="text-lg leading-relaxed text-neutral-text-secondary mb-8 max-w-[480px]">
            Genera imágenes y videos para tus redes sociales en minutos. Describe tu idea y deja que el agente de
            Crealia la convierta en contenido listo para publicar.
          </p>
          <div className="flex flex-wrap items-center gap-3.5">
            <Button variant="primary" className="!text-base !px-7 !py-[15px]" onClick={() => navigate('/acceso')}>
              Empezar gratis
            </Button>
            <Button
              variant="secondary"
              className="!text-base !px-7 !py-[15px] gap-2"
              onClick={() => document.getElementById('video-demo')?.scrollIntoView({ behavior: 'smooth' })}
            >
              <span className="w-0 h-0 border-l-[9px] border-l-primary-500 border-y-[6px] border-y-transparent" />
              Ver demo
            </Button>
          </div>
          <div className="flex items-center gap-2 mt-5 text-[13px] text-neutral-muted">
            <span className="w-4 h-4 rounded-full bg-success-bg text-success text-[10px] inline-flex items-center justify-center font-bold">
              ✓
            </span>
            Sin tarjeta de crédito · 14 días de prueba
          </div>
        </div>

        {/* app mockup */}
        <div className="relative">
          <div className="absolute -inset-8 blur-lg bg-[radial-gradient(circle_at_70%_30%,rgba(91,75,232,.16),transparent_60%),radial-gradient(circle_at_30%_80%,rgba(255,107,92,.14),transparent_55%)]" />
          <div className="relative bg-dark-base rounded-[22px] p-[18px] shadow-[0_24px_60px_rgba(20,18,60,.28)] border border-dark-border-soft">
            <div className="flex items-center gap-[7px] mb-4 px-1">
              <span className="w-[11px] h-[11px] rounded-full bg-accent" />
              <span className="w-[11px] h-[11px] rounded-full bg-warning" />
              <span className="w-[11px] h-[11px] rounded-full bg-success" />
              <span className="ml-2.5 font-mono text-[11px] text-dark-muted">crealia.app/crear</span>
            </div>
            <div className="bg-dark-surface border border-dark-border rounded-md p-3.5 mb-3.5">
              <div className="font-mono text-[10px] text-dark-muted uppercase tracking-widest mb-1.5">Tu idea</div>
              <div className="text-sm text-[#E6E7EE] leading-relaxed">
                "3 publicaciones para Instagram sobre nuestro nuevo cold brew, tono veraniego ☀️"
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="rounded-md overflow-hidden bg-dark-stage border border-dark-elevated">
                <div className="aspect-square bg-[repeating-linear-gradient(45deg,#1E1B3A,#1E1B3A_11px,#272257_11px,#272257_22px)] flex items-center justify-center font-mono text-[10px] text-[#8C84C8]">
                  imagen generada
                </div>
                <div className="px-2.5 py-2 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-social-instagram-fg bg-[rgba(193,53,132,.16)] rounded-pill px-2 py-[3px]">
                    Instagram
                  </span>
                  <span className="text-[10px] font-semibold text-success">● Listo</span>
                </div>
              </div>
              <div className="rounded-md overflow-hidden bg-dark-stage border border-dark-elevated">
                <div className="aspect-square bg-[repeating-linear-gradient(45deg,#1A1F2B,#1A1F2B_11px,#222838_11px,#222838_22px)] flex items-center justify-center font-mono text-[10px] text-[#5B6480]">
                  imagen generada
                </div>
                <div className="px-2.5 py-2 flex items-center justify-between">
                  <span className="text-[10px] font-semibold text-dark-text-secondary bg-[rgba(168,173,189,.14)] rounded-pill px-2 py-[3px]">
                    TikTok
                  </span>
                  <span className="text-[10px] font-semibold text-warning-text inline-flex items-center gap-1">
                    <span className="w-[9px] h-[9px] rounded-full border-2 border-warning-text/40 border-t-warning animate-crea-spin inline-block" />
                    Generando
                  </span>
                </div>
              </div>
            </div>
          </div>
          {/* floating chip */}
          <div className="absolute -bottom-4 -left-5 bg-white border border-neutral-border-soft rounded-md px-4 py-3 shadow-[0_10px_30px_rgba(20,18,60,.16)] flex items-center gap-[11px]">
            <div className="w-[34px] h-[34px] rounded-md bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-[3px] rotate-45" />
            </div>
            <div>
              <div className="font-display font-bold text-base leading-none">12 piezas</div>
              <div className="text-[11px] text-neutral-muted">generadas en 40s</div>
            </div>
          </div>
        </div>
      </section>

      {/* VIDEO DEMO */}
      <section id="video-demo" className="max-w-[1200px] mx-auto px-10 pb-16 scroll-mt-24">
        <div className="text-center mb-8">
          <h2 className="font-display font-bold text-3xl md:text-[38px] tracking-tight">
            Mira cómo funciona Crealia
          </h2>
        </div>
        <div className="max-w-[860px] mx-auto">
          <VideoEmbed />
        </div>
      </section>

      {/* TRUST LOGOS */}
      <section className="max-w-[1200px] mx-auto px-10 pb-16">
        <div className="text-center font-mono text-[11px] tracking-[0.16em] uppercase text-neutral-muted mb-6">
          Marcas y emprendimientos que ya crean con Crealia
        </div>
        <div className="flex flex-wrap items-center justify-between gap-6">
          {logos.map((l) => (
            <div key={l} className="flex items-center gap-2.5 opacity-55">
              <div className="w-[26px] h-[26px] rounded-md bg-neutral-muted" />
              <span className="font-display font-bold text-lg text-neutral-muted tracking-tight">{l}</span>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="max-w-[1200px] mx-auto px-10 py-16">
        <div className="text-center mb-12">
          <SectionEyebrow>Todo en una plataforma</SectionEyebrow>
          <h2 className="font-display font-bold text-3xl md:text-[44px] tracking-tight mb-3.5">
            Tu equipo creativo, potenciado por IA
          </h2>
          <p className="text-lg text-neutral-text-secondary mx-auto max-w-[560px] leading-relaxed">
            No necesitas ser diseñador. Crealia entiende tu marca y crea contenido que se ve profesional.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f) => (
            <FeatureCard
              key={f.title}
              title={f.title}
              description={f.desc}
              icon={<div className={`w-[18px] h-[18px] ${f.iconFg} rounded-[4px] rotate-45`} />}
            />
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="bg-white border-y border-neutral-border-soft">
        <div className="max-w-[1200px] mx-auto px-10 py-20">
          <div className="text-center mb-[52px]">
            <SectionEyebrow>Cómo funciona</SectionEyebrow>
            <h2 className="font-display font-bold text-3xl md:text-[44px] tracking-tight">
              De la idea a la publicación en 3 pasos
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((s) => (
              <div key={s.n} className="text-center px-3">
                <div className="w-[60px] h-[60px] rounded-lg bg-primary-50 text-primary-500 font-display font-bold text-2xl flex items-center justify-center mx-auto mb-[22px]">
                  {s.n}
                </div>
                <div className="font-display font-semibold text-xl mb-2.5">{s.title}</div>
                <p className="text-[15px] text-neutral-text-secondary leading-relaxed max-w-[280px] mx-auto">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="max-w-[1200px] mx-auto px-10 py-20">
        <div className="text-center mb-12">
          <SectionEyebrow>Hecho con Crealia</SectionEyebrow>
          <h2 className="font-display font-bold text-3xl md:text-[44px] tracking-tight mb-3.5">
            Contenido real, generado en segundos
          </h2>
          <p className="text-lg text-neutral-text-secondary mx-auto max-w-[540px] leading-relaxed">
            Imágenes y videos adaptados a cada red, sin plantillas genéricas.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {gallery.map((g) => (
            <div
              key={g.title}
              className="border border-neutral-border-soft rounded-xl bg-white shadow-card overflow-hidden"
            >
              <div
                className="aspect-[4/5] flex items-center justify-center relative"
                style={{ background: g.stripe }}
              >
                <span className="font-mono text-[11px]" style={{ color: g.stripeFg }}>
                  {g.kind}
                </span>
                <span className="absolute top-3 left-3 text-[11px] font-semibold text-success bg-success-bg rounded-pill px-2.5 py-1">
                  ● Listo
                </span>
              </div>
              <div className="p-4">
                <div className="font-display font-semibold text-[15px] mb-2.5">{g.title}</div>
                <SocialChip network={g.network} />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PLANS */}
      <section className="bg-white border-y border-neutral-border-soft">
        <div className="max-w-[1200px] mx-auto px-10 py-20">
          <div className="text-center mb-12">
            <SectionEyebrow>Planes</SectionEyebrow>
            <h2 className="font-display font-bold text-3xl md:text-[44px] tracking-tight mb-3.5">
              Empieza gratis, crece cuando quieras
            </h2>
            <p className="text-lg text-neutral-text-secondary mx-auto max-w-[500px] leading-relaxed">
              Sin permanencia. Cambia o cancela tu plan en cualquier momento.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start max-w-[980px] mx-auto">
            <PlanCard
              popular={false}
              name="Free"
              price="$0"
              description="Para probar y crear tus primeras piezas."
              features={['10 generaciones al mes', '1 red social', '1 miembro de equipo']}
              cta={
                <Button variant="secondary" className="w-full justify-center" onClick={() => navigate('/acceso')}>
                  Empezar gratis
                </Button>
              }
            />
            <PlanCard
              badge="POPULAR"
              name="Pro"
              price="$29"
              description="Para marcas que publican a diario."
              features={['Generaciones ilimitadas', 'Todas las redes sociales', 'Programación automática']}
              cta={
                <Button variant="primary" className="w-full justify-center" onClick={() => navigate('/checkout')}>
                  Elegir Pro
                </Button>
              }
            />
            <PlanCard
              popular={false}
              name="Business"
              price="$99"
              description="Para equipos y agencias en crecimiento."
              features={['Todo lo de Pro', 'Hasta 10 miembros', 'Soporte prioritario']}
              cta={<Button variant="secondary" className="w-full justify-center">Hablar con ventas</Button>}
            />
          </div>
          <div className="text-center mt-8">
            <Button variant="tertiary" className="!px-0 gap-1.5" onClick={() => navigate('/precios')}>
              Ver todos los planes
              <span className="w-[7px] h-[7px] border-r-2 border-t-2 border-primary-500 rotate-45" />
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-[1200px] mx-auto px-10 py-20">
        <div className="text-center mb-12">
          <SectionEyebrow>Testimonios</SectionEyebrow>
          <h2 className="font-display font-bold text-3xl md:text-[44px] tracking-tight">Quienes ya crean con Crealia</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="border border-neutral-border-soft rounded-xl bg-white shadow-card p-7 flex flex-col"
            >
              <div className="font-display font-bold text-4xl leading-none text-primary-100 h-[22px]">"</div>
              <p className="text-base leading-relaxed mb-6 flex-1">{t.quote}</p>
              <div className="flex items-center gap-3.5">
                <div className={`w-[46px] h-[46px] rounded-full bg-gradient-to-br ${t.avatar} flex-none`} />
                <div>
                  <div className="font-display font-semibold text-[15px]">{t.name}</div>
                  <div className="text-sm text-neutral-text-secondary">{t.business}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <FinalCta />
      <Footer />
    </div>
  )
}
