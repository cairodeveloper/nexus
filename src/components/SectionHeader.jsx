import ScrollReveal from './ScrollReveal'

export default function SectionHeader({ tag, title, subtitle, align = 'center', className = '' }) {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <ScrollReveal className={`flex flex-col ${alignClass} mb-16 ${className}`}>
      {tag && (
        <span className="tag mb-4">{tag}</span>
      )}
      <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight tracking-tight max-w-3xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-text-secondary text-lg max-w-2xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  )
}
