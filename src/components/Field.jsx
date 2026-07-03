export default function Field({ label, className = '', ...props }) {
  return (
    <div className={className}>
      <label className="block text-[13px] font-semibold mb-[7px]">{label}</label>
      <input
        className="w-full font-sans text-[15px] text-neutral-text bg-white border-[1.5px] border-neutral-border rounded px-3.5 py-3 outline-none focus:border-primary-500 focus:shadow-focus-primary transition-shadow"
        {...props}
      />
    </div>
  )
}
