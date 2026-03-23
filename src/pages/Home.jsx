import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import {
  ArrowRight,
  Sparkles,
  Quote,
  Code2,
  Globe,
  Smartphone,
  Zap,
} from 'lucide-react'

import ParticleBackground from '../components/ParticleBackground'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'
import { services } from '../data/services'
import { caseStudies } from '../data/caseStudies'
import { testimonials } from '../data/testimonials'
import { techStack } from '../data/techStack'

const featured = caseStudies[0]

const serviceIcons = { Code2, Globe, Smartphone, Zap }

function ServiceIcon({ name }) {
  const Icon = serviceIcons[name] || Code2
  return <Icon className="w-6 h-6" strokeWidth={1.5} />
}

export default function Home() {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 120])
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 60])
  const opacityBg = useTransform(scrollYProgress, [0, 0.5], [1, 0.3])

  return (
    <>
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center overflow-hidden pt-20"
      >
        <div className="absolute inset-0 bg-hero-glow pointer-events-none" />
        <motion.div
          className="absolute top-1/4 -left-32 w-[520px] h-[520px] rounded-full bg-primary/20 blur-[120px] pointer-events-none"
          style={{ y: y1, opacity: opacityBg }}
        />
        <motion.div
          className="absolute bottom-1/4 -right-24 w-[480px] h-[480px] rounded-full bg-secondary/15 blur-[100px] pointer-events-none"
          style={{ y: y2, opacity: opacityBg }}
        />

        <div className="absolute inset-0 z-0">
          <ParticleBackground />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-20 lg:py-28 w-full">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 tag-cyan mb-8">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Software sob medida · Automação · Transformação digital</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.08]">
              Construímos software escalável{' '}
              <span className="gradient-text">que gera resultados</span>
            </h1>

            <p className="mt-8 text-lg md:text-xl text-text-secondary max-w-2xl leading-relaxed">
              A NEXUS trabalha com times ambiciosos para desenhar, construir e escalar produtos que
              movem métricas — de plataformas em tempo real a automação que elimina trabalho manual.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <Button to="/contact" variant="primary" size="lg">
                Começar <ArrowRight className="w-4 h-4" />
              </Button>
              <Button to="/contact" variant="secondary" size="lg">
                Contato
              </Button>
            </div>

            <p className="mt-12 text-sm text-text-secondary">
              Referência para empresas orientadas a produto em fintech, logística, saúde e varejo.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 hidden md:flex flex-col items-center gap-2 text-text-secondary text-xs">
          <span className="uppercase tracking-widest">Rolar</span>
          <motion.div
            className="w-px h-10 bg-gradient-to-b from-secondary to-transparent"
            animate={{ opacity: [0.4, 1, 0.4] }}
            transition={{ duration: 2.2, repeat: Infinity }}
          />
        </div>
      </section>

      <section className="section-padding relative noise">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg to-bg pointer-events-none z-[1]" />
        <div className="relative z-[2] max-w-7xl mx-auto">
          <SectionHeader
            tag="Serviços"
            title="Excelência de engenharia em todo o stack"
            subtitle="De produtos novos a integrações complexas, entregamos software rápido, seguro e pronto para crescer com o seu negócio."
          />

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {services.map((s, i) => (
              <ScrollReveal key={s.id} delay={i * 80}>
                <Link
                  to="/services"
                  className="group block card-base card-hover p-8 h-full border-white/5 bg-gradient-to-br from-surface to-bg"
                >
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-105 ${
                      s.color === 'secondary'
                        ? 'bg-secondary/10 text-secondary'
                        : 'bg-primary/10 text-primary'
                    }`}
                  >
                    <ServiceIcon name={s.icon} />
                  </div>
                  <h3 className="text-xl font-semibold mb-3 group-hover:text-white transition-colors">
                    {s.title}
                  </h3>
                  <p className="text-text-secondary leading-relaxed">{s.shortDesc}</p>
                  <span className="inline-flex items-center gap-1 mt-6 text-sm font-medium text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    Ver serviços <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal className="flex justify-center mt-12">
            <Button to="/services" variant="secondary">
              Ver todas as capacidades
            </Button>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding border-t border-[#1E1E2E] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <ScrollReveal direction="right">
            <span
              className={
                featured.tagColor === 'secondary' ? 'tag-cyan mb-4 inline-flex' : 'tag mb-4 inline-flex'
              }
            >
              Case em destaque
            </span>
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">{featured.title}</h2>
            <p className="text-text-secondary leading-relaxed mb-4">
              <span className="text-white font-medium">Desafio · </span>
              {featured.problem}
            </p>
            <p className="text-text-secondary leading-relaxed mb-8">
              <span className="text-white font-medium">Solução · </span>
              {featured.solution}
            </p>
            <div className="flex flex-wrap gap-4 mb-10">
              {featured.metrics.map((m) => (
                <div
                  key={m.label}
                  className="glass rounded-2xl px-5 py-4 border border-white/5 min-w-[140px]"
                >
                  <p className="text-2xl font-bold gradient-text">{m.value}</p>
                  <p className="text-xs text-text-secondary mt-1 uppercase tracking-wide">{m.label}</p>
                </div>
              ))}
            </div>
            <Button to="/case-studies" variant="primary">
              Ler o case completo <ArrowRight className="w-4 h-4" />
            </Button>
          </ScrollReveal>

          <ScrollReveal direction="left" delay={120}>
            <div className="relative rounded-3xl border border-[#1E1E2E] bg-surface/80 p-8 lg:p-10 shadow-card overflow-hidden">
              <div
                className={`absolute inset-0 bg-gradient-to-br ${featured.gradient} pointer-events-none`}
              />
              <div className="relative">
                <p className="text-sm text-text-secondary mb-2">{featured.client}</p>
                <p className="text-lg text-white leading-relaxed mb-8">{featured.result}</p>
                <div className="flex flex-wrap gap-2">
                  {featured.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-3 py-1 rounded-lg bg-bg/80 border border-white/10 text-text-secondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="section-padding border-t border-[#1E1E2E]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Tecnologia"
            title="Ferramentas com as quais entregamos com confiança"
            subtitle="Usamos tecnologia consolidada onde importa — e o que há de mais moderno onde isso gera vantagem."
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {techStack.map((t, i) => (
              <ScrollReveal key={t.name} delay={(i % 4) * 50}>
                <div className="glass rounded-2xl px-5 py-6 text-center border border-white/5 hover:border-primary/25 transition-colors duration-300">
                  <p className="font-semibold">{t.name}</p>
                  <p className="text-xs text-text-secondary mt-1">{t.group}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-[#1E1E2E] bg-[#08080C]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            tag="Depoimentos"
            title="O que dizem nossos parceiros"
            subtitle="Relações de longo prazo baseadas em profundidade técnica, comunicação clara e resultados mensuráveis."
          />

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {testimonials.map((t, i) => (
              <ScrollReveal key={t.id} delay={i * 70}>
                <div className="card-base h-full p-8 relative overflow-hidden group">
                  <div
                    className="absolute top-6 right-6 text-white/5 group-hover:text-primary/10 transition-colors"
                    aria-hidden
                  >
                    <Quote className="w-16 h-16" />
                  </div>
                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <span key={j} className="text-secondary text-sm">
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-lg leading-relaxed text-text-secondary relative z-[1]">&ldquo;{t.text}&rdquo;</p>
                  <div className="flex items-center gap-4 mt-8">
                    <div
                      className="w-11 h-11 rounded-full flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ backgroundColor: t.color }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="font-semibold">{t.name}</p>
                      <p className="text-sm text-text-secondary">{t.role}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding border-t border-[#1E1E2E] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-secondary/10 pointer-events-none" />
        <ScrollReveal className="relative max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">
            Pronto para lançar o próximo <span className="gradient-text">grande passo</span>?
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto mb-10">
            Conte seus objetivos — respondemos em até um dia útil com um caminho claro adiante.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button to="/contact" variant="primary" size="lg">
              Iniciar um projeto <ArrowRight className="w-4 h-4" />
            </Button>
            <Button to="/case-studies" variant="secondary" size="lg">
              Ver nosso trabalho
            </Button>
          </div>
        </ScrollReveal>
      </section>
    </>
  )
}
