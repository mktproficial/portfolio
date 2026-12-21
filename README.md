# Portfólio Pessoal e Profissional

Aplicação web de página única com identidade visual **Tech Minimalista**, desenvolvida em React e Vite para apresentar perfil profissional, habilidades técnicas, projetos, trajetória e canais de contato.

## Tecnologias

- [React 19](https://react.dev/)
- [Vite 8](https://vite.dev/)
- [Framer Motion](https://www.framer.com/motion/)
- [Lucide React](https://lucide.dev/)
- [Oxlint](https://oxc.rs/)
- CSS puro com custom properties (`src/styles/variables.css`)
- Tipografia: Space Grotesk, Inter e JetBrains Mono (Google Fonts)

## Personalização dos dados

Todas as informações exibidas no site ficam centralizadas em `src/data/`:

- `src/data/profile.js`: nome, iniciais (usadas no logo e favicon dinâmico), cargo, disponibilidade, biografia, e-mail, links sociais e metadados de SEO (`siteTitle`, `siteDescription` e `siteUrl` opcional para `canonical` e `og:url`).
- `src/data/projects.js`: lista de projetos, descrições, tecnologias, links (`github` e `demo`) e imagens opcionais (`image`).
- `src/data/skills.js`: categorias e itens de habilidades técnicas.
- `src/data/journey.js`: itens da linha do tempo de trajetória e experiências.

Para refletir as iniciais também antes da execução do JavaScript (ex.: crawlers), atualize o texto de `public/favicon.svg`.

## Instalação

Pré-requisito: Node.js instalado.

```bash
npm install
```

> No Windows PowerShell, caso `npm` esteja bloqueado pela política de execução de scripts, utilize `npm.cmd`.

## Execução local

```bash
npm run dev
```

Para validar o código com análise estática:

```bash
npm run lint
```

## Build de produção

```bash
npm run build
```

Para visualizar o build gerado em `dist/`:

```bash
npm run preview
```

## Publicação na Vercel

A configuração padrão do Vite (`vite.config.js`) já é suficiente para a Vercel, pois o projeto é uma aplicação estática de página única com navegação por âncoras (`#inicio`, `#sobre`, `#habilidades`, `#projetos`, `#trajetoria`, `#contato`) e gera saída em `dist/`. Não é necessário adicionar `vercel.json` neste momento.

Passos para publicar:

1. Preencha seus dados reais em `src/data/profile.js`, `src/data/projects.js`, `public/favicon.svg` e `index.html`.
2. Inicialize um repositório Git e envie o código para GitHub, GitLab ou Bitbucket.
3. Na Vercel, importe o repositório.
4. Confirme as configurações detectadas automaticamente:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Clique em **Deploy**.

Após definir o domínio final, preencha `siteUrl` em `src/data/profile.js` (e, se desejar, adicione uma imagem de compartilhamento em `public/og-image.png` e descomente a tag `og:image` em `index.html`).
