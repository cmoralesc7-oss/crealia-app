import { NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const links = [
  { to: '/dashboard', label: 'Inicio', end: true },
  { to: '/crear', label: 'Crear' },
  { to: '/biblioteca', label: 'Biblioteca' },
  { to: '/facturacion', label: 'Facturación' },
]

export default function Sidebar() {
  const { userName, businessName, plan } = useApp()

  return (
    <aside className="w-[236px] bg-dark-base h-full flex flex-col gap-1.5 px-4 py-[22px]">
      <div className="flex items-center gap-2.5 px-2 pb-[18px]">
        <div className="w-[30px] h-[30px] rounded-[9px] bg-gradient-to-br from-primary-400 to-accent flex items-center justify-center">
          <div className="w-2.5 h-2.5 bg-dark-base rounded-[2px] rotate-45" />
        </div>
        <span className="font-display font-bold text-[17px] text-white tracking-tight">
          Crea<span className="text-accent">lia</span>
        </span>
      </div>

      {links.map((link) => (
        <NavLink
          key={link.to}
          to={link.to}
          end={link.end}
          className={({ isActive }) =>
            `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
              isActive
                ? 'bg-[#1E1B3A] text-white font-semibold'
                : 'text-dark-text-secondary font-medium hover:bg-dark-surface'
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className={`w-4 h-4 rounded-[5px] flex-none ${
                  isActive ? 'bg-primary-400' : 'bg-dark-border'
                }`}
              />
              {link.label}
            </>
          )}
        </NavLink>
      ))}

      <div className="flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-dark-border font-medium cursor-not-allowed">
        <span className="w-4 h-4 rounded-[5px] bg-dark-border flex-none" />
        <span className="flex-1">Calendario</span>
        <span className="font-mono text-[9px] tracking-wide uppercase text-dark-border">Pronto</span>
      </div>

      <div className="h-px bg-dark-border-soft mx-1 my-2" />

      <NavLink
        to="/ayuda"
        className={({ isActive }) =>
          `flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm transition-colors ${
            isActive ? 'bg-[#1E1B3A] text-white font-semibold' : 'text-dark-text-secondary font-medium hover:bg-dark-surface'
          }`
        }
      >
        <span className="w-4 h-4 rounded-full bg-primary-400 flex-none flex items-center justify-center font-display font-bold text-[10px] text-white">
          ?
        </span>
        Ayuda y soporte
      </NavLink>

      <div className="flex-1" />

      <NavLink to="/facturacion" className="bg-dark-surface border border-dark-border-soft rounded-md p-3.5 mb-2 block">
        <div className="flex items-center gap-2 mb-2.5">
          <span className="w-[7px] h-[7px] rounded-[2px] bg-accent rotate-45" />
          <span className="font-display font-semibold text-[13px] text-white">Plan {plan}</span>
        </div>
        <div className="text-xs text-dark-muted-soft leading-relaxed mb-3">Generaciones ilimitadas activas</div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-primary-400">
          Administrar plan
          <span className="w-[5px] h-[5px] border-r-[1.5px] border-t-[1.5px] border-primary-400 rotate-45" />
        </div>
      </NavLink>

      <NavLink
        to="/configuracion"
        className={({ isActive }) =>
          `flex items-center gap-2.5 px-3 py-2.5 rounded-sm transition-colors ${
            isActive ? 'bg-[#1E1B3A] border border-[#312A52]' : 'bg-dark-surface border border-transparent hover:bg-[#1E1B3A]'
          }`
        }
      >
        <div className="w-[30px] h-[30px] rounded-full bg-gradient-to-br from-primary-500 to-accent flex-none" />
        <div className="min-w-0 flex-1">
          <div className="text-[13px] font-semibold text-white truncate">{userName}</div>
          <div className="text-[11px] text-dark-muted truncate">
            {businessName} · Plan {plan}
          </div>
        </div>
      </NavLink>
    </aside>
  )
}
