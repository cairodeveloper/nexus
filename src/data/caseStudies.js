export const caseStudies = [
  {
    id: 'finpilot',
    tag: 'Fintech',
    tagColor: 'primary',
    title: 'FinPilot – Dashboard de trading em tempo real',
    client: 'FinPilot Inc.',
    duration: '5 meses',
    team: '6 engenheiros',
    problem:
      'A FinPilot precisava de um dashboard de trading capaz de processar e exibir milhares de pontos de dados de mercado por segundo sem travar, permanecendo intuitivo para traders não técnicos.',
    solution:
      'Arquitetamos um pipeline de dados via WebSocket com frontend em React usando listas virtualizadas e gráficos em canvas. Um gateway Node.js normalizou feeds de 12 exchanges em um fluxo unificado.',
    result:
      'A latência caiu de 800 ms para menos de 40 ms. A retenção de usuários subiu 68%. A plataforma suporta mais de 2M de sessões ativas diárias.',
    metrics: [
      { label: 'Redução de latência', value: '95%' },
      { label: 'Retenção de usuários', value: '+68%' },
      { label: 'Sessões diárias', value: '2M+' },
    ],
    tech: ['React', 'Node.js', 'WebSockets', 'PostgreSQL', 'Redis', 'AWS'],
    gradient: 'from-primary/20 to-transparent',
  },
  {
    id: 'logiq',
    tag: 'Logística',
    tagColor: 'secondary',
    title: 'LogiQ – Plataforma de automação da cadeia de suprimentos',
    client: 'LogiQ Systems',
    duration: '8 meses',
    team: '9 engenheiros',
    problem:
      'Uma empresa de logística média perdia cerca de US$ 2M/ano por erros manuais de conciliação de estoque e ERPs desconectados em 14 centros de distribuição.',
    solution:
      'Construímos uma camada unificada de automação que conectou ERPs legados via pipeline ETL sob medida, com alertas inteligentes e painel operacional em tempo real.',
    result:
      'US$ 2,4M em economia anual, erros de estoque reduzidos em 91% e throughput dos CDs +40% no primeiro trimestre após o go-live.',
    metrics: [
      { label: 'Economia anual', value: 'US$ 2,4M' },
      { label: 'Redução de erros', value: '91%' },
      { label: 'Ganho de throughput', value: '+40%' },
    ],
    tech: ['Python', 'FastAPI', 'Kafka', 'Next.js', 'PostgreSQL', 'GCP'],
    gradient: 'from-secondary/20 to-transparent',
  },
  {
    id: 'careflow',
    tag: 'Saúde',
    tagColor: 'primary',
    title: 'CareFlow – App de gestão de pacientes',
    client: 'CareFlow Health',
    duration: '6 meses',
    team: '5 engenheiros',
    problem:
      'Uma rede de mais de 80 clínicas agendava por telefone e planilhas, com 35% de faltas e sobrecarga enorme da equipe.',
    solution:
      'Entregamos um portal para pacientes compatível com LGPD/HIPAA, com agendamento inteligente, lembretes automáticos por SMS/e-mail e painel para a clínica integrado ao EMR existente.',
    result:
      'Taxa de faltas caiu para 8%. As clínicas recuperaram 3,2 h/dia de tempo administrativo por colaborador. Satisfação dos pacientes subiu 44%.',
    metrics: [
      { label: 'Taxa de faltas', value: '8%' },
      { label: 'Tempo admin. recuperado', value: '3,2 h/dia' },
      { label: 'Satisfação', value: '+44%' },
    ],
    tech: ['React Native', 'Node.js', 'PostgreSQL', 'Twilio', 'AWS', 'HL7 FHIR'],
    gradient: 'from-purple-500/20 to-transparent',
  },
  {
    id: 'shopmax',
    tag: 'E-commerce',
    tagColor: 'secondary',
    title: 'ShopMax – Plataforma de alto volume',
    client: 'ShopMax Retail',
    duration: '4 meses',
    team: '7 engenheiros',
    problem:
      'A loja Magento legada da ShopMax não aguentava o tráfego da Black Friday (pico de 50 mil usuários simultâneos), gerando milhões em vendas perdidas por ano.',
    solution:
      'Migramos para commerce headless com vitrine Next.js, Shopify como motor de vendas e estratégia na borda da CDN — 85% das páginas em geração estática.',
    result:
      'Zero downtime na Black Friday com 120 mil usuários simultâneos. Tempo de carregamento de 8,2 s para 0,9 s. Conversão +31%.',
    metrics: [
      { label: 'Pico de usuários', value: '120k' },
      { label: 'Tempo de carga', value: '0,9 s' },
      { label: 'Taxa de conversão', value: '+31%' },
    ],
    tech: ['Next.js', 'Shopify', 'Vercel', 'Cloudflare', 'TypeScript', 'Redis'],
    gradient: 'from-emerald-500/20 to-transparent',
  },
  {
    id: 'datasync',
    tag: 'SaaS',
    tagColor: 'primary',
    title: 'DataSync – Hub analítico enterprise',
    client: 'DataSync Analytics',
    duration: '7 meses',
    team: '8 engenheiros',
    problem:
      'Uma empresa B2B de analytics tinha relatórios fragmentados entre Snowflake, BigQuery e SQL Server legado — clientes esperavam horas por dashboards consolidados e o churn subia.',
    solution:
      'Criamos uma camada semântica unificada com jobs de sync incremental, segurança em nível de coluna e um explorer em React com views salvas e exportações agendadas para Slack e e-mail.',
    result:
      'Geração de relatórios caiu de 45 minutos para menos de 90 segundos. NRR melhorou 22% em dois trimestres. O produto virou upsell padrão no tier enterprise.',
    metrics: [
      { label: 'Tempo do relatório', value: '90 s' },
      { label: 'Impacto no NRR', value: '+22%' },
      { label: 'Fontes de dados', value: '12+' },
    ],
    tech: ['React', 'Python', 'dbt', 'Snowflake', 'BigQuery', 'Temporal', 'GCP'],
    gradient: 'from-indigo-500/20 to-transparent',
  },
]
