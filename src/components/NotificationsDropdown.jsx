import { useState } from 'react'

const initialNotifs = [
  { type: 'ready', icon: '✓', text: "Tu Reel 'Lanzamiento producto' ya está listo", time: 'hace 5 min', unread: true },
  { type: 'ai', icon: '✨', text: 'Crealia sugiere 3 ideas nuevas para tu carrusel de marca', time: 'hace 22 min', unread: true },
  { type: 'schedule', icon: '🕐', text: 'Tu post programado se publicará en 1 hora', time: 'hace 1 h', unread: true },
  { type: 'ready', icon: '✓', text: "Tu imagen 'Promo café de verano' ya está lista", time: 'hace 2 h', unread: false },
  { type: 'billing', icon: '💳', text: 'Tu pago de $29.00 fue procesado correctamente', time: 'ayer', unread: false },
  { type: 'schedule', icon: '🕐', text: 'Recordatorio: programa tu contenido de esta semana', time: 'ayer', unread: false },
  { type: 'ai', icon: '✨', text: 'Nueva función: genera videos más largos con IA', time: 'hace 2 días', unread: false },
]

const iconBgFor = {
  ready: 'rgba(22,163,74,.16)',
  schedule: 'rgba(121,105,237,.18)',
  ai: 'rgba(255,107,92,.16)',
  billing: 'rgba(168,173,189,.14)',
}

function BellIcon() {
  return (
    <span className="relative w-[18px] h-[19px] block">
      <span className="absolute left-[1px] top-0 w-4 h-3.5 border-2 border-[#C9CCD6] border-b-0 rounded-t-lg" />
      <span className="absolute -left-px bottom-[3px] w-5 h-0.5 bg-[#C9CCD6] rounded-sm" />
      <span className="absolute left-[6.5px] -bottom-px w-[5px] h-[5px] rounded-full bg-[#C9CCD6]" />
    </span>
  )
}

export default function NotificationsDropdown() {
  const [open, setOpen] = useState(false)
  const [notifs, setNotifs] = useState(initialNotifs)

  const unread = notifs.filter((n) => n.unread).length
  const hasUnread = unread > 0

  const markAll = () => setNotifs((ns) => ns.map((n) => ({ ...n, unread: false })))

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className={`relative w-[42px] h-[42px] rounded-md border flex items-center justify-center ${
          open ? 'bg-[#1E1B3A] border-[#3A3470]' : 'bg-dark-surface border-dark-border'
        }`}
      >
        <BellIcon />
        {hasUnread && (
          <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1.5 rounded-pill bg-accent border-2 border-dark-stage flex items-center justify-center font-sans font-bold text-[11px] text-white shadow-[0_2px_8px_rgba(255,107,92,.45)]">
            {unread}
          </span>
        )}
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="absolute top-[52px] right-0 w-[392px] max-w-[90vw] bg-dark-surface border border-[#232838] rounded-lg shadow-[0_24px_60px_rgba(0,0,0,.55),0_2px_8px_rgba(0,0,0,.4)] overflow-hidden z-20">
            <div className="flex items-center justify-between px-5 pt-[18px] pb-3.5 border-b border-dark-border-soft">
              <div className="flex items-center gap-2.5">
                <span className="font-display font-semibold text-lg text-white tracking-tight">Notificaciones</span>
                {hasUnread && (
                  <span className="text-[11px] font-bold text-white bg-primary-500 rounded-pill min-w-[20px] h-5 px-1.5 inline-flex items-center justify-center">
                    {unread}
                  </span>
                )}
              </div>
              <span onClick={markAll} className="text-[12.5px] font-semibold text-primary-400 cursor-pointer whitespace-nowrap">
                Marcar todas como leídas
              </span>
            </div>

            <div className="max-h-[430px] overflow-y-auto">
              {notifs.map((n, i) => (
                <div
                  key={i}
                  className="relative flex gap-3.5 pl-[22px] pr-5 py-3.5 border-b border-black/20 cursor-pointer"
                  style={{ background: n.unread ? 'rgba(121,105,237,.07)' : 'transparent' }}
                >
                  <span
                    className="absolute left-[9px] top-[21px] w-[7px] h-[7px] rounded-full"
                    style={{ background: n.unread ? '#7969ED' : 'transparent' }}
                  />
                  <span
                    className="flex-none w-9 h-9 rounded-md flex items-center justify-center text-base"
                    style={{ background: iconBgFor[n.type], opacity: n.unread ? 1 : 0.7 }}
                  >
                    {n.icon}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="text-[13.5px] leading-snug mb-1" style={{ color: n.unread ? '#EAEBF0' : '#8A8E9E' }}>
                      {n.text}
                    </div>
                    <div className="font-mono text-[11px] text-dark-muted">{n.time}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-5 py-3.5 border-t border-dark-border-soft text-center bg-dark-base">
              <span className="text-[13px] font-semibold text-primary-400 cursor-pointer">Ver todas las notificaciones</span>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
