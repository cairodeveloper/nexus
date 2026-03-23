import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'

const sections = [
  {
    title: '1. Aceitação dos termos',
    body: `Ao acessar ou usar o site da NEXUS (o "Site"), você concorda com estes Termos de uso. Se não concordar, não utilize o Site. Podemos atualizar estes termos periodicamente; o uso continuado após alterações constitui aceitação.`,
  },
  {
    title: '2. Uso do Site',
    body: `O Site é oferecido para fins informativos sobre a NEXUS e nossos serviços. Você concorda em não utilizar o Site de forma indevida, tentar acesso não autorizado aos nossos sistemas, fazer scraping de conteúdo em desacordo com a lei aplicável ou usar o Site de modo que prejudique a NEXUS ou terceiros.`,
  },
  {
    title: '3. Propriedade intelectual',
    body: `Todo o conteúdo do Site — incluindo textos, gráficos, logotipos e design — é de titularidade da NEXUS ou de licenciadores e está protegido por leis de propriedade intelectual. É vedada cópia, modificação ou distribuição sem autorização prévia por escrito, exceto para uso pessoal limitado e não comercial.`,
  },
  {
    title: '4. Isenção de garantias',
    body: `O Site é fornecido "no estado em que se encontra", sem garantias de qualquer tipo, expressas ou implícitas. Não garantimos que o Site será ininterrupto ou livre de erros. Cases, métricas e depoimentos são ilustrativos do nosso trabalho e podem ser anonimizados ou agregados.`,
  },
  {
    title: '5. Limitação de responsabilidade',
    body: `Na máxima extensão permitida pela lei, a NEXUS não se responsabiliza por danos indiretos, incidentais, especiais, consequenciais ou punitivos decorrentes do uso do Site. Nossa responsabilidade total por qualquer reclamação relacionada ao Site não excederá cem dólares norte-americanos (USD 100).`,
  },
  {
    title: '6. Contato',
    body: `Dúvidas sobre estes Termos de uso: legal@nexus.dev ou por correio: NEXUS Technologies, Av. Paulista, 1578 — Conj. 420, Bela Vista, São Paulo — SP, 01310-200, Brasil.`,
  },
]

export default function Terms() {
  return (
    <div className="pt-20">
      <section className="section-padding pb-12">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            tag="Jurídico"
            title="Termos de uso"
            subtitle="Última atualização: 22 de março de 2026. Estes termos regem apenas o uso deste site — não contratos com clientes, que seguem acordos específicos."
          />
        </div>
      </section>

      <section className="px-6 md:px-12 lg:px-24 pb-24 lg:pb-32 max-w-3xl mx-auto">
        <div className="space-y-12">
          {sections.map((s, i) => (
            <ScrollReveal key={s.title} delay={i * 40}>
              <div>
                <h2 className="text-lg font-semibold text-white mb-3">{s.title}</h2>
                <p className="text-text-secondary leading-relaxed">{s.body}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="mt-16 p-6 rounded-2xl border border-[#1E1E2E] bg-surface/40">
          <p className="text-sm text-text-secondary leading-relaxed">
            <strong className="text-white font-medium">Privacidade.</strong> Este site de demonstração
            não inclui página separada de política de privacidade. Em produção, publique uma política
            descrevendo coleta de dados, cookies e serviços de terceiros.
          </p>
        </ScrollReveal>
      </section>
    </div>
  )
}
