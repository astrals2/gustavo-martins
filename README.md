# Portfólio — Gustavo Martins

Site estático (Astro + TypeScript + Tailwind CSS), sem backend. PT em `/`, EN em `/en/`.

## Rodar

Precisa de Node 22.12 ou mais novo.

```bash
npm install
npm run dev       # http://localhost:4321
npm test          # testes (terminal, Konami, dados)
npm run check     # tipos
npm run build     # gera dist/
npm run preview   # serve dist/
```

## Editar o conteúdo

| O quê | Onde |
|---|---|
| Projetos, contato, habilidades, trajetória | `src/data/projects.ts` |
| Textos da interface (títulos, botões, seção de IA) | `src/data/i18n.ts` |
| Prints e GIFs | `src/assets/shots/` |
| Vídeos | `public/media/` |
| Currículos | `public/curriculo-gustavo-martins.pdf` (PT) e `public/resume-gustavo-martins.pdf` (EN) |

Todo texto tem versão `pt` e `en`.

**Trocar um espaço reservado por um print:** salve o arquivo em `src/assets/shots/` e, no projeto, troque

```ts
slot('Print do estúdio de código', 'Code studio screenshot'),
```
por
```ts
shot('codit-estudio.png', 'Estúdio de código do Codit', 'Codit code studio'),
```

**Vídeo:** salve em `public/media/` e use
`clip('nome', 'poster.png', 'texto pt', 'texto en')`.
Vídeos não têm legenda; prefira clipes curtos sem fala.

**Novo projeto:** adicione um objeto em `projects`. O primeiro da lista é o destaque grande.
`playable: true` mostra "Jogar aqui"; só funciona se a demo não enviar `X-Frame-Options` nem bloquear `frame-ancestors`.

**Currículos:** os PDFs em `public/` são cópias sem telefone, porque qualquer pessoa pode baixá-los.
Ao atualizar, mantenha telefone, endereço e data de nascimento fora deles.

## Gerar imagens (usa o Chrome instalado)

```bash
npm run shots                        # refaz os prints de todas as demos (sobrescreve)
node scripts/capture.mjs veyrath 40000   # um projeto, esperando 40 s antes do print
node scripts/record.mjs              # regrava clipes brutos em .video/ e prints extras
npm run og                           # refaz public/og-pt.png e og-en.png
```

## Publicar na Vercel

1. Crie um repositório no GitHub e envie este projeto.
2. Em https://vercel.com/new, importe o repositório. A Vercel detecta Astro (build `npm run build`, saída `dist`).
3. Clique em **Deploy**.
4. Com domínio próprio, defina a variável `SITE_URL` (ex.: `https://seudominio.com`) e publique de novo.
   Sem ela, o site usa o domínio de produção da Vercel nas URLs de SEO e no sitemap.

O workflow em `.github/workflows/ci.yml` roda tipos, testes e build a cada push.

## Atalhos do site

`Ctrl+K` / `⌘K` abre a paleta. O terminal abre pelo rodapé (`help` lista os comandos).
Há um easter egg para quem conhece jogos antigos.
