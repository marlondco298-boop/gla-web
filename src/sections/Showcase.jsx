import { motion } from 'framer-motion'
import { User } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const placeholders = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  index: String(i + 1).padStart(2, '0'),
}))

export default function Showcase() {
  return (
    <section id="talentos" className="relative section-padding">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at 50% 100%, rgba(123, 47, 255, 0.04) 0%, transparent 50%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading subtitle="Showcase" title="Nuestros talentos" />

        <div className="grid grid-cols-2 md:grid-cols-3 gap-5 sm:gap-6 lg:gap-7">
          {placeholders.map((talent, i) => (
            <motion.div
              key={talent.id}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden roster-card transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.07 }}
              whileHover={{ y: -3 }}
            >
              {/* Background gradient */}
              <div
                className="absolute inset-0 transition-opacity duration-700 group-hover:opacity-90"
                style={{
                  background:
                    'linear-gradient(165deg, #121212 0%, #161616 35%, rgba(123, 47, 255, 0.06) 100%)',
                }}
              />

              {/* Top sheen */}
              <div
                className="absolute inset-x-0 top-0 h-1/3 pointer-events-none opacity-60"
                style={{
                  background:
                    'linear-gradient(to bottom, rgba(255,255,255,0.03) 0%, transparent 100%)',
                }}
              />

              {/* Grid overlay */}
              <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
                  backgroundSize: '20px 20px',
                }}
              />

              {/* Hover glow */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700"
                style={{
                  background:
                    'radial-gradient(circle at 50% 75%, rgba(123, 47, 255, 0.12) 0%, transparent 55%)',
                }}
              />

              {/* Roster index */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10">
                <span className="font-heading text-[10px] sm:text-xs tracking-[0.2em] text-gla-gold/50 group-hover:text-gla-gold/70 transition-colors duration-500">
                  {talent.index}
                </span>
              </div>

              {/* GLA roster badge */}
              <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10">
                <span className="font-heading text-[8px] sm:text-[9px] tracking-[0.25em] uppercase text-white/20 group-hover:text-white/35 transition-colors duration-500">
                  GLA
                </span>
              </div>

              {/* Avatar area */}
              <div className="relative h-full flex flex-col items-center justify-center px-4 pb-14 sm:pb-16">
                <div className="w-[4.5rem] h-[4.5rem] sm:w-20 sm:h-20 rounded-full glass flex items-center justify-center mb-3 sm:mb-4 border border-white/[0.06] group-hover:border-gla-purple/25 transition-all duration-700 shadow-[0_4px_20px_rgba(0,0,0,0.3)]">
                  <User
                    size={26}
                    strokeWidth={1.25}
                    className="text-white/15 group-hover:text-gla-purple-glow/50 transition-colors duration-700"
                  />
                </div>
                <p className="font-heading text-[10px] sm:text-xs tracking-[0.22em] uppercase text-white/25 group-hover:text-white/50 transition-colors duration-700">
                  Próximamente
                </p>
              </div>

              {/* Roster footer bar */}
              <div className="absolute bottom-0 inset-x-0 px-3 sm:px-4 py-3 sm:py-3.5 border-t border-white/[0.05] bg-black/30 backdrop-blur-sm">
                <div className="flex items-center justify-between">
                  <span className="font-body text-[10px] sm:text-[11px] text-white/30 group-hover:text-white/45 transition-colors duration-500">
                    Roster GLA
                  </span>
                  <span className="w-1.5 h-1.5 rounded-full bg-gla-purple/30 group-hover:bg-gla-purple/60 transition-colors duration-500" />
                </div>
              </div>

              {/* Bottom accent */}
              <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gla-purple/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
