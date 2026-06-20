import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from '../components/Button'

export default function CTA() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-50"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, rgba(123, 47, 255, 0.05) 0%, transparent 60%)',
        }}
      />

      <div className="max-w-5xl mx-auto">
        <motion.div
          className="relative rounded-3xl overflow-hidden cta-premium"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Background */}
          <div className="absolute inset-0 bg-gla-dark" />

          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse at 50% 40%, rgba(123, 47, 255, 0.14) 0%, rgba(168, 85, 247, 0.04) 45%, transparent 72%)',
            }}
          />

          {/* Top sheen */}
          <div
            className="absolute inset-x-0 top-0 h-1/2 pointer-events-none"
            style={{
              background:
                'linear-gradient(to bottom, rgba(255,255,255,0.025) 0%, transparent 100%)',
            }}
          />

          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.35), rgba(123, 47, 255, 0.35), transparent)',
            }}
          />

          {/* Bottom accent line */}
          <div
            className="absolute bottom-0 left-0 right-0 h-px opacity-60"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(123, 47, 255, 0.2), rgba(212, 175, 55, 0.15), transparent)',
            }}
          />

          <div className="relative px-6 sm:px-12 lg:px-20 py-16 sm:py-20 lg:py-28 text-center">
            <motion.p
              className="font-heading text-[10px] sm:text-xs tracking-[0.38em] uppercase text-gla-gold/80 mb-5 sm:mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Comunidad GLA
            </motion.p>

            <h2 className="cta-premium-glow font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-white leading-[1.15] mb-5 sm:mb-6 max-w-2xl mx-auto">
              ¿Te gustaría formar parte de GLA?
            </h2>

            <p className="font-body text-sm sm:text-base text-white/55 max-w-lg mx-auto leading-relaxed mb-3 sm:mb-4">
              Si te apasiona crear contenido, hacer directos y seguir creciendo, nos encantaría conocerte.
            </p>

            <p className="font-body text-sm sm:text-base text-white/45 max-w-md mx-auto leading-relaxed mb-8 sm:mb-10">
              Tu próxima oportunidad podría comenzar aquí.
            </p>

            <div
              className="w-12 h-px mx-auto mb-8 sm:mb-10"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), rgba(123, 47, 255, 0.3), transparent)',
              }}
            />

            <Button
              href="#aplicar"
              variant="gold"
              size="lg"
              className="group sm:min-w-[240px] shadow-[0_4px_32px_rgba(212,175,55,0.2)]"
            >
              Aplicar a GLA
              <ArrowRight
                size={18}
                className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1.5"
              />
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
