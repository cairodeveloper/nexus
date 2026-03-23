import { Link } from 'react-router-dom'
import { Github, Twitter, Linkedin, Mail, ArrowUpRight } from 'lucide-react'

const footerLinks = {
  Empresa: [
    { label: 'Sobre', path: '/about' },
    { label: 'Equipe', path: '/team' },
    { label: 'Blog', path: '/blog' },
    { label: 'Carreiras', path: '/contact' },
  ],
  Serviços: [
    { label: 'Software sob medida', path: '/services' },
    { label: 'Aplicações web', path: '/services' },
    { label: 'Apps mobile', path: '/services' },
    { label: 'Automação', path: '/services' },
  ],
  Trabalhos: [
    { label: 'Cases', path: '/case-studies' },
    { label: 'Processo', path: '/about' },
    { label: 'Stack', path: '/services' },
  ],
  Jurídico: [
    { label: 'Termos de uso', path: '/terms' },
    { label: 'Política de privacidade', path: '/terms' },
    { label: 'Contato', path: '/contact' },
  ],
}

const socials = [
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Github, label: 'GitHub', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Mail, label: 'E-mail', href: 'mailto:hello@nexus.dev' },
]

export default function Footer() {
  return (
    <footer className="border-t border-[#1E1E2E] bg-[#0D0D12]">
      <div className="border-b border-[#1E1E2E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold">Pronto para construir algo excepcional?</h3>
            <p className="text-text-secondary text-sm mt-1">Vamos conversar sobre o seu projeto.</p>
          </div>
          <Link to="/contact" className="btn-primary whitespace-nowrap">
            Iniciar um projeto <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-2 md:grid-cols-6 gap-8 lg:gap-12">
        <div className="col-span-2">
          <Link to="/" className="flex items-center gap-2.5 mb-4 group">
            <div className="relative w-8 h-8 flex-shrink-0">
              <div className="absolute inset-0 rounded-lg bg-primary/30 blur-md group-hover:bg-primary/50 transition-all duration-300" />
              <div className="relative w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
                  <path d="M4 4L10 4L16 16L10 16" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4 16L10 16L16 4L10 4" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" opacity="0.5"/>
                </svg>
              </div>
            </div>
            <span className="text-lg font-bold tracking-tight">NEXUS</span>
          </Link>
          <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
            Desenvolvimento de software sob medida, automação e transformação digital para empresas ambiciosas.
          </p>
          <div className="flex items-center gap-3 mt-6">
            {socials.map(({ icon: Icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="w-9 h-9 rounded-lg border border-[#1E1E2E] flex items-center justify-center text-text-secondary hover:text-white hover:border-primary/40 hover:bg-primary/5 transition-all duration-200"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        {Object.entries(footerLinks).map(([section, links]) => (
          <div key={section}>
            <p className="text-xs font-semibold uppercase tracking-widest text-text-secondary mb-4">
              {section}
            </p>
            <ul className="space-y-2.5">
              {links.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.path}
                    className="text-sm text-text-secondary hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="border-t border-[#1E1E2E]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-text-secondary">
            © {new Date().getFullYear()} NEXUS Technologies. Todos os direitos reservados.
          </p>
          <p className="text-xs text-text-secondary">
            Feito com precisão em São Paulo, SP
          </p>
        </div>
      </div>
    </footer>
  )
}
