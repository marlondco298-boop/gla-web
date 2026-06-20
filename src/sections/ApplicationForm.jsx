import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { GLA_TIKTOK, GLA_WHATSAPP_CONTACT, EXTERNAL_LINK_PROPS } from '../constants/channels'

export default function ApplicationForm() {
  return (
    <section id="aplicar" className="relative section-padding overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none opacity-40"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(123, 47, 255, 0.06) 0%, transparent 55%)',
        }}
      />

      <div className="relative max-w-3xl mx-auto">
        <SectionHeading subtitle="Contacto" title="Únete a GLA" />

        <motion.div
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden cta-premium -mt-2 sm:-mt-4"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="absolute inset-0 bg-gla-dark" />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse at 50% 20%, rgba(123, 47, 255, 0.14) 0%, transparent 65%)',
            }}
          />
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.35), rgba(123, 47, 255, 0.35), transparent)',
            }}
          />
          <div
            className="absolute bottom-0 left-0 right-0 h-px opacity-60"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(123, 47, 255, 0.2), rgba(212, 175, 55, 0.15), transparent)',
            }}
          />

          <div className="relative px-6 sm:px-10 lg:px-14 py-10 sm:py-14 lg:py-16 text-center">
            <div className="inline-flex items-center justify-center p-3 rounded-full bg-gla-purple/10 border border-gla-purple/20 mb-6 sm:mb-7">
              <MessageCircle size={22} className="text-gla-purple-glow" strokeWidth={1.5} />
            </div>

            <h2 className="cta-premium-glow font-heading text-xl sm:text-2xl md:text-3xl font-bold text-white leading-snug mb-5 sm:mb-6 max-w-lg mx-auto">
              ¿Quieres formar parte de GLA?
            </h2>

            <div className="font-body text-sm sm:text-base text-white/55 max-w-md mx-auto leading-relaxed sm:leading-[1.75] space-y-4 mb-8 sm:mb-10">
              <p>Nos gusta conocer personalmente a cada creador.</p>
              <p>
                Si quieres recibir información sobre la comunidad, resolver tus dudas o
                conocer cómo funciona GLA, escríbenos directamente por WhatsApp.
              </p>
              <p className="text-white/45">Estaremos encantados de hablar contigo.</p>
            </div>

            <div
              className="w-12 h-px mx-auto mb-8 sm:mb-9"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), rgba(123, 47, 255, 0.3), transparent)',
              }}
            />

            <div className="flex flex-col items-stretch sm:items-center gap-3.5 sm:gap-4">
              <Button
                href={GLA_WHATSAPP_CONTACT}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[300px] text-base"
                {...EXTERNAL_LINK_PROPS}
              >
                💬 Hablar con GLA por WhatsApp
              </Button>
              <Button
                href={GLA_TIKTOK}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[260px]"
                {...EXTERNAL_LINK_PROPS}
              >
                🎵 Ver TikTok Oficial
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
