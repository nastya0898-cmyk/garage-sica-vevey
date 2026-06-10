import { stats } from '@/data/stats'
import AnimatedCounter from '@/components/animations/AnimatedCounter'
import ScrollReveal from '@/components/animations/ScrollReveal'
import FadeIn from '@/components/animations/FadeIn'

export default function StatsSection() {
  return (
    <section className="relative py-24 bg-black overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-gray-800" />
      <div className="absolute bottom-0 inset-x-0 h-px bg-gray-800" />
      <div className="absolute inset-0 grid-lines opacity-60 pointer-events-none" />

      <div className="container-custom relative">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 xl:gap-20 items-center">

          <div className="lg:col-span-2">
            <ScrollReveal variant="slide-right">
              <span className="eyebrow">En chiffres</span>
              <h2 className="section-title mt-4 mb-6">
                20 ans de<br />
                <span className="text-accent">passion</span>
              </h2>
              <p className="section-subtitle">
                Depuis notre fondation, nous avons maintenu un engagement inébranlable envers la qualité et la satisfaction de nos clients.
              </p>
              <div className="w-16 h-0.5 bg-accent mt-8" />
            </ScrollReveal>
          </div>

          <div className="lg:col-span-3 grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <FadeIn key={stat.id} delay={i * 0.1}
                className="bg-black border border-orange p-8 group hover:shadow-glow-orange hover:-translate-y-1 transition-all duration-300 cursor-default">
                <div className="mb-3">
                  <AnimatedCounter
                    end={stat.value}
                    suffix={stat.suffix}
                    className="font-display font-bold text-5xl md:text-6xl text-white"
                  />
                </div>
                <p className="font-display font-bold text-gray-200 text-lg mb-1 uppercase tracking-wide">
                  {stat.label}
                </p>
                <p className="text-gray-500 text-sm font-body">
                  {stat.description}
                </p>
                <div className="w-8 h-0.5 bg-accent mt-4 transition-all duration-300 group-hover:w-14" />
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
