import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import Logo from './Logo'
import Button from './Button'
import { GLA_TIKTOK, EXTERNAL_LINK_PROPS } from '../constants/channels'

const navLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué hacemos', href: '#que-hacemos' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Talentos', href: '#talentos' },
  { label: 'Aplicar', href: '#aplicar' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = () => setMobileOpen(false)

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          scrolled ? 'glass-nav-scrolled py-2.5' : 'glass-nav py-3 sm:py-3.5'
        }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <nav className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-16 flex items-center justify-between">
          <a href="#inicio" aria-label="GLA — Inicio" className="relative z-10">
            <Logo size="md" variant="compact" />
          </a>

          <ul className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="group relative font-body text-[13px] text-white/55 hover:text-white/95 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] tracking-wide px-4 py-2"
                >
                  {link.label}
                  <span className="absolute bottom-1.5 left-4 right-4 h-px bg-gradient-to-r from-gla-purple-glow/80 to-gla-gold/40 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] origin-left" />
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden lg:flex items-center gap-2.5">
            <Button
              href={GLA_TIKTOK}
              variant="secondary"
              size="sm"
              {...EXTERNAL_LINK_PROPS}
            >
              TikTok
            </Button>
            <Button href="#aplicar" variant="primary" size="sm">
              Únete a GLA
            </Button>
          </div>

          <button
            type="button"
            className="lg:hidden relative z-10 p-2 text-white/70 hover:text-white transition-colors"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
          >
            {mobileOpen ? <X size={22} strokeWidth={1.5} /> : <Menu size={22} strokeWidth={1.5} />}
          </button>
        </nav>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0 bg-gla-bg/95 backdrop-blur-2xl"
              onClick={() => setMobileOpen(false)}
            />
            <motion.nav
              className="relative flex flex-col items-center justify-center h-full gap-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3, delay: 0.1 }}
            >
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="font-heading text-xl tracking-wider text-white/90 hover:text-gla-purple-glow transition-colors"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <Button
                href={GLA_TIKTOK}
                variant="secondary"
                size="md"
                onClick={handleNavClick}
                {...EXTERNAL_LINK_PROPS}
              >
                TikTok
              </Button>
              <Button href="#aplicar" variant="primary" size="md" onClick={handleNavClick}>
                Únete a GLA
              </Button>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
