import { motion } from 'framer-motion'
import { ChevronDown } from 'lucide-react'
import Logo from '../components/Logo'
import Button from '../components/Button'
import Particles from '../components/Particles'
import { GLA_TIKTOK, GLA_WHATSAPP, EXTERNAL_LINK_PROPS } from '../constants/channels'

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.18 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-svh flex items-center justify-center overflow-hidden"
    >
      {/* Base */}
      <div className="absolute inset-0 bg-gla-bg" />

      {/* Deep ambient glow — center */}
      <div
        className="absolute top-[40%] left-1/2 hero-ambient-glow w-[480px] h-[480px] sm:w-[680px] sm:h-[680px] lg:w-[860px] lg:h-[860px] rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(123, 47, 255, 0.14) 0%, rgba(168, 85, 247, 0.05) 38%, transparent 68%)',
        }}
      />

      {/* Secondary glow — upper */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-5xl h-[45%] pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(123, 47, 255, 0.06) 0%, transparent 55%)',
        }}
      />

      {/* Gold accent — luxury depth */}
      <div
        className="absolute top-[36%] left-1/2 -translate-x-1/2 w-[280px] h-[180px] sm:w-[380px] sm:h-[220px] pointer-events-none opacity-35"
        style={{
          background:
            'radial-gradient(ellipse, rgba(212, 175, 55, 0.05) 0%, transparent 72%)',
        }}
      />

      {/* Cinematic floor shadow */}
      <div
        className="absolute top-[58%] left-1/2 -translate-x-1/2 w-[60%] max-w-xl h-[120px] pointer-events-none opacity-50"
        style={{
          background:
            'radial-gradient(ellipse, rgba(0, 0, 0, 0.6) 0%, transparent 70%)',
        }}
      />

      {/* Light fog layers */}
      <div
        className="hero-fog absolute bottom-0 left-0 right-0 h-[40%] pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(5, 5, 5, 0.92) 0%, rgba(5, 5, 5, 0.35) 45%, transparent 100%)',
        }}
      />
      <div
        className="hero-fog absolute top-0 left-0 right-0 h-[22%] pointer-events-none opacity-50"
        style={{
          background:
            'linear-gradient(to bottom, rgba(5, 5, 5, 0.55) 0%, transparent 100%)',
          animationDelay: '-10s',
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.12) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse at 50% 42%, black 18%, transparent 68%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 42%, black 18%, transparent 68%)',
        }}
      />

      {/* Horizontal light streak */}
      <div
        className="absolute top-[40%] left-0 right-0 h-px pointer-events-none opacity-15"
        style={{
          background:
            'linear-gradient(90deg, transparent 8%, rgba(123, 47, 255, 0.25) 50%, transparent 92%)',
        }}
      />

      {/* Side framing — cinematic edges */}
      <div
        className="absolute inset-y-0 left-0 w-[18%] max-w-[200px] pointer-events-none opacity-60"
        style={{
          background:
            'linear-gradient(to right, rgba(5, 5, 5, 0.7) 0%, transparent 100%)',
        }}
      />
      <div
        className="absolute inset-y-0 right-0 w-[18%] max-w-[200px] pointer-events-none opacity-60"
        style={{
          background:
            'linear-gradient(to left, rgba(5, 5, 5, 0.7) 0%, transparent 100%)',
        }}
      />

      {/* Content spotlight — subtle contrast lift */}
      <div
        className="absolute top-[32%] left-1/2 -translate-x-1/2 w-[90%] max-w-2xl h-[55%] pointer-events-none opacity-70"
        style={{
          background:
            'radial-gradient(ellipse at 50% 30%, rgba(255, 255, 255, 0.025) 0%, transparent 65%)',
        }}
      />

      <Particles count={48} />

      {/* Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-gla-bg/25 via-transparent to-gla-bg pointer-events-none" />
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at center, transparent 42%, rgba(5, 5, 5, 0.55) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-5xl mx-auto px-5 sm:px-8 text-center pt-[52px] sm:pt-[58px] pb-12 sm:pb-14">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center"
        >
          {/* Logo — protagonista */}
          <motion.div variants={itemVariants} className="mb-2 sm:mb-2.5 md:mb-3 w-full">
            <div className="relative flex items-center justify-center w-full max-w-[580px] mx-auto hero-logo-frame">
              <div className="absolute w-[108%] h-[115%] hero-logo-backdrop pointer-events-none" />
              <div
                className="absolute w-[105%] h-[105%] blur-[36px] sm:blur-[52px] opacity-32 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle, rgba(123, 47, 255, 0.2) 0%, rgba(168, 85, 247, 0.06) 55%, transparent 76%)',
                }}
              />
              <div
                className="absolute w-[75%] h-[45%] top-[8%] pointer-events-none opacity-28"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 0%, rgba(212, 175, 55, 0.09) 0%, transparent 72%)',
                }}
              />
              <Logo size="hero" />
            </div>
          </motion.div>

          {/* Eyebrow */}
          <motion.p
            variants={itemVariants}
            className="font-heading text-[10px] sm:text-[11px] tracking-[0.42em] sm:tracking-[0.48em] uppercase text-gla-purple-glow/80 mb-2 sm:mb-2.5 hero-content-lift"
          >
            Gamer Legend Agency
          </motion.p>

          {/* Main title — branding intacto */}
          <motion.h1
            variants={itemVariants}
            className="hero-title-glow font-heading font-black tracking-tight leading-[1.06] mb-2 sm:mb-2.5 text-balance max-w-4xl"
          >
            <span className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-[4.5rem] text-gradient-gold">
              GLA
            </span>
            <span className="text-white/20 mx-1.5 sm:mx-2.5 font-light text-3xl sm:text-4xl md:text-5xl lg:text-6xl">
              —
            </span>
            <span className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-[2.5rem] text-white font-bold">
              Gamer Legend Agency
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            variants={itemVariants}
            className="font-heading text-[15px] sm:text-lg md:text-xl lg:text-[1.4rem] text-gla-purple-glow font-semibold tracking-[0.1em] sm:tracking-[0.14em] mb-2.5 sm:mb-3 hero-content-lift"
          >
            Dominamos el juego
          </motion.p>

          {/* Divider */}
          <motion.div
            variants={itemVariants}
            className="w-10 sm:w-14 h-px mb-3 sm:mb-3.5"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.25) 30%, rgba(123, 47, 255, 0.35) 70%, transparent)',
            }}
          />

          {/* Subtext */}
          <motion.p
            variants={itemVariants}
            className="font-body text-[13px] sm:text-[15px] md:text-base text-white/58 max-w-[340px] sm:max-w-md mx-auto leading-[1.65] sm:leading-[1.7] tracking-[0.01em] mb-6 sm:mb-8 px-1 hero-content-lift"
          >
            Una comunidad de creadores de TikTok Live que se apoya, aprende y crece junta.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-3.5 w-full sm:w-auto mt-1 sm:mt-2 pt-1"
          >
            <Button
              href="#aplicar"
              variant="primary"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[220px]"
            >
              Únete a GLA
            </Button>
            <Button
              href="#talentos"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto sm:min-w-[200px]"
            >
              Ver talentos
            </Button>
          </motion.div>

          {/* Canales oficiales — acceso discreto */}
          <motion.div
            variants={itemVariants}
            className="flex items-center justify-center gap-3 sm:gap-4 mt-4 sm:mt-5"
          >
            <a
              href={GLA_TIKTOK}
              {...EXTERNAL_LINK_PROPS}
              className="font-body text-[11px] sm:text-xs text-white/30 hover:text-gla-purple-glow/75 transition-colors duration-500 tracking-wide"
            >
              TikTok
            </a>
            <span className="text-white/15 text-xs select-none" aria-hidden="true">
              ·
            </span>
            <a
              href={GLA_WHATSAPP}
              {...EXTERNAL_LINK_PROPS}
              className="font-body text-[11px] sm:text-xs text-white/30 hover:text-gla-purple-glow/75 transition-colors duration-500 tracking-wide"
            >
              WhatsApp
            </a>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#que-hacemos"
        className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2 text-white/20 hover:text-gla-purple-glow/60 transition-colors duration-700"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.3, duration: 0.8 }}
        aria-label="Scroll hacia abajo"
      >
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={22} strokeWidth={1.5} />
        </motion.div>
      </motion.a>
    </section>
  )
}
