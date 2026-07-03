const footerCols = [
  { title: 'Producto', links: ['Funciones', 'Precios', 'Novedades', 'Integraciones'] },
  { title: 'Recursos', links: ['Blog', 'Guías', 'Centro de ayuda', 'Plantillas'] },
  { title: 'Empresa', links: ['Sobre nosotros', 'Casos de éxito', 'Contacto', 'Empleo'] },
]

export default function Footer() {
  return (
    <footer className="bg-dark-base text-dark-text-secondary">
      <div className="max-w-[1200px] mx-auto px-10 pt-16 pb-9 grid grid-cols-1 md:grid-cols-[1.4fr_1fr_1fr_1fr] gap-10">
        <div>
          <div className="flex items-center gap-[11px] mb-4">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-primary-400 to-accent flex items-center justify-center">
              <div className="w-[11px] h-[11px] bg-dark-base rounded-[3px] rotate-45" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight text-white">
              Crea<span className="text-accent">lia</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-dark-muted max-w-[260px]">
            El agente de IA que crea el contenido de tus redes sociales en minutos.
          </p>
        </div>
        {footerCols.map((col) => (
          <div key={col.title}>
            <div className="font-display font-semibold text-sm text-white mb-4">{col.title}</div>
            <div className="flex flex-col gap-[11px]">
              {col.links.map((link) => (
                <span key={link} className="text-sm text-dark-text-secondary cursor-pointer hover:text-white transition-colors">
                  {link}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="max-w-[1200px] mx-auto px-10 py-6 border-t border-dark-border-soft flex flex-col md:flex-row items-center justify-between gap-4">
        <span className="font-mono text-xs text-dark-muted">© 2026 Crealia. Todos los derechos reservados.</span>
        <div className="flex items-center gap-[22px] text-[13px] text-dark-muted">
          <span className="cursor-pointer hover:text-white transition-colors">Privacidad</span>
          <span className="cursor-pointer hover:text-white transition-colors">Términos</span>
          <span className="cursor-pointer hover:text-white transition-colors">Cookies</span>
        </div>
      </div>
    </footer>
  )
}
