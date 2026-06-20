const inputBase = `
  w-full px-4 py-3 sm:py-3.5 rounded-xl
  font-body text-sm text-white placeholder:text-white/30
  bg-white/[0.03] border border-white/[0.08]
  transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]
  focus:outline-none focus:border-gla-purple/40 focus:bg-white/[0.05]
  focus:shadow-[0_0_0_3px_rgba(123,47,255,0.1),inset_0_1px_0_rgba(255,255,255,0.04)]
  hover:border-white/15
`

export function FormField({ label, htmlFor, children, className = '' }) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label
        htmlFor={htmlFor}
        className="font-body text-xs sm:text-sm text-white/60 tracking-wide"
      >
        {label}
      </label>
      {children}
    </div>
  )
}

export function FormInput({ id, className = '', ...props }) {
  return (
    <input
      id={id}
      className={`${inputBase} ${className}`}
      {...props}
    />
  )
}

export function FormSelect({ id, className = '', children, ...props }) {
  return (
    <select
      id={id}
      className={`${inputBase} appearance-none cursor-pointer ${className}`}
      {...props}
    >
      {children}
    </select>
  )
}

export function FormTextarea({ id, className = '', ...props }) {
  return (
    <textarea
      id={id}
      className={`${inputBase} resize-none min-h-[120px] sm:min-h-[140px] ${className}`}
      {...props}
    />
  )
}
