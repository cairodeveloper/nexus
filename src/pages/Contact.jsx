import { useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react'

import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const handleChange = (e) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  return (
    <div className="pt-20">
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            tag="Contato"
            title="Vamos construir algo que dure"
            subtitle="Envie alguns detalhes sobre o projeto. Respondemos em até um dia útil com próximos passos — em geral uma call rápida para alinhar escopo e prazo."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 lg:pb-32 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16">
          <ScrollReveal className="lg:col-span-5 space-y-8">
            <div>
              <h3 className="text-lg font-semibold mb-6">Dados de contato</h3>
              <ul className="space-y-6">
                <li className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-text-secondary mb-1">E-mail</p>
                    <a href="mailto:hello@nexus.dev" className="text-white hover:text-secondary transition-colors">
                      hello@nexus.dev
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-text-secondary mb-1">Telefone</p>
                    <a href="tel:+551140001234" className="text-white hover:text-secondary transition-colors">
                      +55 (11) 4000-1234
                    </a>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="w-11 h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </span>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-text-secondary mb-1">Endereço</p>
                    <p className="text-white">Av. Paulista, 1578 — Conj. 420</p>
                    <p className="text-text-secondary text-sm">Bela Vista, São Paulo — SP, 01310-200</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-[#1E1E2E] bg-surface/50 overflow-hidden aspect-[16/10] min-h-[200px]">
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary/10 via-bg to-secondary/10 text-text-secondary text-sm">
                Mapa (placeholder)
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="lg:col-span-7" delay={100}>
            <div className="glass rounded-3xl p-8 lg:p-10 border border-white/5">
              {submitted ? (
                <div className="text-center py-12">
                  <div className="inline-flex w-16 h-16 rounded-full bg-secondary/15 text-secondary items-center justify-center mb-6">
                    <CheckCircle className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3">Mensagem recebida</h3>
                  <p className="text-text-secondary max-w-md mx-auto">
                    Obrigado, {form.name || 'visitante'}. Esta demonstração não envia e-mail — em
                    produção, sua mensagem chegaria à nossa caixa de entrada na hora.
                  </p>
                  <Button
                    type="button"
                    variant="secondary"
                    className="mt-8"
                    onClick={() => {
                      setSubmitted(false)
                      setForm({ name: '', email: '', message: '' })
                    }}
                  >
                    Enviar outra mensagem
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Nome
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={form.name}
                      onChange={handleChange}
                      className="input-base"
                      placeholder="Alexandre Morgan"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      E-mail
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={form.email}
                      onChange={handleChange}
                      className="input-base"
                      placeholder="voce@empresa.com.br"
                    />
                  </div>
                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Mensagem
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      rows={5}
                      value={form.message}
                      onChange={handleChange}
                      className="input-base resize-y min-h-[140px]"
                      placeholder="Conte objetivos, prazo e stack…"
                    />
                  </div>
                  <Button type="submit" variant="primary" size="lg" className="w-full sm:w-auto justify-center">
                    <Send className="w-4 h-4" />
                    Enviar mensagem
                  </Button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  )
}
