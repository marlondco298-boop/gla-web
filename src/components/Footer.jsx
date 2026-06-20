import { ExternalLink } from 'lucide-react'
import Logo from './Logo'
import { GLA_TIKTOK, GLA_WHATSAPP, EXTERNAL_LINK_PROPS } from '../constants/channels'

const quickLinks = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué hacemos', href: '#que-hacemos' },
  { label: 'Beneficios', href: '#beneficios' },
  { label: 'Talentos', href: '#talentos' },
  { label: 'Aplicar', href: '#aplicar' },
]

const officialChannels = [
  { label: 'TikTok Oficial', href: GLA_TIKTOK },
  { label: 'WhatsApp Oficial', href: GLA_WHATSAPP },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/5 bg-gla-dark/50">
      <div className="section-padding max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          <div className="flex flex-col items-center md:items-start gap-4">
            <Logo size="lg" />
            <p className="font-body text-sm text-white/50 text-center md:text-left max-w-xs leading-relaxed">
              Gamer Legend Agency — Una comunidad de creadores que se apoyan, aprenden y crecen juntos en TikTok Live.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="font-heading text-xs tracking-[0.25em] uppercase text-gla-gold">
              Links
            </h3>
            <ul className="flex flex-col items-center md:items-start gap-2">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-white/50 hover:text-white transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col items-center md:items-start gap-4">
            <h3 className="font-heading text-xs tracking-[0.25em] uppercase text-gla-gold">
              Canales oficiales
            </h3>
            <ul className="flex flex-col items-center md:items-start gap-2">
              {officialChannels.map((channel) => (
                <li key={channel.label}>
                  <a
                    href={channel.href}
                    {...EXTERNAL_LINK_PROPS}
                    className="group inline-flex items-center gap-1.5 font-body text-sm text-white/50 hover:text-gla-purple-glow transition-colors duration-300"
                  >
                    {channel.label}
                    <ExternalLink
                      size={12}
                      className="opacity-0 group-hover:opacity-60 transition-opacity duration-300"
                      strokeWidth={1.5}
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-white/30 tracking-wide">
            © {year} GLA — Gamer Legend Agency. Todos los derechos reservados.
          </p>
          <p className="font-heading text-xs tracking-[0.2em] text-gla-purple/60">
            DOMINAMOS EL JUEGO
          </p>
        </div>
      </div>
    </footer>
  )
}
