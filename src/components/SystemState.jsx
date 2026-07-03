const screens = {
  404: {
    tag: 'Error 404',
    title: 'Esta página no existe',
    text: 'Puede que el enlace esté roto o que la página se haya movido. No te preocupes, te ayudamos a volver.',
    primary: 'Volver al inicio',
    secondaryPre: '¿Necesitas ayuda?',
    secondary: 'Ir a Soporte',
    statusLine: 'CREALIA · PÁGINA NO ENCONTRADA',
    dot: '#7969ED',
  },
  offline: {
    tag: 'Sin conexión',
    title: 'Sin conexión a internet',
    text: 'Revisa tu conexión e intenta de nuevo. Tu trabajo se guarda automáticamente.',
    primary: 'Reintentar',
    secondaryPre: '¿El problema continúa?',
    secondary: 'Ir a Soporte',
    statusLine: 'CREALIA · ESPERANDO CONEXIÓN',
    dot: '#FF6B5C',
  },
  server: {
    tag: 'Error del sistema',
    title: 'Algo salió mal de nuestro lado',
    text: 'Estamos trabajando para solucionarlo. Intenta de nuevo en unos minutos.',
    primary: 'Reintentar',
    secondaryPre: '',
    secondary: 'Ver estado del sistema',
    statusLine: 'CREALIA · INCIDENCIA EN CURSO',
    dot: '#FF6B5C',
  },
}

function NotFoundIllustration() {
  return (
    <div className="flex items-center gap-5 md:gap-[22px] mb-10">
      <span className="font-display font-bold text-7xl md:text-[150px] leading-none tracking-tight bg-gradient-to-b from-white to-[#C9CCDA] bg-clip-text text-transparent">
        4
      </span>
      <div className="relative animate-crea-float">
        <div className="w-24 h-24 md:w-[138px] md:h-[138px] rounded-[32px] md:rounded-[38px] bg-gradient-to-br from-primary-400 to-accent flex items-center justify-center shadow-[0_28px_64px_rgba(91,75,232,.45)]">
          <span className="font-display font-bold text-5xl md:text-[84px] text-white leading-none -translate-y-1">?</span>
        </div>
        <div className="absolute -top-2.5 -right-2.5 w-5 h-5 md:w-[26px] md:h-[26px] rounded-md bg-accent rotate-45 shadow-[0_6px_16px_rgba(255,107,92,.5)]" />
        <div className="absolute -bottom-2 -left-3 w-3 h-3 md:w-4 md:h-4 rounded-sm bg-primary-400 rotate-45" />
      </div>
      <span className="font-display font-bold text-7xl md:text-[150px] leading-none tracking-tight bg-gradient-to-b from-white to-[#C9CCDA] bg-clip-text text-transparent">
        4
      </span>
    </div>
  )
}

function OfflineIllustration() {
  return (
    <div className="relative mb-10 animate-crea-float">
      <div className="w-24 h-24 md:w-[138px] md:h-[138px] rounded-[32px] md:rounded-[38px] bg-gradient-to-br from-primary-400 to-accent flex items-end justify-center gap-2 pb-8 md:pb-[42px] shadow-[0_28px_64px_rgba(91,75,232,.45)] overflow-hidden relative">
        <div className="w-2.5 h-5 rounded-sm bg-white/95" />
        <div className="w-2.5 h-9 rounded-sm bg-white/95" />
        <div className="w-2.5 h-[54px] rounded-sm bg-white/40" />
        <div className="w-2.5 h-[70px] rounded-sm bg-white/[.28]" />
        <div className="absolute top-1/2 left-1/2 w-[150px] h-[9px] rounded-md bg-dark-base -translate-x-1/2 -translate-y-1/2 -rotate-[38deg] shadow-[0_0_0_4px_rgba(11,13,18,.25)]" />
        <div className="absolute top-1/2 left-1/2 w-[150px] h-1 rounded-sm bg-accent -translate-x-1/2 -translate-y-1/2 -rotate-[38deg]" />
      </div>
    </div>
  )
}

function ServerIllustration() {
  return (
    <div className="relative mb-10 animate-crea-float">
      <div className="w-24 h-24 md:w-[138px] md:h-[138px] rounded-[32px] md:rounded-[38px] bg-gradient-to-br from-primary-400 to-accent flex flex-col items-center justify-center gap-2.5 shadow-[0_28px_64px_rgba(91,75,232,.45)]">
        <div className="flex items-center gap-2.5 w-[78px] bg-white/95 rounded-md px-2.5 py-2">
          <span className="w-2 h-2 rounded-full bg-accent animate-crea-blink" />
          <span className="flex-1 h-[5px] rounded-sm bg-primary-500/35" />
        </div>
        <div className="flex items-center gap-2.5 w-[78px] bg-white/95 rounded-md px-2.5 py-2">
          <span className="w-2 h-2 rounded-full bg-primary-500/40" />
          <span className="flex-1 h-[5px] rounded-sm bg-primary-500/25" />
        </div>
      </div>
      <div className="absolute -top-3 -right-3 w-[38px] h-[38px] rounded-full bg-accent flex items-center justify-center shadow-[0_8px_20px_rgba(255,107,92,.5)] border-[3px] border-dark-base">
        <span className="font-display font-bold text-xl text-white leading-none">!</span>
      </div>
    </div>
  )
}

export default function SystemState({ screen = '404', onPrimary, onSecondary, glows = true }) {
  const current = screens[screen]

  return (
    <div className="min-h-screen text-white bg-dark-base relative overflow-hidden flex flex-col">
      {glows && (
        <>
          <div className="absolute -top-40 -right-32 w-[520px] h-[520px] rounded-full bg-[radial-gradient(circle,rgba(91,75,232,.34),transparent_68%)] blur-2xl pointer-events-none" />
          <div className="absolute -bottom-52 -left-36 w-[560px] h-[560px] rounded-full bg-[radial-gradient(circle,rgba(255,107,92,.24),transparent_68%)] blur-2xl pointer-events-none" />
        </>
      )}

      <header className="relative flex items-center px-10 py-[26px] z-10">
        <div className="flex items-center gap-[11px]">
          <div className="w-[34px] h-[34px] rounded-md bg-gradient-to-br from-primary-400 to-accent flex items-center justify-center">
            <div className="w-3 h-3 bg-dark-base rounded-[3px] rotate-45" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">
            Crea<span className="text-accent">lia</span>
          </span>
        </div>
      </header>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-8 pb-16">
        <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary-300 font-medium mb-9">{current.tag}</div>

        {screen === '404' && <NotFoundIllustration />}
        {screen === 'offline' && <OfflineIllustration />}
        {screen === 'server' && <ServerIllustration />}

        <h1 className="font-display font-bold text-3xl md:text-[38px] leading-tight tracking-tight mb-3.5 max-w-[520px]">
          {current.title}
        </h1>
        <p className="text-base md:text-[17px] leading-relaxed text-dark-text-secondary mb-9 max-w-[430px]">{current.text}</p>

        <div className="flex flex-col items-center gap-[18px]">
          <button
            onClick={onPrimary}
            className="font-sans font-semibold text-base text-white bg-accent rounded-md px-8 py-[15px] shadow-[0_6px_20px_rgba(255,107,92,.38)]"
          >
            {current.primary}
          </button>
          <span className="text-sm text-dark-muted-soft">
            {current.secondaryPre}{' '}
            <span onClick={onSecondary} className="text-primary-300 font-semibold cursor-pointer underline underline-offset-[3px]">
              {current.secondary}
            </span>
          </span>
        </div>
      </main>

      <footer className="relative z-10 flex items-center justify-center gap-2.5 pb-8 px-10 font-mono text-[11px] text-[#5B6072] tracking-wide">
        <span className="w-[7px] h-[7px] rounded-full" style={{ background: current.dot, boxShadow: `0 0 8px ${current.dot}` }} />
        {current.statusLine}
      </footer>
    </div>
  )
}
