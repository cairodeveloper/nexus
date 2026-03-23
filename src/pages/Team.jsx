import { Linkedin, Twitter } from 'lucide-react'

import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import { team } from '../data/team'

export default function Team() {
  return (
    <div className="pt-20">
      <section className="section-padding relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            tag="Equipe"
            title="Pessoas que se importam com ofício e resultado"
            subtitle="Time distribuído de engenheiros, designers e líderes de produto sênior — unidos por um padrão simples: entregar trabalho do qual temos orgulho de assinar."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 lg:pb-32 max-w-7xl mx-auto">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, i) => (
            <ScrollReveal key={member.id} delay={i * 50}>
              <article className="group card-base h-full flex flex-col p-0 overflow-hidden border-white/5">
                <div
                  className="aspect-[4/5] relative flex items-end justify-center overflow-hidden bg-gradient-to-b from-[#1a1a24] to-bg"
                >
                  <div
                    className="absolute inset-0 opacity-40 group-hover:opacity-60 transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at 30% 20%, ${member.color}55, transparent 55%)`,
                    }}
                  />
                  <div
                    className="relative mb-8 w-28 h-28 rounded-2xl flex items-center justify-center text-3xl font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-105 group-hover:-translate-y-1"
                    style={{ backgroundColor: member.color }}
                  >
                    {member.initials}
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-lg font-semibold">{member.name}</h2>
                  <p className="text-sm text-primary mt-0.5">{member.role}</p>
                  <p className="text-sm text-text-secondary mt-4 leading-relaxed flex-1">{member.bio}</p>
                  <div className="flex gap-2 mt-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <a
                      href={member.linkedin}
                      aria-label={`${member.name} no LinkedIn`}
                      className="w-9 h-9 rounded-lg border border-[#1E1E2E] flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/40 transition-colors"
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                    <a
                      href={member.twitter}
                      aria-label={`${member.name} no Twitter`}
                      className="w-9 h-9 rounded-lg border border-[#1E1E2E] flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/40 transition-colors"
                    >
                      <Twitter className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  )
}
