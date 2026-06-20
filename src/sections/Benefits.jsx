import {
  Handshake,
  BookOpen,
  Target,
  Calendar,
  Crown,
  Rocket,
} from 'lucide-react'
import { motion } from 'framer-motion'
import SectionHeading from '../components/SectionHeading'

const benefits = [
  {
    icon: Handshake,
    title: 'No estás solo',
    description:
      'Siempre habrá personas dispuestas a escucharte, ayudarte y acompañarte en tu crecimiento.',
  },
  {
    icon: BookOpen,
    title: 'Aprendemos juntos',
    description:
      'Compartimos experiencias, estrategias y consejos para ayudarte a mejorar tus directos y tu comunidad.',
  },
  {
    icon: Target,
    title: 'Sigue avanzando',
    description:
      'Cada creador tiene un camino diferente. Nuestro objetivo es ayudarte a dar el siguiente paso.',
  },
  {
    icon: Calendar,
    title: 'Eventos y actividades',
    description:
      'Participa en retos, dinámicas y encuentros donde podrás aprender, divertirte y ganar incentivos.',
  },
  {
    icon: Crown,
    title: 'Reconocemos tu esfuerzo',
    description:
      'Valoramos la constancia, el compromiso y el crecimiento de cada creador.',
  },
  {
    icon: Rocket,
    title: 'Más oportunidades para crecer',
    description:
      'Queremos ayudarte a desarrollar tu potencial y alcanzar nuevas metas dentro de TikTok Live.',
  },
]

export default function Benefits() {
  return (
    <section id="beneficios" className="relative section-padding bg-gla-dark/30">
      <div
        className="absolute inset-0 opacity-50 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 0%, rgba(123, 47, 255, 0.06) 0%, transparent 60%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto">
        <SectionHeading subtitle="Beneficios" title="¿Por qué unirte a GLA?" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={benefit.title}
              className="group relative p-6 sm:p-8 rounded-2xl border border-white/5 bg-gla-dark/40 hover:border-gla-purple/20 transition-all duration-500"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -3 }}
            >
              <div
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, rgba(123, 47, 255, 0.08) 0%, transparent 70%)',
                }}
              />

              <div className="relative">
                <benefit.icon
                  size={22}
                  className="text-gla-gold mb-4"
                  strokeWidth={1.5}
                />
                <h3 className="font-heading text-base font-semibold text-white mb-2 tracking-wide">
                  {benefit.title}
                </h3>
                <p className="font-body text-sm text-white/45 leading-relaxed">
                  {benefit.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
