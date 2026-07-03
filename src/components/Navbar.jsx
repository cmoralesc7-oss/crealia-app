import { Link, useNavigate } from 'react-router-dom'
import Button from './Button'

const navItems = ['Producto', 'Precios', 'Recursos', 'Casos']

export default function Navbar({ sticky = false, activePage }) {
  const navigate = useNavigate()

  const outerClass = sticky
    ? 'sticky top-0 z-50 bg-neutral-bg/85 backdrop-blur-md border-b border-neutral-border-soft'
    : 'border border-neutral-border-soft rounded-xl bg-white shadow-card overflow-hidden'

  const innerClass = sticky
    ? 'max-w-[1200px] mx-auto flex items-center justify-between px-10 py-[15px]'
    : 'flex items-center justify-between px-[26px] py-4'

  return (
    <div className={outerClass}>
      <div className={innerClass}>
        <div className="flex items-center gap-9">
          <Link to="/" className="flex items-center gap-[11px]">
            <div className="w-8 h-8 rounded-[9px] bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center">
              <div className="w-[11px] h-[11px] bg-white rounded-[3px] rotate-45" />
            </div>
            <span className="font-display font-bold text-lg tracking-tight">
              Crea<span className="text-accent">lia</span>
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-[26px] text-sm font-medium text-neutral-text-secondary">
            {navItems.map((item) =>
              item === activePage ? (
                <span key={item} className="cursor-pointer text-primary-500 font-semibold">
                  {item}
                </span>
              ) : item === 'Precios' ? (
                <Link key={item} to="/precios" className="cursor-pointer hover:text-neutral-text transition-colors">
                  {item}
                </Link>
              ) : (
                <span key={item} className="cursor-pointer hover:text-neutral-text transition-colors">
                  {item}
                </span>
              ),
            )}
          </nav>
        </div>
        <div className="flex items-center gap-3 flex-none">
          <Button
            variant="tertiary"
            className="!px-0 text-sm whitespace-nowrap"
            onClick={() => navigate('/acceso?tab=login')}
          >
            Iniciar sesión
          </Button>
          <Button
            variant="primary"
            className="text-sm !px-[18px] !py-2.5 whitespace-nowrap"
            onClick={() => navigate('/acceso')}
          >
            Empezar gratis
          </Button>
        </div>
      </div>
    </div>
  )
}
