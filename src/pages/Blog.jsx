import { Link } from 'react-router-dom'
import { ArrowUpRight, Clock } from 'lucide-react'

import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import { blogPosts } from '../data/blog'

export default function Blog() {
  return (
    <div className="pt-20">
      <section className="section-padding relative overflow-hidden">
        <div className="absolute inset-0 bg-hero-glow pointer-events-none opacity-40" />
        <div className="relative max-w-7xl mx-auto">
          <SectionHeader
            tag="Blog"
            title="Notas da linha de frente"
            subtitle="Decisões de arquitetura, táticas de performance e lições ao entregar software para usuários exigentes — escritas pelo time NEXUS."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 lg:pb-32 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, i) => (
            <ScrollReveal key={post.id} delay={i * 60}>
              <article className="group card-base h-full flex flex-col p-8">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <span
                    className={
                      post.tagColor === 'secondary' ? 'tag-cyan' : 'tag'
                    }
                  >
                    {post.tag}
                  </span>
                  <Link
                    to="/blog"
                    aria-label={`Ler: ${post.title}`}
                    className="text-text-secondary hover:text-white transition-colors p-1 -m-1"
                  >
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </div>
                <h2 className="text-xl md:text-2xl font-semibold tracking-tight mb-3 group-hover:text-white transition-colors">
                  <Link to="/blog" className="focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded">
                    {post.title}
                  </Link>
                </h2>
                <p className="text-text-secondary leading-relaxed flex-1">{post.excerpt}</p>
                <div className="flex flex-wrap items-center gap-4 mt-8 pt-6 border-t border-[#1E1E2E]">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white"
                      style={{ backgroundColor: post.color }}
                    >
                      {post.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium">{post.author}</p>
                      <p className="text-xs text-text-secondary">{post.authorRole}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-text-secondary ml-auto">
                    <span>{post.date}</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {post.readTime}
                    </span>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-16 text-center text-text-secondary text-sm">
          <p>
            Esta é uma prévia estática — os posts são ilustrativos. Acompanhe-nos no{' '}
            <a href="#" className="text-primary hover:underline">
              LinkedIn
            </a>{' '}
            para novidades.
          </p>
        </ScrollReveal>
      </section>
    </div>
  )
}
