import { ArrowRight, Check, Code2, Globe, Smartphone, Zap } from 'lucide-react'

import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'
import { services } from '../data/services'

const serviceIcons = { Code2, Globe, Smartphone, Zap }

function ServiceIcon({ name }) {
  const Icon = serviceIcons[name] || Code2
  return <Icon className="w-7 h-7" strokeWidth={1.5} />
}

export default function Services() {
  return (
    <div className="pt-20">
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none opacity-50" />
        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            tag="Serviços"
            title="Software feito para como o seu negócio realmente funciona"
            subtitle="Produto voltado ao cliente, ferramentas internas ou automação em todo o stack — nos integramos ao seu time e entregamos resultados prontos para produção."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 lg:pb-32 max-w-7xl mx-auto">
        <div className="space-y-12 lg:space-y-20">
          {services.map((s, i) => (
            <ScrollReveal key={s.id} delay={i * 60}>
              <article
                className={`grid lg:grid-cols-2 gap-10 lg:gap-16 items-start rounded-3xl border border-[#1E1E2E] bg-surface/40 p-8 lg:p-12 ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div
                    className={`inline-flex w-14 h-14 rounded-2xl items-center justify-center mb-6 ${
                      s.color === 'secondary' ? 'bg-secondary/10 text-secondary' : 'bg-primary/10 text-primary'
                    }`}
                  >
                    <ServiceIcon name={s.icon} />
                  </div>
                  <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">{s.title}</h2>
                  <p className="text-text-secondary leading-relaxed text-lg mb-6">{s.description}</p>
                  <Button to="/contact" variant="primary">
                    Falar sobre este serviço <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
                <ul className={`space-y-4 ${i % 2 === 1 ? 'lg:order-1' : ''}`}>
                  {s.features.map((f) => (
                    <li
                      key={f}
                      className="flex gap-3 text-text-secondary glass rounded-xl px-4 py-3 border border-white/5"
                    >
                      <span
                        className={`mt-0.5 shrink-0 w-5 h-5 rounded-full flex items-center justify-center ${
                          s.color === 'secondary' ? 'bg-secondary/15 text-secondary' : 'bg-primary/15 text-primary'
                        }`}
                      >
                        <Check className="w-3 h-3" strokeWidth={3} />
                      </span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-20 text-center glass rounded-3xl p-10 lg:p-14 border border-primary/20">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">Não sabe por onde começar?</h3>
          <p className="text-text-secondary max-w-xl mx-auto mb-8">
            Agende uma conversa de descoberta. Mapeamos prioridades e sugerimos um roadmap pragmático
            — sem enrolação e sem pressão de venda.
          </p>
          <Button to="/contact" variant="secondary" size="lg">
            Falar com a NEXUS
          </Button>
        </ScrollReveal>
      </section>
    </div>
  )
}
