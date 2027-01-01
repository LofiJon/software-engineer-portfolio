export type Lang = 'pt' | 'en';

export interface GridLabels {
  group: string;
  pass: string;
  fail: string;
  input: string;
  expected: string;
  actual: string;
  caption: string;
}

export interface Project {
  name: string;
  summary: string;
  details: string[];
  link: string;
  url: string;
}

export interface CaseStudy {
  title: string;
  company: string;
  description: string;
  tech: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  topics?: string;
}

export interface TranslationData {
  meta: { title: string; description: string };
  nav: {
    projects: string;
    work: string;
    about: string;
    contact: string;
    skip: string;
    menu: string;
    switchLang: string;
    newTab: string;
  };
  hero: { intro: string; title: string; text: string; photoAlt: string; ctaWork: string; ctaContact: string };
  grid: GridLabels;
  projects: { title: string; zelador: Project & { steps: { title: string; text: string }[] }; gauntlet: Project };
  cases: { title: string; items: CaseStudy[] };
  about: { title: string; text: string[]; photoAlt: string };
  awards: { title: string; items: { value: string; title: string }[] };
  experience: { title: string; items: ExperienceItem[] };
  education: { title: string; items: EducationItem[] };
  stack: { title: string; items: { title: string; tags: string }[] };
  contact: { title: string; text: string; cta: string };
  footer: string;
}

const ZELADOR_URL = 'https://github.com/LofiJon/Zelador-flyio';
const GAUNTLET_URL = 'https://github.com/LofiJon/gauntlet-project';

export const TRANSLATIONS: Record<Lang, TranslationData> = {
  pt: {
    meta: {
      title: 'Jonathan Malagueta | Agentes de IA em produção',
      description:
        'Engenheiro full stack e de IA sênior. Construo agentes de IA, RAG e automação para produção, e avalio se funcionam. Criador do Zelador e do Gauntlet.'
    },
    nav: {
      projects: 'Projetos',
      work: 'Trabalho',
      about: 'Sobre',
      contact: 'Contato',
      skip: 'Pular para o conteúdo',
      menu: 'Menu de navegação',
      switchLang: 'Mudar idioma para inglês',
      newTab: '(abre em nova aba)'
    },
    hero: {
      intro: 'Jonathan Malagueta, engenheiro full stack e de IA sênior',
      title: 'Agentes de IA em produção, com prova de que funcionam',
      text: 'Trabalho com agentes, RAG, MCP e avaliação de modelos, com foco em DevOps e segurança. Venho de cinco anos construindo sistemas full stack.',
      photoAlt: 'Retrato de Jonathan Malagueta, de óculos redondos e camiseta preta',
      ctaWork: 'Ver projetos',
      ctaContact: 'Falar comigo'
    },
    grid: {
      group: 'Casos de teste do Gauntlet',
      pass: 'passou',
      fail: 'falhou',
      input: 'Entrada',
      expected: 'Esperado',
      actual: 'Resposta',
      caption: 'Resultado real da demo do Gauntlet: 9 de 10 casos. Um falha de propósito. Toque para ver cada um.'
    },
    projects: {
      title: 'Projetos abertos',
      zelador: {
        name: 'Zelador',
        summary: 'Vigia o CI no GitHub. Quando ele quebra, explica o motivo em português e abre um PR em rascunho com a correção.',
        steps: [
          { title: 'O CI falha', text: 'O GitHub avisa por webhook assinado.' },
          { title: 'O agente investiga', text: 'Lê os logs e o código do commit e procura a causa raiz.' },
          { title: 'Decide com critério', text: 'Só propõe correção com pelo menos 70% de confiança.' },
          { title: 'Abre o PR', text: 'Em rascunho, para uma pessoa revisar. Na dúvida, abre uma issue.' }
        ],
        details: [
          'O agente roda sem terminal e sem acesso à web, então um log malicioso não executa comandos.',
          'A chave do GitHub fica no gateway da Fly, fora do ambiente do agente.',
          'Feito para o Fly.io Hack-mas 2026.'
        ],
        link: 'Zelador no GitHub',
        url: ZELADOR_URL
      },
      gauntlet: {
        name: 'Gauntlet',
        summary: 'Avalia agentes de IA contra casos de teste e diz se estão prontos para produção. No CI, bloqueia o merge quando a qualidade cai.',
        details: [
          'Testa qualquer agente, por comando ou por HTTP.',
          'Quatro avaliadores determinísticos e um LLM como juiz, opcional.',
          'Python puro, sem dependências.'
        ],
        link: 'Gauntlet no GitHub',
        url: GAUNTLET_URL
      }
    },
    cases: {
      title: 'Em sistemas críticos',
      items: [
        {
          title: 'Frotas de dispositivos Android',
          company: 'Instituto de Pesquisas Eldorado',
          description: 'Arquitetura para gerenciar à distância frotas de Android customizado, com telemetria em grande volume.',
          tech: 'AOSP, Android Management API, AWS IoT, RabbitMQ'
        },
        {
          title: 'Integração fiscal com a SEFAZ',
          company: 'Instituto Creathus',
          description: 'Integrações fiscais e gestão de estoque sobre sistemas legados, onde uma falha para a operação.',
          tech: '.NET, SQL'
        }
      ]
    },
    about: {
      title: 'Sobre mim',
      text: [
        'Sou desenvolvedor em tempo integral desde 2021. Comecei como trainee na MB Consultoria, passei três anos no Instituto Creathus e estou no Instituto de Pesquisas Eldorado desde 2024. Virei sênior em abril de 2026.',
        'Hoje levo para agentes e sistemas com LLM o que aprendi em IoT, microsserviços e integrações críticas. Faço pós-graduação em IA Aplicada na UNIPDS.'
      ],
      photoAlt: 'Jonathan Malagueta de perfil, sentado em um sofá, diante de uma parede amarela com quadros'
    },
    awards: {
      title: 'Reconhecimentos no Eldorado',
      items: [
        { value: 'PEEC 2026', title: 'Um dos 3 premiados do departamento' },
        { value: '3 ELDFlash', title: 'O mais recente, com meu time, por acelerar a adoção de IA no desenvolvimento de software' }
      ]
    },
    experience: {
      title: 'Experiência',
      items: [
        {
          role: 'Engenheiro de software sênior',
          company: 'Instituto de Pesquisas Eldorado',
          period: '2024 até hoje',
          items: [
            'Agentes de IA e sistemas com LLM em produção: RAG, avaliação e automação',
            'Sistemas distribuídos com AWS IoT, SQS e RabbitMQ para dispositivos Android',
            'Microsserviços com NestJS e interfaces em Angular',
            'Pipelines de dados com PostgreSQL, MySQL, Oracle e MongoDB',
            'Mentoria de desenvolvedores júnior'
          ]
        },
        {
          role: 'Desenvolvedor full stack',
          company: 'Instituto Creathus',
          period: '2021 a 2024',
          items: [
            'Sistemas IoT com RabbitMQ e MQTT para dispositivos embarcados',
            'Integrações fiscais com a SEFAZ',
            'NestJS, Spring Boot, .NET, Angular e Vue.js'
          ]
        },
        {
          role: 'Trainee de tecnologia',
          company: 'MB Consultoria',
          period: '2020 a 2021',
          items: ['Manutenção de plataforma de e-commerce e suporte a usuários']
        }
      ]
    },
    education: {
      title: 'Formação',
      items: [
        { degree: 'Pós-graduação em IA Aplicada', institution: 'UNIPDS', period: 'em andamento', topics: 'LLMs, RAG, LangChain, MCP e MLOps' },
        { degree: 'Pós-graduação em Engenharia de Software', institution: 'FAVENI', period: '2026 a 2027' },
        { degree: 'Bacharelado em Engenharia da Computação', institution: 'UniNorte', period: '2018 a 2022' }
      ]
    },
    stack: {
      title: 'Com o que trabalho',
      items: [
        { title: 'IA', tags: 'Agentes, RAG, avaliação de modelos, LangChain, MCP, Python' },
        { title: 'Back-end', tags: 'TypeScript, Node.js, NestJS, .NET, microsserviços, RabbitMQ' },
        { title: 'Front-end', tags: 'Angular, RxJS, NgRx' },
        { title: 'Nuvem e IoT', tags: 'AWS IoT, Docker, Kubernetes, AOSP' }
      ]
    },
    contact: {
      title: 'Trabalha com agentes, RAG ou avaliação de modelos?',
      text: 'Vamos conversar. Respondo pelo WhatsApp ou pelo LinkedIn.',
      cta: 'Chamar no WhatsApp'
    },
    footer: '© 2026 Jonathan Malagueta. Manaus, Brasil.'
  },
  en: {
    meta: {
      title: 'Jonathan Malagueta | AI agents, in production',
      description:
        'Senior full-stack and AI engineer. I build AI agents, RAG and automation for production, and evaluate whether they work. Creator of Zelador and Gauntlet.'
    },
    nav: {
      projects: 'Projects',
      work: 'Work',
      about: 'About',
      contact: 'Contact',
      skip: 'Skip to content',
      menu: 'Navigation menu',
      switchLang: 'Switch language to Portuguese',
      newTab: '(opens in a new tab)'
    },
    hero: {
      intro: 'Jonathan Malagueta, senior full-stack and AI engineer',
      title: 'AI agents in production, with proof that they work',
      text: 'I work with agents, RAG, MCP and evals, focused on DevOps and security. I bring five years of building full-stack systems.',
      photoAlt: 'Portrait of Jonathan Malagueta, with round glasses and a black T-shirt',
      ctaWork: 'See projects',
      ctaContact: "Let's talk"
    },
    grid: {
      group: 'Gauntlet test cases',
      pass: 'passed',
      fail: 'failed',
      input: 'Input',
      expected: 'Expected',
      actual: 'Answer',
      caption: 'Real output of the Gauntlet demo: 9 of 10 cases. One fails on purpose. Tap to see each one.'
    },
    projects: {
      title: 'Open projects',
      zelador: {
        name: 'Zelador',
        summary: 'Watches CI on GitHub. When it breaks, it explains why, in Portuguese, and opens a draft PR with the fix.',
        steps: [
          { title: 'CI fails', text: 'GitHub sends a signed webhook.' },
          { title: 'The agent investigates', text: 'It reads the logs and the commit and looks for the root cause.' },
          { title: 'It decides carefully', text: 'It only proposes a fix at 70% confidence or more.' },
          { title: 'It opens the PR', text: 'As a draft, for a person to review. When in doubt, it opens an issue.' }
        ],
        details: [
          'The agent runs with no shell and no web access, so a malicious log cannot execute commands.',
          "The GitHub key stays in Fly's gateway, outside the agent's environment.",
          'Built for Fly.io Hack-mas 2026.'
        ],
        link: 'Zelador on GitHub',
        url: ZELADOR_URL
      },
      gauntlet: {
        name: 'Gauntlet',
        summary: 'Runs AI agents against test cases and tells you if they are ready for production. In CI, it blocks the merge when quality drops.',
        details: [
          'Tests any agent, by command or over HTTP.',
          'Four deterministic scorers, plus an optional LLM judge.',
          'Pure Python, no dependencies.'
        ],
        link: 'Gauntlet on GitHub',
        url: GAUNTLET_URL
      }
    },
    cases: {
      title: 'In critical systems',
      items: [
        {
          title: 'Android device fleets',
          company: 'Instituto de Pesquisas Eldorado',
          description: 'Architecture to manage fleets of custom Android devices remotely, with high-volume telemetry.',
          tech: 'AOSP, Android Management API, AWS IoT, RabbitMQ'
        },
        {
          title: 'Tax integration with SEFAZ',
          company: 'Instituto Creathus',
          description: 'Integrations with the Brazilian tax authority and inventory control on legacy systems, where a failure stops the operation.',
          tech: '.NET, SQL'
        }
      ]
    },
    about: {
      title: 'About me',
      text: [
        "I have been a full-time developer since 2021. I started as a trainee at MB Consultoria, spent three years at Instituto Creathus, and have been at Instituto de Pesquisas Eldorado since 2024. I became a senior in April 2026.",
        'Today I bring what I learned in IoT, microservices and critical integrations to agents and LLM systems. I am doing a postgraduate degree in Applied AI at UNIPDS.'
      ],
      photoAlt: 'Jonathan Malagueta in profile, sitting on a sofa in front of a yellow wall with paintings'
    },
    awards: {
      title: 'Recognition at Eldorado',
      items: [
        { value: 'PEEC 2026', title: 'One of 3 winners in the department' },
        { value: '3 ELDFlash', title: 'The latest, with my team, for accelerating the adoption of AI in software development' }
      ]
    },
    experience: {
      title: 'Experience',
      items: [
        {
          role: 'Senior software engineer',
          company: 'Instituto de Pesquisas Eldorado',
          period: '2024 to present',
          items: [
            'AI agents and LLM systems in production: RAG, evaluation and automation',
            'Distributed systems with AWS IoT, SQS and RabbitMQ for Android devices',
            'Microservices with NestJS and interfaces in Angular',
            'Data pipelines with PostgreSQL, MySQL, Oracle and MongoDB',
            'Mentoring junior developers'
          ]
        },
        {
          role: 'Full-stack developer',
          company: 'Instituto Creathus',
          period: '2021 to 2024',
          items: [
            'IoT systems with RabbitMQ and MQTT for embedded devices',
            'Tax integrations with SEFAZ',
            'NestJS, Spring Boot, .NET, Angular and Vue.js'
          ]
        },
        {
          role: 'Technology trainee',
          company: 'MB Consultoria',
          period: '2020 to 2021',
          items: ['E-commerce platform maintenance and user support']
        }
      ]
    },
    education: {
      title: 'Education',
      items: [
        { degree: 'Postgraduate degree in Applied AI', institution: 'UNIPDS', period: 'in progress', topics: 'LLMs, RAG, LangChain, MCP and MLOps' },
        { degree: 'Postgraduate degree in Software Engineering', institution: 'FAVENI', period: '2026 to 2027' },
        { degree: "Bachelor's in Computer Engineering", institution: 'UniNorte', period: '2018 to 2022' }
      ]
    },
    stack: {
      title: 'What I work with',
      items: [
        { title: 'AI', tags: 'Agents, RAG, model evaluation, LangChain, MCP, Python' },
        { title: 'Back end', tags: 'TypeScript, Node.js, NestJS, .NET, microservices, RabbitMQ' },
        { title: 'Front end', tags: 'Angular, RxJS, NgRx' },
        { title: 'Cloud and IoT', tags: 'AWS IoT, Docker, Kubernetes, AOSP' }
      ]
    },
    contact: {
      title: 'Working with agents, RAG or model evaluation?',
      text: "Let's talk. I reply on WhatsApp or LinkedIn.",
      cta: 'Message me on WhatsApp'
    },
    footer: '© 2026 Jonathan Malagueta. Manaus, Brazil.'
  }
};
