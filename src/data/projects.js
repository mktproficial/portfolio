export const projects = [
  {
    id: "habita-gestao-imobiliaria",
    type: "Frontend & API",
    title: "Habita • Gestão Imobiliária",
    description:
      "Plataforma completa de gestão imobiliária e catálogo de imóveis. Integração ponta a ponta com API existente e refatoração completa de UI/UX responsiva.",
    technologies: [
      "React / Next.js",
      "API Rest",
      "TypeScript",
      "Tailwind CSS",
      "UI/UX Redesign",
    ],
    highlights: [
      "Integração ponta a ponta com API REST de clientes, imóveis, locações e pagamentos.",
      "Refatoração completa de interface com foco em leitura clara, filtros rápidos e catálogo visual.",
      "Layout responsivo pensado para operação administrativa fluida em desktop, tablet e mobile.",
    ],
    github: "https://github.com/mktproficial/Web",
    demo: "",
    image: "/Habita.png",
    imageAlt: "Capa do projeto Habita • Gestão Imobiliária em notebook exibindo painel e catálogo de imóveis",
    accent: "#D900FF",
  },
  {
    id: "finledger-gestao-financeira",
    type: "Full-Stack • Dashboard",
    title: "FinLedger • Gestão Financeira Pessoal",
    description:
      "Dashboard financeiro monousuário focado em controle de fluxo de caixa, evolução patrimonial, orçamentos e metas. Desenvolvimento front-end do zero e revisão completa de API.",
    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js / API Rest",
      "Data Visualization",
      "Tema Escuro",
    ],
    highlights: [
      "Front-end construído do zero em tema escuro com foco em visualização de dados e clareza financeira.",
      "Acompanhamento de fluxo de caixa, balanço mensal, evolução patrimonial, orçamentos e metas.",
      "Revisão completa da API REST para padronizar contratos, consistência de saldos e performance.",
    ],
    github: "https://github.com/mktproficial/gestao-financeira",
    demo: "",
    image: "/FinLedger.jpeg",
    imageAlt: "Capa do projeto FinLedger • Gestão Financeira Pessoal exibindo gráficos de fluxo de caixa e evolução patrimonial",
    accent: "#7C00FF",
  },
  {
    id: "jogo-memoria-lis-libras",
    type: "Acessibilidade • Web Offline",
    title: "Jogo da Memória Didático (LIS / Libras)",
    description:
      "Material didático visual e acessível para estudantes indígenas surdos, baseado no Minidicionário de Libras/Português e Sinais Emergentes Indígenas (Terena), com versão 100% offline para uso sem internet.",
    technologies: [
      "LIS / Libras",
      "Educação Indígena",
      "Acessibilidade",
      "100% Offline",
      "Design Didático",
      "Web App",
    ],
    highlights: [
      "Material didático visual acessível criado para apoiar a alfabetização e o aprendizado de estudantes indígenas surdos.",
      "Baseado no Minidicionário de Libras/Português e Sinais Emergentes Indígenas (povo Terena), integrando língua de sinais e identidade cultural.",
      "Versão 100% offline pronta para funcionar em escolas e comunidades sem acesso à internet, além de demo online publicada na Vercel.",
    ],
    github: "https://github.com/mktproficial/jogo-didatico-libras",
    demo: "https://jogo-didatico-libras.vercel.app/",
    image: "/jogo%20memoria%20lis.jpeg",
    imageAlt:
      "Capa do projeto Jogo da Memória Didático (LIS / Libras) exibindo tabuleiro interativo acessível, cartas ilustradas e versão 100% offline",
    accent: "#B44CFF",
  },
  {
    id: "jogo-semantica",
    type: "Educação • Web Game",
    title: "Jogo de Semântica (Sinônimos, Antônimos e Parônimos)",
    description:
      "Jogo educativo em português com Caça-palavras, Palavras Cruzadas e Anagrama para trabalhar sinônimos, antônimos e parônimos de forma interativa.",
    technologies: [
      "Caça-palavras",
      "Palavras Cruzadas",
      "Anagrama",
      "Semântica PT-BR",
      "Educação",
      "Web App",
    ],
    highlights: [
      "Três modalidades interativas reunidas em um único aplicativo: Caça-palavras, Palavras Cruzadas e Anagrama.",
      "Conteúdo em português voltado à fixação prática de sinônimos, antônimos e parônimos.",
      "Aplicação web responsiva publicada na Vercel para uso direto em sala de aula ou estudo autônomo.",
    ],
    github: "https://github.com/mktproficial/jogo-semantica",
    demo: "https://desafio-das-palavras-semantica.vercel.app/",
    image: "/jogo-semantica.svg",
    imageAlt:
      "Capa do projeto Jogo de Semântica exibindo modos Caça-palavras, Palavras Cruzadas e Anagrama para sinônimos, antônimos e parônimos",
    accent: "#D900FF",
  },
  {
    id: "analise-desempenho-timsort",
    type: "Algoritmos • Benchmark",
    title: "Análise de Desempenho — Timsort (C, Java e Python)",
    description:
      "Benchmark e análise de tempo de ordenação de inteiros em CSV comparando implementações de Timsort em C, Java e Python, acompanhado de artigo metodológico.",
    technologies: [
      "C",
      "Java",
      "Python",
      "Timsort",
      "Benchmark CSV",
      "Artigo Metodológico",
    ],
    highlights: [
      "Implementação e benchmark comparativo do algoritmo Timsort nas linguagens C, Java e Python.",
      "Medição e análise do tempo de ordenação sobre conjuntos de inteiros armazenados em arquivos CSV.",
      "Acompanhado de artigo metodológico detalhando os critérios experimentais, o ambiente de testes e a interpretação dos resultados.",
    ],
    github: "https://github.com/mktproficial/timsort",
    demo: "",
    image: "/timsort-benchmark.svg",
    imageAlt:
      "Capa do projeto Análise de Desempenho — Timsort comparando tempo de ordenação de inteiros em CSV em C, Java e Python",
    accent: "#9B30FF",
  },
];

// Estrutura preparada para adicionar novos projetos futuramente:
// {
//   id: "identificador-unico",
//   type: "Categoria",
//   title: "Título do projeto",
//   description: "Resumo objetivo do projeto.",
//   technologies: ["Tech 1", "Tech 2"],
//   highlights: ["Entrega 1", "Entrega 2"],
//   github: "https://github.com/mktproficial/repositorio",
//   demo: "",
//   image: "/NomeDaCapa.png",
//   imageAlt: "Descrição acessível da capa",
//   accent: "#B44CFF",
// }
