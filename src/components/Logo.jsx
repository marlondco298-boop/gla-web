import { motion } from 'framer-motion'
import logo from '../assets/gla-logo.png'

const sizes = {
  sm: 'h-8 w-auto max-h-8',
  md: 'h-10 w-auto max-h-10',
  lg: 'h-14 sm:h-16 w-auto max-h-16',
  xl: 'h-20 w-auto max-h-20',
  hero:
    'w-full max-w-[308px] sm:max-w-[360px] md:max-w-[432px] lg:max-w-[504px] xl:max-w-[552px] h-auto',
}

const compactContainers = {
  sm: 'h-8 w-[3.75rem]',
  md: 'h-9 sm:h-10 w-[4.25rem] sm:w-[4.75rem]',
}

const compactImages = {
  sm: 'h-[3.25rem] w-auto min-w-[3.75rem]',
  md: 'h-[3.75rem] sm:h-[4.25rem] w-auto min-w-[4.25rem]',
}

export default function Logo({
  className = 'h-10 w-auto',
  showText = false,
  size = 'md',
  variant = 'default',
}) {
  const isCompact = variant === 'compact'
  const isHero = size === 'hero'
  const resolvedSize = sizes[size] || className

  const image = (
    <motion.img
      src={logo}
      alt="GLA — Gamer Legend Agency"
      className={
        isCompact
          ? `${compactImages[size] || compactImages.md} logo-compact object-cover object-[center_14%]`
          : isHero
            ? `${resolvedSize} hero-logo-real`
            : `${resolvedSize} logo-brand`
      }
      draggable={false}
      loading={isHero ? 'eager' : 'lazy'}
      fetchPriority={isHero ? 'high' : 'auto'}
      whileHover={{ scale: isCompact ? 1.02 : 1.015 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    />
  )

  if (isCompact) {
    return (
      <div
        className={`overflow-hidden flex items-start justify-center shrink-0 ${
          compactContainers[size] || compactContainers.md
        }`}
      >
        {image}
      </div>
    )
  }

  return (
    <div className={`flex items-center justify-center ${isHero ? 'w-full' : ''}`}>
      {image}
      {showText && (
        <span className="font-heading text-sm font-bold tracking-[0.25em] text-gla-gold ml-3">
          GLA
        </span>
      )}
    </div>
  )
}
