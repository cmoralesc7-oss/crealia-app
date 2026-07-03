export default function NetworkToggle({ name, dot, active, onClick, size = 'md' }) {
  const sizeClass = size === 'sm' ? 'text-[13px] px-3.5 py-2' : 'text-sm px-[15px] py-2'
  return (
    <span
      onClick={onClick}
      className={`inline-flex items-center gap-2 font-semibold rounded-pill cursor-pointer border-[1.5px] transition-colors ${sizeClass} ${
        active ? 'text-white bg-primary-400/18 border-primary-500' : 'text-dark-text-secondary bg-dark-surface border-dark-border'
      }`}
    >
      <span className="w-[9px] h-[9px] rounded-[3px]" style={{ background: dot }} />
      {name}
    </span>
  )
}
