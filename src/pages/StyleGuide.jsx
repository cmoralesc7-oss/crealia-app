import Navbar from '../components/Navbar'
import Sidebar from '../components/Sidebar'
import Button from '../components/Button'
import { ContentCard, FeatureCard, PlanCard } from '../components/Card'
import { SocialChip, StatusChip } from '../components/Chip'

function Section({ label, title, children }) {
  return (
    <section className="mb-14">
      <div className="font-mono text-[11px] tracking-[0.16em] uppercase text-neutral-muted mb-1.5">{label}</div>
      <h3 className="font-display font-semibold text-3xl tracking-tight mb-6">{title}</h3>
      {children}
    </section>
  )
}

const primaryScale = [
  ['50', '#EEECFD'], ['100', '#DDD9FB'], ['200', '#BCB4F6'], ['300', '#9A8EF1'], ['400', '#7969ED'],
  ['500', '#5B4BE8'], ['600', '#4736D4'], ['700', '#3A2BAD'], ['800', '#2D2186'], ['900', '#1F1760'],
]

export default function StyleGuide() {
  return (
    <div className="min-h-screen bg-neutral-bg pb-24">
      <div className="max-w-[1160px] mx-auto px-10 pt-8">
        <Navbar />
      </div>

      <header className="max-w-[1160px] mx-auto px-10 py-16">
        <div className="font-mono text-xs tracking-[0.18em] uppercase text-primary-500 font-medium mb-4">
          Guía de estilo · referencia interna
        </div>
        <h1 className="font-display font-bold text-5xl md:text-6xl leading-[1.02] tracking-tight mb-5 max-w-2xl">
          Sistema de diseño de Crealia
        </h1>
        <p className="text-lg leading-relaxed text-neutral-text-secondary max-w-xl">
          Vite + React + Tailwind CSS + React Router configurados con el sistema de diseño real de Crealia:
          violeta-índigo, coral, Space Grotesk e Inter.
        </p>
      </header>

      <div className="max-w-[1160px] mx-auto px-10">
        <Section label="Tipografía" title="Escala tipográfica">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="border border-neutral-border-soft rounded-xl bg-white p-7 shadow-card">
              <div className="font-display font-bold text-5xl tracking-tight mb-3.5">Aa</div>
              <div className="font-display font-semibold text-lg">Space Grotesk</div>
              <div className="text-sm text-neutral-text-secondary mt-1">Títulos y display.</div>
            </div>
            <div className="border border-neutral-border-soft rounded-xl bg-white p-7 shadow-card">
              <div className="font-sans font-bold text-5xl tracking-tight mb-3.5">Aa</div>
              <div className="font-display font-semibold text-lg">Inter</div>
              <div className="text-sm text-neutral-text-secondary mt-1">Cuerpo e interfaz.</div>
            </div>
          </div>
        </Section>

        <Section label="Color" title="Paleta primaria">
          <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
            {primaryScale.map(([tone, hex]) => (
              <div key={tone}>
                <div className="h-16 rounded-md" style={{ background: hex }} />
                <div className="font-mono text-[11px] mt-1.5 font-medium">{tone}</div>
              </div>
            ))}
          </div>
        </Section>

        <Section label="Botones" title="Acciones">
          <div className="border border-neutral-border-soft rounded-xl bg-white p-8 shadow-card flex flex-wrap gap-4 items-center">
            <Button variant="primary">Generar contenido</Button>
            <Button variant="primary" disabled>Generar contenido</Button>
            <Button variant="primary" loading>Generando…</Button>
            <Button variant="secondary">Ver plantillas</Button>
            <Button variant="tertiary">Cancelar</Button>
          </div>
        </Section>

        <Section label="Cards" title="Tarjetas">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
            <ContentCard
              title="Promo café de verano"
              description="Refréscate con nuestro nuevo cold brew ☕ Edición limitada solo este mes."
              tag="Instagram"
              timestamp="hace 2 h"
            />
            <FeatureCard
              title="Agente creativo"
              description="Describe tu idea en lenguaje natural y el agente genera imágenes y videos listos para publicar."
            />
            <PlanCard
              badge="POPULAR"
              name="Pro"
              price="$29"
              description="Para marcas que publican a diario."
              features={['Generaciones ilimitadas', 'Todas las redes sociales', 'Programación automática']}
              cta={<Button variant="primary" className="w-full justify-center">Elegir Pro</Button>}
            />
          </div>
        </Section>

        <Section label="Chips" title="Etiquetas">
          <div className="border border-neutral-border-soft rounded-xl bg-white p-7 shadow-card flex flex-wrap gap-2.5">
            <SocialChip network="Instagram" />
            <SocialChip network="TikTok" />
            <SocialChip network="Facebook" />
            <SocialChip network="LinkedIn" />
            <StatusChip status="draft" />
            <StatusChip status="generating" />
            <StatusChip status="ready" />
          </div>
        </Section>

        <Section label="Navegación" title="Sidebar de la app (modo oscuro)">
          <div className="border border-dark-border-soft rounded-xl overflow-hidden shadow-card h-[380px] flex">
            <Sidebar />
            <div className="flex-1 bg-dark-stage p-6" />
          </div>
        </Section>
      </div>
    </div>
  )
}
