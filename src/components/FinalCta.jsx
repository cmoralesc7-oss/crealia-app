import { useNavigate } from 'react-router-dom'
import Button from './Button'

export default function FinalCta() {
  const navigate = useNavigate()
  return (
    <section className="max-w-[1200px] mx-auto px-10 py-8 md:py-12">
      <div className="relative rounded-[28px] overflow-hidden bg-gradient-to-br from-primary-500 to-primary-600 px-8 md:px-12 py-16 md:py-[72px] text-center">
        <div className="absolute -top-16 -right-10 w-60 h-60 rounded-full bg-accent/25 blur-2xl" />
        <div className="absolute -bottom-20 -left-8 w-56 h-56 rounded-full bg-white/10 blur-2xl" />
        <div className="relative">
          <h2 className="font-display font-bold text-3xl md:text-[46px] tracking-tight text-white mb-4 leading-tight">
            ¿Listo para crear contenido
            <br />
            que destaca?
          </h2>
          <p className="text-lg text-white/85 mx-auto mb-8 max-w-[480px] leading-relaxed">
            Únete a miles de marcas que ya producen su contenido con Crealia. Empieza gratis hoy.
          </p>
          <Button
            variant="primary"
            className="text-base !px-9 !py-[17px] shadow-[0_8px_24px_rgba(255,107,92,.4)]"
            onClick={() => navigate('/acceso')}
          >
            Empieza a crear gratis
          </Button>
          <div className="text-[13px] text-white/70 mt-[18px]">Sin tarjeta de crédito · Cancela cuando quieras</div>
        </div>
      </div>
    </section>
  )
}
