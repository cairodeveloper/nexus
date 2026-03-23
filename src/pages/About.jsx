import { Target, Eye, Heart } from 'lucide-react'

import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'

const pillars = [
  {
    icon: Target,
    title: 'Missão',
    body: 'Ajudar times ambiciosos a entregar software confiável mais rápido — sem abrir mão de qualidade, segurança ou clareza para stakeholders.',
  },
  {
    icon: Eye,
    title: 'Visão',
    body: 'Um mundo em que toda empresa, independente do porte, tenha acesso ao mesmo nível de engenharia e craft de produto antes reservado à big tech.',
  },
  {
    icon: Heart,
    title: 'Valores',
    body: 'Donos do resultado, transparência e honestidade intelectual. Debatemos com respeito, documentamos decisões e tratamos seu roadmap como se fosse o nosso.',
  },
]

export default function About() {
  return (
    <div className="pt-20">
      <section className="section-padding relative overflow-hidden">
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="relative max-w-4xl mx-auto text-center">
          <SectionHeader
            tag="Sobre a NEXUS"
            title="Nascida no espaço entre agências e big tech"
            subtitle="Criamos a NEXUS depois de anos em startups em alta velocidade — frustrados com fornecedores que otimizavam fatura, não resultado. Hoje operamos como um time de produto embutido: enxuto, sênior e obcecado por entregar."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 max-w-3xl mx-auto">
        <ScrollReveal>
          <div className="prose prose-invert prose-lg max-w-none">
            <p className="text-text-secondary leading-relaxed text-lg mb-6">
              A NEXUS foi fundada em 2021 em São Paulo. O que começou como um coletivo de duas pessoas
              virou um estúdio multidisciplinar — ainda propositalmente compacto, para que cada cliente
              fale direto com quem faz o trabalho.
            </p>
            <p className="text-text-secondary leading-relaxed text-lg mb-6">
              Aceitamos um número limitado de projetos por trimestre. Esse limite mantém o padrão alto
              e o time focado. Seja para validar um produto novo, modernizar um legado ou automatizar
              operações em escala, trazemos o mesmo rigor: arquitetura clara, sistemas observáveis e
              experiências que parecem inevitáveis.
            </p>
            <p className="text-text-secondary leading-relaxed text-lg">
              Sem camadas inchadas de conta. Sem troca de equipe na reta final. Só builders experientes
              que já entregaram sob pressão real — e querem fazer de novo com você.
            </p>
          </div>
        </ScrollReveal>
      </section>

      <section className="section-padding border-t border-[#1E1E2E] bg-[#08080C]">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Missão, visão e valores</h2>
            <p className="mt-4 text-text-secondary max-w-xl mx-auto">
              Os princípios que guiam como contratamos, como nos comunicamos e como decidimos o que
              construir em seguida.
            </p>
          </ScrollReveal>

          <div className="grid md:grid-cols-3 gap-8">
            {pillars.map((p, i) => {
              const Icon = p.icon
              return (
                <ScrollReveal key={p.title} delay={i * 80}>
                  <div className="h-full glass rounded-3xl p-8 border border-white/5 hover:border-primary/25 transition-colors duration-300">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                      <Icon className="w-6 h-6" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-xl font-semibold mb-4">{p.title}</h3>
                    <p className="text-text-secondary leading-relaxed">{p.body}</p>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>

          <ScrollReveal className="flex justify-center mt-16">
            <Button to="/contact" variant="primary" size="lg">
              Trabalhar conosco
            </Button>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
