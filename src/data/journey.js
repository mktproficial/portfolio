export const JOURNEY_CATEGORIES = [
  { id: "todos", label: "Todos" },
  { id: "robotica", label: "Robótica" },
  { id: "inovacao", label: "Inovação & Hackathons" },
  { id: "projetos-tecnicos", label: "Projetos Técnicos" },
];

export const journeyItems = [
  {
    id: "hackathon-itaqui-graneis-2026",
    category: "inovacao",
    period: "2026",
    tag: "Inovação & Hackathons",
    highlight: "Protótipo Web",
    title: "Hackathon Porto do Itaqui — Monitoramento de granéis líquidos",
    description:
      "Desafio voltado à detecção e prevenção de vazamento de granéis líquidos no ambiente portuário.",
    bullets: [
      "Solução baseada em sensores e dashboard para centralizar dados, visualizar ocorrências e apoiar decisões.",
      "Protótipo funcional de interface desenvolvido em HTML, CSS e JavaScript, evoluindo além da prototipação apenas no Figma.",
      "Visitas técnicas à área de granéis líquidos do porto e conversas com profissionais do setor.",
    ],
    tags: ["HTML", "CSS", "JavaScript", "Sensores", "Dashboard"],
  },
  {
    id: "supernova-sebrae-libras-2026",
    category: "inovacao",
    period: "2026",
    tag: "Inovação & Hackathons",
    title: "Supernova Sebrae — Evolução da plataforma educacional em Libras",
    description:
      "Retomada e amadurecimento da proposta iniciada em 2023, após o Ideathon Sebrae e a Liga Jovem.",
    bullets: [
      "Evolução para uma plataforma de aprendizagem estilo Alura, organizada por cursos e áreas de conhecimento, com aulas inteiramente em Libras.",
      "Produção de vídeo de teste representando uma aula dentro de um dos cursos.",
    ],
    tags: ["Libras", "Acessibilidade", "EdTech", "Prototipação"],
  },
  {
    id: "arbitragem-robotica-2025-2026",
    category: "robotica",
    period: "2025–2026",
    tag: "Robótica",
    highlight: "Árbitro",
    title: "Arbitragem em competições de robótica",
    description:
      "Atuação técnica e operacional em campeonatos regionais e nacionais de robótica.",
    bullets: [
      "Eventos: Liga Nacional de Robótica (LNR 2025 e 2026), etapa nacional da RoboVenture (2025), FIRA Bacabal (2026) e Universo IF (2026).",
      "Modalidades: Caça-Balão, Sumô Autônomo, Sumô Controlado, Cabo de Guerra e Desafio Impossível.",
      "Atuação em preparação e organização de arenas, inspeção de robôs, quarentena, chamada de equipes, registro de pontuações e apoio operacional.",
    ],
    tags: ["LNR", "RoboVenture", "FIRA", "Universo IF"],
  },
  {
    id: "hackathon-itaqui-saude-2025",
    category: "inovacao",
    period: "2025",
    tag: "Inovação & Hackathons",
    highlight: "Convite CreativePack",
    title: "Hackathon Porto do Itaqui — Monitoramento da saúde dos trabalhadores",
    description:
      "Solução voltada à segurança ocupacional no ambiente portuário com imersão técnica em campo.",
    bullets: [
      "Proposta de wearable para monitorar indicadores de saúde e auxiliar na identificação de situações de risco.",
      "Visitas técnicas à EMAP e ao Porto do Itaqui para compreender a rotina operacional.",
      "A proposta despertou interesse da CreativePack (organizadora do evento), rendendo convite para conhecer o escritório e apresentar a ideia.",
    ],
    tags: ["Wearable", "Segurança Portuária", "EMAP", "Inovação"],
  },
  {
    id: "ensino-robotica-2024",
    category: "robotica",
    period: "2024",
    tag: "Robótica",
    highlight: "Ensino",
    title: "Ensino de robótica",
    description:
      "Aulas práticas nas férias (jul/ago 2024) para estudantes do Ensino Fundamental I e II de escolas públicas de São José de Ribamar.",
    bullets: [
      "Atividades presenciais em escolas públicas, incluindo aula prática na Escola do Bombeiro de São José de Ribamar.",
      "Encontros de 2 a 3 horas (individuais e em dupla) utilizando kits LEGO Mindstorms EV3 e LEGO SPIKE.",
    ],
    tags: ["LEGO EV3", "LEGO SPIKE", "Ensino", "Escolas Públicas"],
  },
  {
    id: "expolog-sustentabilidade-2024",
    category: "inovacao",
    period: "2024",
    tag: "Inovação & Hackathons",
    highlight: "Finalista",
    title: "ExpoLog — Tecnologia e sustentabilidade",
    description:
      "Desafio de soluções tecnológicas para redução de emissões de CO₂ na cadeia logística.",
    bullets: [
      "Marketplace para comercialização de materiais de construção reciclados, conectando fornecedores e clientes.",
      "Prototipação de interface no Figma, somada à implementação em Spring Boot por outro integrante da equipe.",
      "Equipe classificada até a etapa final do desafio.",
    ],
    tags: ["Figma", "Marketplace", "Sustentabilidade", "Logística"],
  },
  {
    id: "liga-jovem-2024",
    category: "inovacao",
    period: "2024",
    tag: "Inovação & Hackathons",
    highlight: "Fase regional · Prêmio Sebrae",
    title: "Liga Jovem — Evolução de uma ideia",
    description:
      "Continuidade e prototipação visual da plataforma educacional em Libras iniciada no Ideathon.",
    bullets: [
      "Criação do primeiro protótipo de interface da plataforma no Figma.",
      "Classificação para a fase regional e premiação com cartão de R$ 600 do Sebrae.",
    ],
    tags: ["Figma", "Libras", "Sebrae"],
  },
  {
    id: "ideathon-sebrae-2023",
    category: "inovacao",
    period: "2023",
    tag: "Inovação & Hackathons",
    highlight: "1º lugar",
    title: "Ideathon Sebrae — 1º lugar",
    description:
      "Realizado no IFMA Campus São José de Ribamar (início de dezembro de 2023), com foco em Acessibilidade.",
    bullets: [
      "Concepção da ideia inicial da plataforma educacional voltada a estudantes surdos, com conteúdos inteiramente em Libras.",
      "Premiação: viagem integralmente custeada para o NEON 2024, em João Pessoa.",
    ],
    tags: ["Acessibilidade", "Libras", "IFMA", "NEON 2024"],
  },
  {
    id: "equipe-atom-robotica-2022-2023",
    category: "robotica",
    period: "2022–2023",
    tag: "Robótica",
    highlight: "2º lugar · Universo IF 2023",
    title: "Primeiros passos na robótica — Equipe ATOM (IFMA São José de Ribamar)",
    description:
      "Cerca de 1 ano de atuação prática em eletrônica, programação e monitoria para iniciantes e veteranos.",
    bullets: [
      "Hardware e plataformas: Arduino Nano, Uno e Mega, ESP32, LEGO Mindstorms EV3, motores DC, sensores (cor, ultrassônico, infravermelho e toque), pontes H, shields, reguladores de tensão e módulos Bluetooth.",
      "Programação aplicada com C++ e Python.",
      "Destaques no Universo IF 2023: 2º lugar em Cabo de Guerra e finalista em Labirinto Controlado e Caça-Balão.",
    ],
    tags: ["Arduino", "ESP32", "LEGO EV3", "C++", "Python"],
  },
  {
    id: "oficina-robotica-extensao",
    category: "robotica",
    period: "Graduação",
    tag: "Robótica",
    highlight: "Extensão",
    title: "Oficina de robótica — Extensão universitária",
    description:
      "Atividade de disciplina de extensão no campus voltada a estudantes de escola pública.",
    bullets: [
      "Apresentação de conceitos gerais de robótica e demonstração de aplicações práticas.",
    ],
    tags: ["Extensão", "Robótica", "Ensino"],
  },
  {
    id: "projeto-integrador-bomba-incendio",
    category: "projetos-tecnicos",
    period: "Ensino Médio",
    tag: "Projetos Técnicos",
    highlight: "CAD & Orçamento",
    title: "Projeto Integrador — Sistema de bomba de incêndio",
    description:
      "Proposta técnica para instalação de sistema de bomba de incêndio no campus.",
    bullets: [
      "Modelagem, desenhos e esquemas técnicos produzidos em software similar ao AutoCAD.",
      "Levantamento de medidas e elaboração de planilha de custos, quantidades e dispositivos.",
      "Apresentação formal da proposta ao diretor da instituição.",
    ],
    tags: ["CAD", "Desenho Técnico", "Orçamento Técnico", "Eletroeletrônica"],
  },
];

// Como usar:
// - Edite, adicione ou remova itens livremente.
// - "category" deve corresponder a um id em JOURNEY_CATEGORIES ("robotica", "inovacao", "projetos-tecnicos").
// - Os campos "period", "tag", "highlight", "bullets" e "tags" são opcionais.
// - Mantenha apenas informações reais e confirmáveis.
