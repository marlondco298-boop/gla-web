import { motion } from 'framer-motion'

const variants = {
  primary: `
    relative overflow-hidden
    bg-gla-purple text-white font-semibold
    border border-gla-purple/50
    shadow-[0_2px_16px_rgba(0,0,0,0.25),0_0_24px_rgba(123,47,255,0.18),inset_0_1px_0_rgba(255,255,255,0.12)]
    hover:bg-gla-purple-glow
    hover:border-gla-purple-glow/60
    hover:shadow-[0_4px_28px_rgba(0,0,0,0.3),0_0_48px_rgba(123,47,255,0.32),inset_0_1px_0_rgba(255,255,255,0.16)]
  `,
  secondary: `
    relative overflow-hidden
    bg-white/[0.02] text-white/90 font-medium
    border border-white/15
    shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]
    hover:bg-white/[0.06]
    hover:text-white
    hover:border-white/25
    hover:shadow-[0_2px_20px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.08)]
  `,
  gold: `
    relative overflow-hidden
    bg-gradient-to-r from-gla-gold to-[#F5E6A3] text-gla-bg
    border border-gla-gold/50
    font-semibold
    shadow-[0_2px_16px_rgba(0,0,0,0.2),0_0_24px_rgba(212,175,55,0.15),inset_0_1px_0_rgba(255,255,255,0.25)]
    hover:shadow-[0_4px_28px_rgba(0,0,0,0.25),0_0_48px_rgba(212,175,55,0.3),inset_0_1px_0_rgba(255,255,255,0.3)]
  `,
}

const sizes = {
  sm: 'px-5 py-2 text-xs',
  md: 'px-7 py-3 text-sm',
  lg: 'px-11 py-4 sm:px-12 sm:py-[1.125rem] text-sm sm:text-base',
}

const easePremium = [0.22, 1, 0.36, 1]

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  href,
  onClick,
  className = '',
  ...props
}) {
  const baseClasses = `
    group inline-flex items-center justify-center gap-2
    font-body tracking-wide
    rounded-xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]
    cursor-pointer select-none
    ${variants[variant]}
    ${sizes[size]}
    ${className}
  `

  const shine = (
    <span
      className="pointer-events-none absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] bg-gradient-to-r from-transparent via-white/[0.08] to-transparent"
      aria-hidden="true"
    />
  )

  const motionProps = {
    whileHover: { scale: 1.02, y: -2 },
    whileTap: { scale: 0.985, y: 0 },
    transition: { duration: 0.45, ease: easePremium },
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        {...motionProps}
        {...props}
      >
        {shine}
        <span className="relative z-10">{children}</span>
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={baseClasses}
      {...motionProps}
      {...props}
    >
      {shine}
      <span className="relative z-10">{children}</span>
    </motion.button>
  )
}
