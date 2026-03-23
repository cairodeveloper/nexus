import { ArrowRight } from 'lucide-react'

import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'
import { caseStudies } from '../data/caseStudies'

export default function CaseStudies() {
  return (
    <div className="pt-20">
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            tag="Cases"
            title="Prova em produção"
            subtitle="Uma seleção de projetos em que arquitetura, execução e velocidade de iteração viraram impacto mensurável no negócio."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 lg:pb-32 max-w-7xl mx-auto space-y-16 lg:space-y-24">
        {caseStudies.map((c, i) => (
          <ScrollReveal key={c.id} delay={i * 40}>
            <article className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              <div className="lg:col-span-5">
                <span
                  className={
                    c.tagColor === 'secondary' ? 'tag-cyan mb-4 inline-flex' : 'tag mb-4 inline-flex'
                  }
                >
                  {c.tag}
                </span>
                <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">{c.title}</h2>
                <div className="flex flex-wrap gap-4 text-sm text-text-secondary mb-8">
                  <span className="glass px-3 py-1 rounded-lg border border-white/5">{c.client}</span>
                  <span className="glass px-3 py-1 rounded-lg border border-white/5">{c.duration}</span>
                  <span className="glass px-3 py-1 rounded-lg border border-white/5">{c.team}</span>
                </div>
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-secondary mb-2">
                      Desafio
                    </h3>
                    <p className="text-text-secondary leading-relaxed">{c.problem}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-primary mb-2">
                      Solução
                    </h3>
                    <p className="text-text-secondary leading-relaxed">{c.solution}</p>
                  </div>
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-white mb-2">
                      Resultado
                    </h3>
                    <p className="text-white/90 leading-relaxed">{c.result}</p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-[#1E1E2E] bg-surface/60 overflow-hidden shadow-card">
                  <div
                    className={`h-2 bg-gradient-to-r ${
                      c.tagColor === 'secondary'
                        ? 'from-secondary/80 via-primary/40 to-secondary/80'
                        : 'from-primary/80 via-secondary/40 to-primary/80'
                    }`}
                  />
                  <div className="p-8 lg:p-10">
                    <div className="grid sm:grid-cols-3 gap-4 mb-10">
                      {c.metrics.map((m) => (
                        <div
                          key={m.label}
                          className="glass rounded-2xl p-5 border border-white/5 text-center"
                        >
                          <p className="text-2xl font-bold gradient-text">{m.value}</p>
                          <p className="text-xs text-text-secondary mt-2 uppercase tracking-wide">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary mb-3">
                      Stack tecnológica
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {c.tech.map((t) => (
                        <span
                          key={t}
                          className="text-xs font-mono px-3 py-1.5 rounded-lg bg-bg border border-white/10 text-text-secondary"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </ScrollReveal>
        ))}

        <ScrollReveal className="text-center pt-8">
          <h3 className="text-xl font-semibold mb-4">Quer resultados parecidos?</h3>
          <Button to="/contact" variant="primary" size="lg">
            Iniciar uma conversa <ArrowRight className="w-4 h-4" />
          </Button>
        </ScrollReveal>
      </section>
    </div>
  )
}
