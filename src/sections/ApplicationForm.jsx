import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, MessageCircle } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import Button from '../components/Button'
import { FormField, FormInput, FormSelect, FormTextarea } from '../components/FormField'
import {
  GLA_TIKTOK,
  GLA_WHATSAPP_CONTACT,
  EXTERNAL_LINK_PROPS,
} from '../constants/channels'

const initialForm = {
  fullName: '',
  tiktokUser: '',
  country: '',
  contentType: '',
  followers: '',
  motivation: '',
}

const contentTypes = [
  { value: '', label: 'Selecciona una opción' },
  { value: 'batallas', label: 'Batallas TikTok Live' },
  { value: 'gaming', label: 'Gaming' },
  { value: 'streaming', label: 'Streaming general' },
  { value: 'entretenimiento', label: 'Entretenimiento' },
  { value: 'otro', label: 'Otro' },
]

const followerRanges = [
  { value: '', label: 'Selecciona un rango' },
  { value: '0-500', label: '0 – 500' },
  { value: '500-2000', label: '500 – 2.000' },
  { value: '2000-10000', label: '2.000 – 10.000' },
  { value: '10000-50000', label: '10.000 – 50.000' },
  { value: '50000+', label: '50.000+' },
]

export default function ApplicationForm() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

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

        <p className="font-body text-sm sm:text-base text-white/55 text-center max-w-xl mx-auto leading-relaxed -mt-8 sm:-mt-10 mb-8 sm:mb-10">
          Si quieres crecer como creador, conocer nuevas personas y formar parte de una
          comunidad que te acompañe en el proceso, nos encantaría conocerte.
        </p>

        {/* Contacto directo — acción principal */}
        <motion.div
          className="relative rounded-2xl sm:rounded-3xl overflow-hidden cta-premium mb-10 sm:mb-12"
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
                'radial-gradient(ellipse at 50% 0%, rgba(123, 47, 255, 0.12) 0%, transparent 65%)',
            }}
          />
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background:
                'linear-gradient(90deg, transparent, rgba(212, 175, 55, 0.3), rgba(123, 47, 255, 0.3), transparent)',
            }}
          />

          <div className="relative px-5 sm:px-8 lg:px-10 py-8 sm:py-10 text-center">
            <div className="inline-flex items-center justify-center p-2.5 rounded-full bg-gla-purple/10 border border-gla-purple/20 mb-4 sm:mb-5">
              <MessageCircle size={20} className="text-gla-purple-glow" strokeWidth={1.5} />
            </div>
            <p className="font-body text-sm sm:text-base text-white/60 max-w-md mx-auto leading-relaxed mb-6 sm:mb-7">
              Escríbenos por WhatsApp y conversemos directamente. Es la forma más rápida de
              unirte a la comunidad.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 sm:gap-3.5">
              <Button
                href={GLA_WHATSAPP_CONTACT}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[280px]"
                {...EXTERNAL_LINK_PROPS}
              >
                Hablar con GLA por WhatsApp
              </Button>
              <Button
                href={GLA_TIKTOK}
                variant="secondary"
                size="lg"
                className="w-full sm:w-auto sm:min-w-[220px]"
                {...EXTERNAL_LINK_PROPS}
              >
                Ver TikTok Oficial
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Formulario — opción secundaria */}
        <div className="mb-6 sm:mb-8">
          <div className="premium-separator mb-5 sm:mb-6">
            <span className="premium-separator-dot" />
          </div>
          <p className="font-heading text-[10px] sm:text-xs tracking-[0.3em] uppercase text-white/30 text-center">
            O envía tu solicitud por formulario
          </p>
        </div>

        <motion.div
          className="rounded-2xl sm:rounded-3xl p-5 sm:p-6 lg:p-8 border border-white/[0.05] bg-gla-dark/25"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                className="flex flex-col items-center text-center py-8 sm:py-10 px-4"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="mb-4 p-3 rounded-full bg-gla-purple/10 border border-gla-purple/20">
                  <CheckCircle2 size={28} className="text-gla-purple-glow" strokeWidth={1.5} />
                </div>
                <p className="font-heading text-base sm:text-lg text-white font-semibold mb-2 tracking-wide">
                  ¡Solicitud enviada!
                </p>
                <p className="font-body text-sm text-white/50 max-w-sm leading-relaxed">
                  Gracias por tu interés. Hemos recibido tu solicitud.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="flex flex-col gap-4 sm:gap-5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  <FormField label="Nombre completo" htmlFor="fullName">
                    <FormInput
                      id="fullName"
                      name="fullName"
                      type="text"
                      placeholder="Tu nombre completo"
                      value={form.fullName}
                      onChange={handleChange}
                      required
                      autoComplete="name"
                    />
                  </FormField>

                  <FormField label="Usuario de TikTok" htmlFor="tiktokUser">
                    <FormInput
                      id="tiktokUser"
                      name="tiktokUser"
                      type="text"
                      placeholder="@tuusuario"
                      value={form.tiktokUser}
                      onChange={handleChange}
                      required
                    />
                  </FormField>

                  <FormField label="País" htmlFor="country">
                    <FormInput
                      id="country"
                      name="country"
                      type="text"
                      placeholder="Tu país"
                      value={form.country}
                      onChange={handleChange}
                      required
                      autoComplete="country-name"
                    />
                  </FormField>

                  <FormField label="Seguidores aproximados" htmlFor="followers">
                    <FormSelect
                      id="followers"
                      name="followers"
                      value={form.followers}
                      onChange={handleChange}
                      required
                    >
                      {followerRanges.map((opt) => (
                        <option
                          key={opt.value || 'placeholder'}
                          value={opt.value}
                          hidden={!opt.value}
                        >
                          {opt.label}
                        </option>
                      ))}
                    </FormSelect>
                  </FormField>
                </div>

                <FormField label="Tipo de contenido" htmlFor="contentType">
                  <FormSelect
                    id="contentType"
                    name="contentType"
                    value={form.contentType}
                    onChange={handleChange}
                    required
                  >
                    {contentTypes.map((opt) => (
                      <option
                        key={opt.value || 'placeholder'}
                        value={opt.value}
                        hidden={!opt.value}
                      >
                        {opt.label}
                      </option>
                    ))}
                  </FormSelect>
                </FormField>

                <FormField
                  label="¿Por qué te gustaría formar parte de GLA?"
                  htmlFor="motivation"
                >
                  <FormTextarea
                    id="motivation"
                    name="motivation"
                    placeholder="Cuéntanos un poco sobre ti y por qué quieres unirte..."
                    value={form.motivation}
                    onChange={handleChange}
                    required
                  />
                </FormField>

                <div className="pt-1">
                  <Button
                    type="submit"
                    variant="secondary"
                    size="md"
                    className="w-full sm:w-auto sm:min-w-[200px]"
                  >
                    Enviar solicitud
                  </Button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
