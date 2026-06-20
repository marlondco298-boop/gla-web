import { Video, Heart, Users, Sparkles } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'

const categories = [
  {
    icon: Video,
    title: 'Apoyamos a creadores',
    description:
      'GLA nació para apoyar a creadores de TikTok Live que quieren crecer, aprender y alcanzar nuevas metas.',
  },
  {
    icon: Heart,
    title: 'Entendemos el camino',
    description:
      'Sabemos que este camino no siempre es fácil. Hay días donde los resultados no llegan, las dudas aparecen y la motivación baja.',
  },
  {
    icon: Users,
    title: 'Comunidad real',
    description:
      'Por eso construimos una comunidad donde los creadores pueden compartir experiencias, apoyarse entre sí y seguir avanzando juntos.',
  },
  {
    icon: Sparkles,
    title: 'Crecemos juntos',
    description:
      'Aquí celebramos los logros, aprendemos de los errores y disfrutamos el proceso de crecer como creadores. Porque creemos que nadie debería recorrer este camino solo.',
  },
]

export default function WhatWeDo() {
  return (
    <section id="que-hacemos" className="relative section-padding">
      <div className="max-w-7xl mx-auto">
        <SectionHeading subtitle="Comunidad" title="¿Qué es GLA?" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
          {categories.map((cat, i) => (
            <GlassCard key={cat.title} delay={i * 0.1}>
              <div className="flex flex-col h-full">
                <div className="mb-5 p-3 w-fit rounded-xl bg-gla-purple/10 border border-gla-purple/20">
                  <cat.icon size={24} className="text-gla-purple-glow" strokeWidth={1.5} />
                </div>
                <h3 className="font-heading text-lg font-semibold text-white mb-3 tracking-wide">
                  {cat.title}
                </h3>
                <p className="font-body text-sm text-white/50 leading-relaxed flex-1">
                  {cat.description}
                </p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
