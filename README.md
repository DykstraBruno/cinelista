# Cinelista

[![CI/CD](https://github.com/DykstraBruno/cinelista/actions/workflows/main.yml/badge.svg)](https://github.com/DykstraBruno/cinelista/actions/workflows/main.yml)

**Site publicado:** <https://dykstrabruno.github.io/cinelista/>

Catálogo de filmes em cartaz no estilo dos sites oficiais de cinema,
construído com **Next.js (App Router)**. Exibe os filmes em cartaz e as
próximas estreias em uma grade de pôsteres e gera uma página de detalhe
para cada filme, com renderização estática (SSG) e SEO dinâmico.

## Funcionalidades

- **App Router** com página inicial (`app/page.tsx`) e rota dinâmica por
  filme (`app/filmes/[slug]/page.tsx`).
- **Data fetching** em Server Components assíncronos, lendo o catálogo
  local em `data/filmes.json` através da camada `lib/filmes.ts`.
- **SSG** via `generateStaticParams` + `force-static`: cada filme é
  pré-renderizado em tempo de build.
- **SEO dinâmico** com `generateMetadata`, definindo `title` e
  `description` próprios por filme, além de metadados Open Graph.
- Grade de pôsteres com destaque, seções **Em Cartaz** / **Em Breve**,
  classificação indicativa, duração, gênero, sinopse, direção e elenco.

## Estrutura

```
app/
  layout.tsx               layout raiz (cabeçalho, rodapé, metadados base)
  page.tsx                 catálogo: destaque + grades Em Cartaz / Em Breve
  filmes/[slug]/page.tsx   página do filme + generateMetadata + SSG
components/
  poster-filme.tsx         pôster do filme (gera capa a partir das cores)
  cartao-filme.tsx         cartão clicável usado nas grades
data/
  filmes.json              catálogo de filmes
lib/
  filmes.ts                acesso aos dados e formatadores
tests/                     testes automatizados (Vitest)
.github/workflows/
  main.yml                 pipeline de CI/CD
```

## Rodando localmente

```bash
npm ci
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

Para gerar o build de produção:

```bash
npm run build
npm start
```

Para validar o código, como a pipeline faz:

```bash
npm run lint
npm run test
```

## Pipeline de CI/CD

O workflow [`main.yml`](.github/workflows/main.yml) roda no GitHub Actions
a cada push ou pull request na branch `main`:

1. **CI**: instala as dependências (`npm ci`) e executa lint
   (`npm run lint`), testes (`npm run test`) e build (`npm run build`).
2. **CD**: somente em push e se o CI passar, publica o site no GitHub Pages.

O histórico de execuções fica na
[aba Actions](https://github.com/DykstraBruno/cinelista/actions).

### Secrets e variáveis

- `GITHUB_TOKEN`: autentica o deploy. O GitHub gera esse secret
  automaticamente a cada execução, então não é preciso cadastrá-lo.
- `PAGES_BASE_PATH`: definida no próprio workflow. Ativa a exportação
  estática do Next.js com o caminho `/cinelista` usado pelo GitHub Pages.

Para usar a pipeline em um fork, selecione **GitHub Actions** em
**Settings → Pages → Source**.
