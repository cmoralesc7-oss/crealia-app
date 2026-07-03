import { useState } from 'react'
import Sidebar from '../components/Sidebar'
import AppTopBar from '../components/AppTopBar'
import Button from '../components/Button'
import { useApp } from '../context/AppContext'

const tabDefs = [
  { key: 'perfil', label: 'Perfil' },
  { key: 'marca', label: 'Marca' },
  { key: 'equipo', label: 'Equipo' },
  { key: 'notif', label: 'Notificaciones' },
  { key: 'seg', label: 'Seguridad' },
]

const brandColors = [
  { label: 'Primario', hex: '#5B4BE8' },
  { label: 'Acento', hex: '#FF6B5C' },
  { label: 'Neutro', hex: '#1A1C23' },
]

const toneOptions = ['Cercano y casual', 'Profesional', 'Divertido y atrevido', 'Inspirador', 'Minimalista']

const notifMeta = [
  { key: 'ready', title: 'Contenido listo', desc: 'Avísame cuando una pieza termine de generarse.' },
  { key: 'schedule', title: 'Recordatorios de programación', desc: 'Recuérdame antes de que se publique una pieza programada.' },
  { key: 'news', title: 'Novedades de Crealia', desc: 'Nuevas funciones, plantillas y consejos del producto.' },
]

const roleStyles = {
  Propietario: { fg: '#9A8EF1', bg: 'rgba(121,105,237,.16)', border: 'rgba(121,105,237,.32)', dot: '#9A8EF1' },
  Editor: { fg: '#FF9B90', bg: 'rgba(255,107,92,.13)', border: 'rgba(255,107,92,.26)', dot: '#FF9B90' },
}

const members = [
  { name: 'Marina Ruiz', email: 'marina@cafeteca.com', initials: 'MR', avatar: 'from-primary-500 to-accent', role: 'Propietario', joined: '12 ene 2026', isOwner: true },
  { name: 'Diego Salas', email: 'diego@cafeteca.com', initials: 'DS', avatar: 'from-primary-400 to-primary-300', role: 'Editor', joined: '3 mar 2026', isOwner: false },
]

const roleOptions = [
  { name: 'Editor', desc: 'Puede crear y publicar contenido' },
  { name: 'Visualizador', desc: 'Solo puede ver la biblioteca' },
]

function DarkField({ label, ...props }) {
  return (
    <div>
      <label className="block text-[13px] font-semibold text-dark-text-secondary mb-2">{label}</label>
      <input
        className="w-full font-sans text-[15px] text-white bg-dark-stage border-[1.5px] border-dark-border rounded-md px-3.5 py-3 outline-none focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
        {...props}
      />
    </div>
  )
}

function SettingsCard({ children, className = '' }) {
  return <div className={`border border-dark-border-soft rounded-xl bg-dark-base px-8 py-[30px] ${className}`}>{children}</div>
}

function SectionLabel({ children }) {
  return <div className="font-mono text-[11px] tracking-[0.14em] uppercase text-[#5B6480] mb-3">{children}</div>
}

export default function Configuracion() {
  const { userName, setUserName, businessName, setBusinessName, plan, email, setEmail } = useApp()
  const [tab, setTab] = useState('perfil')

  // perfil
  const [name, setName] = useState(userName)
  const [emailDraft, setEmailDraft] = useState(email)
  const [business, setBusiness] = useState(businessName)

  // marca
  const [tone, setTone] = useState('Cercano y casual')

  // notificaciones
  const [notifs, setNotifs] = useState({ ready: true, schedule: true, news: false })
  const toggleNotif = (key) => setNotifs((n) => ({ ...n, [key]: !n[key] }))

  // equipo
  const [inviteOpen, setInviteOpen] = useState(false)
  const [roleMenuOpen, setRoleMenuOpen] = useState(false)
  const [inviteRole, setInviteRole] = useState('Editor')

  const seatsLimit = plan === 'Business' ? 10 : 3
  const seatsActive = members.length
  const seatsPct = Math.round((seatsActive / seatsLimit) * 100)

  const saveProfile = () => {
    setUserName(name)
    setBusinessName(business)
    setEmail(emailDraft)
  }

  return (
    <div className="flex min-h-screen bg-dark-stage">
      <Sidebar />

      <main className="flex-1 px-10 pt-[34px] pb-20 overflow-auto">
        <AppTopBar />

        <div className="mb-[30px]">
          <h1 className="font-display font-bold text-3xl text-white tracking-tight mb-1.5">Configuración de cuenta</h1>
          <p className="text-[15px] text-dark-muted">Gestiona tu perfil, tu identidad de marca y las preferencias de tu cuenta</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[232px_1fr] gap-9 max-w-[1020px] items-start">
          {/* secondary tab menu */}
          <nav className="flex flex-col gap-[3px] md:sticky md:top-0">
            {tabDefs.map((t) => {
              const on = tab === t.key
              return (
                <div
                  key={t.key}
                  onClick={() => setTab(t.key)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-md text-[14.5px] cursor-pointer transition-colors ${
                    on ? 'bg-[#1E1B3A] text-white font-semibold' : 'text-dark-text-secondary font-medium hover:bg-dark-surface'
                  }`}
                >
                  <span className={`w-[15px] h-[15px] rounded-[5px] flex-none ${on ? 'bg-primary-400' : 'bg-dark-border'}`} />
                  {t.label}
                </div>
              )
            })}
          </nav>

          {/* TAB CONTENT */}
          <div>
            {tab === 'perfil' && (
              <>
                <SectionLabel>Perfil</SectionLabel>
                <SettingsCard>
                  <div className="flex items-center gap-[22px] pb-7 mb-7 border-b border-dark-border-soft">
                    <div className="w-[84px] h-[84px] rounded-full bg-gradient-to-br from-primary-500 to-accent flex items-center justify-center flex-none shadow-[0_6px_20px_rgba(91,75,232,.28)]">
                      <span className="font-display font-bold text-3xl text-white tracking-tight">
                        {name
                          .split(' ')
                          .map((p) => p[0])
                          .join('')
                          .slice(0, 2)
                          .toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="text-[15px] font-semibold text-white mb-1">Foto de perfil</div>
                      <p className="text-[13px] text-dark-muted mb-3">JPG o PNG · recomendado 400×400 px</p>
                      <div className="flex items-center gap-2.5">
                        <button className="font-sans font-semibold text-[13.5px] text-dark-text-secondary bg-dark-surface border-[1.5px] border-dark-border rounded-md px-4 py-2.5">
                          Cambiar foto
                        </button>
                        <button className="font-sans font-medium text-[13.5px] text-dark-muted px-2 py-2.5">Quitar</button>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col gap-[22px] max-w-[520px]">
                    <DarkField label="Nombre completo" value={name} onChange={(e) => setName(e.target.value)} />
                    <DarkField label="Correo electrónico" value={emailDraft} onChange={(e) => setEmailDraft(e.target.value)} />
                    <DarkField label="Nombre del negocio o emprendimiento" value={business} onChange={(e) => setBusiness(e.target.value)} />
                  </div>

                  <div className="flex justify-end gap-3 mt-[30px] pt-6 border-t border-dark-border-soft">
                    <button
                      onClick={() => {
                        setName(userName)
                        setBusiness(businessName)
                        setEmailDraft(email)
                      }}
                      className="font-sans font-semibold text-[15px] text-dark-text-secondary px-4 py-3"
                    >
                      Cancelar
                    </button>
                    <Button variant="primary" onClick={saveProfile}>
                      Guardar cambios
                    </Button>
                  </div>
                </SettingsCard>
              </>
            )}

            {tab === 'marca' && (
              <>
                <SectionLabel>Identidad de marca</SectionLabel>
                <SettingsCard>
                  <div className="pb-7 mb-7 border-b border-dark-border-soft">
                    <label className="block text-[13px] font-semibold text-dark-text-secondary mb-3">Logo de marca</label>
                    <div className="flex items-center gap-5">
                      <div className="w-[84px] h-[84px] rounded-xl bg-[repeating-linear-gradient(45deg,#14131F,#14131F_9px,#1B1A2A_9px,#1B1A2A_18px)] border border-dark-border flex items-center justify-center flex-none">
                        <span className="font-mono text-[9.5px] text-[#5B6480] tracking-wide">logo</span>
                      </div>
                      <div>
                        <p className="text-[13px] text-dark-muted mb-3 max-w-[300px] leading-relaxed">
                          El agente usa tu logo para mantener coherencia en cada pieza. PNG o SVG · máx. 5 MB
                        </p>
                        <div className="flex items-center gap-2.5">
                          <button className="font-sans font-semibold text-[13.5px] text-dark-text-secondary bg-dark-surface border-[1.5px] border-dark-border rounded-md px-4 py-2.5">
                            Cambiar logo
                          </button>
                          <button className="font-sans font-medium text-[13.5px] text-dark-muted px-2 py-2.5">Quitar</button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="pb-7 mb-7 border-b border-dark-border-soft">
                    <label className="block text-[13px] font-semibold text-dark-text-secondary mb-1">Colores de marca</label>
                    <p className="text-[13px] text-dark-muted mb-3.5">Haz clic en un color para editar su valor.</p>
                    <div className="flex gap-3 flex-wrap">
                      {brandColors.map((bc) => (
                        <div
                          key={bc.label}
                          className="min-w-[170px] border border-dark-border rounded-md bg-dark-stage px-3.5 py-3 flex items-center gap-3 cursor-pointer hover:-translate-y-px transition-transform"
                        >
                          <span className="w-[34px] h-[34px] rounded-md flex-none border border-white/10" style={{ background: bc.hex }} />
                          <div className="min-w-0">
                            <div className="text-[11px] text-dark-muted mb-0.5">{bc.label}</div>
                            <div className="font-mono text-[13px] font-medium text-white uppercase">{bc.hex}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-[13px] font-semibold text-dark-text-secondary mb-1">Tono de voz</label>
                    <p className="text-[13px] text-dark-muted mb-3.5">Define cómo suena tu marca en cada publicación.</p>
                    <div className="flex flex-wrap gap-2.5">
                      {toneOptions.map((name) => {
                        const on = tone === name
                        return (
                          <span
                            key={name}
                            onClick={() => setTone(name)}
                            className={`text-sm font-semibold rounded-pill px-[17px] py-2.5 cursor-pointer border-[1.5px] transition-colors ${
                              on ? 'text-white bg-primary-500 border-primary-500' : 'text-dark-text-secondary bg-dark-stage border-dark-border'
                            }`}
                          >
                            {name}
                          </span>
                        )
                      })}
                    </div>
                  </div>

                  <div className="flex justify-end gap-3 mt-[30px] pt-6 border-t border-dark-border-soft">
                    <button className="font-sans font-semibold text-[15px] text-dark-text-secondary px-4 py-3">Cancelar</button>
                    <Button variant="primary">Guardar cambios</Button>
                  </div>
                </SettingsCard>
              </>
            )}

            {tab === 'equipo' && (
              <>
                <div className="flex items-start justify-between gap-6 mb-[22px]">
                  <div>
                    <h2 className="font-display font-bold text-2xl text-white tracking-tight mb-1.5">Equipo</h2>
                    <p className="text-sm text-dark-muted">Gestiona quién puede crear y administrar contenido en {businessName}</p>
                  </div>
                  <button
                    onClick={() => setInviteOpen(true)}
                    className="font-sans font-semibold text-[14.5px] text-white bg-accent rounded-md px-5 py-2.5 shadow-button-primary flex-none whitespace-nowrap"
                  >
                    + Invitar miembro
                  </button>
                </div>

                {/* seats indicator */}
                <div className="border border-dark-border-soft rounded-lg bg-dark-base px-5 py-4 flex items-center gap-5 flex-wrap mb-[22px]">
                  <div className="flex-1 min-w-[220px]">
                    <div className="flex items-baseline gap-2 mb-2.5">
                      <span className="text-sm font-semibold text-white">
                        {seatsActive} de {seatsLimit} miembros
                      </span>
                      <span className="font-mono text-xs text-dark-muted">· Plan {plan}</span>
                    </div>
                    <div className="h-[7px] rounded-pill bg-[#1B1F29] overflow-hidden">
                      <div className="h-full rounded-pill bg-gradient-to-r from-primary-500 to-primary-400" style={{ width: `${seatsPct}%` }} />
                    </div>
                  </div>
                  {plan !== 'Business' && (
                    <span className="text-[13.5px] font-semibold text-primary-300 inline-flex items-center gap-1.5 cursor-pointer flex-none">
                      Aumentar límite con Business
                      <span className="w-1.5 h-1.5 border-r-2 border-t-2 border-primary-300 rotate-45" />
                    </span>
                  )}
                </div>

                {/* members table */}
                <div className="border border-dark-border-soft rounded-xl bg-dark-base overflow-hidden">
                  <div className="grid grid-cols-[1fr_150px_150px_96px] gap-4 px-6 py-3.5 border-b border-dark-border-soft font-mono text-[11px] text-[#5B6480] uppercase tracking-wide">
                    <span>Miembro</span>
                    <span>Rol</span>
                    <span>Fecha de ingreso</span>
                    <span className="text-right">Acciones</span>
                  </div>

                  {members.map((m) => {
                    const rs = roleStyles[m.role]
                    return (
                      <div key={m.email} className="grid grid-cols-[1fr_150px_150px_96px] gap-4 px-6 py-4 items-center border-b border-black/20">
                        <div className="flex items-center gap-3.5 min-w-0">
                          <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${m.avatar} flex items-center justify-center flex-none`}>
                            <span className="font-display font-semibold text-sm text-white">{m.initials}</span>
                          </div>
                          <div className="min-w-0">
                            <div className="text-[14.5px] font-semibold text-white truncate">{m.name}</div>
                            <div className="text-[12.5px] text-dark-muted truncate">{m.email}</div>
                          </div>
                        </div>
                        <div>
                          <span
                            className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold rounded-pill px-3 py-1.5 border"
                            style={{ color: rs.fg, background: rs.bg, borderColor: rs.border }}
                          >
                            <span className="w-[7px] h-[7px] rounded-full" style={{ background: rs.dot }} />
                            {m.role}
                          </span>
                        </div>
                        <div className="text-[13.5px] text-dark-text-secondary">{m.joined}</div>
                        <div className="flex items-center justify-end gap-2">
                          {!m.isOwner ? (
                            <>
                              <button title="Cambiar rol" className="w-8 h-8 rounded-md bg-dark-surface border border-dark-border text-dark-text-secondary flex items-center justify-center flex-none">
                                <span className="font-mono text-[13px] leading-none">⇄</span>
                              </button>
                              <button title="Eliminar" className="w-8 h-8 rounded-md bg-dark-surface border border-dark-border text-[#7C808F] flex items-center justify-center flex-none hover:text-[#FF8A7E] hover:border-[#5A2E2E] transition-colors">
                                <span className="text-sm leading-none">✕</span>
                              </button>
                            </>
                          ) : (
                            <span title="El propietario no se puede eliminar" className="font-mono text-sm text-dark-border">
                              —
                            </span>
                          )}
                        </div>
                      </div>
                    )
                  })}

                  {/* pending invitation row */}
                  <div className="grid grid-cols-[1fr_150px_150px_96px] gap-4 px-6 py-4 items-center bg-[#0C0E14]">
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-[repeating-linear-gradient(45deg,#171A22,#171A22_6px,#1E222D_6px,#1E222D_12px)] border border-dark-border flex items-center justify-center flex-none">
                        <span className="text-[15px] text-[#5B6480]">✉</span>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14.5px] font-semibold text-dark-text-secondary truncate">Invitación enviada</div>
                        <div className="text-[12.5px] text-dark-muted truncate">lucia@cafeteca.com</div>
                      </div>
                    </div>
                    <div>
                      <span className="inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-[#E5A663] bg-warning/12 border border-warning/22 rounded-pill px-3 py-1.5">
                        <span className="w-[7px] h-[7px] rounded-full bg-[#E5A663]" />
                        Pendiente
                      </span>
                    </div>
                    <div className="text-[13px] text-dark-muted">Invitada · Visualizador</div>
                    <div className="flex items-center justify-end gap-2">
                      <button title="Reenviar invitación" className="w-8 h-8 rounded-md bg-dark-surface border border-dark-border text-dark-text-secondary flex items-center justify-center flex-none">
                        <span className="text-[13px] leading-none">↻</span>
                      </button>
                      <button title="Cancelar invitación" className="w-8 h-8 rounded-md bg-dark-surface border border-dark-border text-[#7C808F] flex items-center justify-center flex-none hover:text-[#FF8A7E] hover:border-[#5A2E2E] transition-colors">
                        <span className="text-sm leading-none">✕</span>
                      </button>
                    </div>
                  </div>
                </div>

                <p className="text-[12.5px] text-[#5B6480] mt-3.5 leading-relaxed">
                  Los <strong className="text-dark-text-secondary font-semibold">Editores</strong> pueden crear y publicar
                  contenido. Los <strong className="text-dark-text-secondary font-semibold">Visualizadores</strong> solo
                  pueden ver la biblioteca y el calendario.
                </p>
              </>
            )}

            {tab === 'notif' && (
              <>
                <SectionLabel>Notificaciones</SectionLabel>
                <div className="border border-dark-border-soft rounded-xl bg-dark-base overflow-hidden">
                  {notifMeta.map((n) => {
                    const on = notifs[n.key]
                    return (
                      <div key={n.key} className="flex items-center justify-between gap-5 px-[26px] py-5 border-b border-black/20 last:border-b-0">
                        <div>
                          <div className="text-[15px] font-semibold text-white mb-0.5">{n.title}</div>
                          <div className="text-[13px] text-dark-muted">{n.desc}</div>
                        </div>
                        <div
                          onClick={() => toggleNotif(n.key)}
                          className={`w-[46px] h-[26px] rounded-pill relative cursor-pointer flex-none transition-colors ${on ? 'bg-primary-500' : 'bg-dark-border'}`}
                        >
                          <div
                            className="w-5 h-5 rounded-full bg-white absolute top-[3px] shadow-sm transition-all"
                            style={{ left: on ? '23px' : '3px' }}
                          />
                        </div>
                      </div>
                    )
                  })}
                </div>
              </>
            )}

            {tab === 'seg' && (
              <>
                <SectionLabel>Seguridad</SectionLabel>
                <SettingsCard className="mb-5">
                  <div className="font-display font-semibold text-[17px] text-white mb-1">Cambiar contraseña</div>
                  <p className="text-[13px] text-dark-muted mb-[22px]">Usa al menos 8 caracteres con letras y números.</p>
                  <div className="flex flex-col gap-[22px] max-w-[520px]">
                    <DarkField label="Contraseña actual" type="password" defaultValue="contraseña" />
                    <DarkField label="Nueva contraseña" type="password" defaultValue="contraseña" />
                  </div>
                  <div className="flex justify-end mt-[26px]">
                    <Button variant="primary">Actualizar contraseña</Button>
                  </div>
                </SettingsCard>

                <div className="border border-[#2A2030] rounded-xl bg-gradient-to-r from-[#1A1014] to-dark-base px-[26px] py-[22px] flex items-center justify-between gap-5 flex-wrap">
                  <div className="flex-1 min-w-[220px]">
                    <div className="font-display font-semibold text-base text-white mb-1">Sesiones activas</div>
                    <p className="text-[13.5px] text-[#7C808F] leading-relaxed">
                      Cierra la sesión en todos los navegadores y dispositivos donde hayas iniciado sesión.
                    </p>
                  </div>
                  <button className="font-sans font-semibold text-sm text-[#FF8A7E] bg-transparent border-[1.5px] border-[#5A2E2E] rounded-md px-5 py-2.5 flex-none">
                    Cerrar sesión en todos los dispositivos
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </main>

      {/* INVITE MODAL */}
      {inviteOpen && (
        <div
          onClick={() => {
            setInviteOpen(false)
            setRoleMenuOpen(false)
          }}
          className="fixed inset-0 bg-black/[.66] backdrop-blur-sm flex items-center justify-center z-50"
        >
          <div onClick={(e) => e.stopPropagation()} className="w-[480px] max-w-[calc(100vw-48px)] bg-dark-base border border-[#262B38] rounded-2xl shadow-[0_24px_70px_rgba(0,0,0,.6)] px-[30px] pt-[30px] pb-7">
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <div className="w-[38px] h-[38px] rounded-md bg-[#1E1B3A] border border-[#312A52] flex items-center justify-center mb-2.5">
                  <span className="text-base text-primary-300">✉</span>
                </div>
                <h3 className="font-display font-bold text-xl text-white tracking-tight mb-1">Invitar miembro</h3>
                <p className="text-[13.5px] text-dark-muted leading-relaxed">Le enviaremos un enlace para unirse a {businessName}.</p>
              </div>
              <button
                onClick={() => setInviteOpen(false)}
                className="w-8 h-8 rounded-md bg-dark-surface border border-dark-border text-[#7C808F] flex items-center justify-center flex-none"
              >
                <span className="text-[15px] leading-none">✕</span>
              </button>
            </div>

            <div className="mb-5">
              <label className="block text-[13px] font-semibold text-dark-text-secondary mb-2">Correo electrónico</label>
              <input
                placeholder="nombre@correo.com"
                className="w-full font-sans text-[15px] text-white bg-dark-stage border-[1.5px] border-dark-border rounded-md px-3.5 py-3 outline-none focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
              />
            </div>

            <div className="mb-[26px] relative">
              <label className="block text-[13px] font-semibold text-dark-text-secondary mb-2">Rol</label>
              <div
                onClick={() => setRoleMenuOpen((o) => !o)}
                className="w-full font-sans text-[15px] text-white bg-dark-stage border-[1.5px] border-dark-border rounded-md px-3.5 py-3 flex items-center justify-between cursor-pointer"
              >
                <span>{inviteRole}</span>
                <span className="w-2 h-2 border-r-2 border-b-2 border-[#7B7FA0] rotate-45 -mt-1" />
              </div>
              {roleMenuOpen && (
                <div className="absolute top-full left-0 right-0 mt-1.5 bg-dark-surface border border-dark-border rounded-md p-1.5 shadow-[0_14px_36px_rgba(0,0,0,.5)] z-10">
                  {roleOptions.map((r) => (
                    <div
                      key={r.name}
                      onClick={() => {
                        setInviteRole(r.name)
                        setRoleMenuOpen(false)
                      }}
                      className={`px-3 py-2.5 rounded-sm cursor-pointer ${inviteRole === r.name ? 'bg-[#1E1B3A]' : ''}`}
                    >
                      <div className="text-sm font-semibold text-white mb-0.5">{r.name}</div>
                      <div className="text-xs text-dark-muted">{r.desc}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="flex items-center justify-end gap-3 pt-5 border-t border-dark-border-soft">
              <button onClick={() => setInviteOpen(false)} className="font-sans font-semibold text-[14.5px] text-dark-text-secondary px-4 py-2.5">
                Cancelar
              </button>
              <button
                onClick={() => setInviteOpen(false)}
                className="font-sans font-semibold text-[14.5px] text-white bg-accent rounded-md px-[22px] py-2.5 shadow-button-primary"
              >
                Enviar invitación
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
