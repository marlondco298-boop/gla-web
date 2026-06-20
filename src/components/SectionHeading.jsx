import { motion } from 'framer-motion'

export default function SectionHeading({
  title,
  subtitle,
  align = 'center',
  className = '',
}) {
  const alignClass = align === 'center' ? 'text-center mx-auto' : 'text-left'

  return (
    <motion.div
      className={`max-w-3xl mb-14 sm:mb-16 lg:mb-20 ${alignClass} ${className}`}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {subtitle && (
        <p className="font-heading text-xs sm:text-sm tracking-[0.3em] uppercase text-gla-purple-glow mb-4">
          {subtitle}
        </p>
      )}
      <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        {title}
      </h2>
      <div
        className={`mt-5 h-px w-16 premium-separator-line ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </motion.div>
  )
}
