import { useNavigate } from 'react-router-dom'
import NotificationsDropdown from './NotificationsDropdown'

export default function AppTopBar() {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-end gap-3.5 pb-5 mb-7 border-b border-dark-border-soft">
      <NotificationsDropdown />
      <button
        onClick={() => navigate('/ayuda')}
        className="w-[42px] h-[42px] rounded-md border border-dark-border bg-dark-surface flex items-center justify-center font-display font-bold text-lg text-primary-400"
      >
        ?
      </button>
      <div className="w-[38px] h-[38px] rounded-full bg-gradient-to-br from-primary-500 to-accent flex-none cursor-pointer" />
    </div>
  )
}
