# Portfólio · Luana Mendes

Site de uma página para a fisioterapeuta Luana Mendes (pilates), feito com Astro, HTML, CSS e JavaScript puro.
O único canal de contato é o WhatsApp.

## Rodar localmente

Precisa do Node.js 22.23.4 ou mais recente (veja `.nvmrc`).

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # gera a pasta dist/ para publicar
npm run preview   # testa o build final, já com a política de segurança ativa
npm run audit     # procura falhas de segurança conhecidas nas dependências
```

## Onde editar

| O quê | Arquivo |
| --- | --- |
| Nome, CREFITO, **número do WhatsApp**, mensagem pronta, e-mail de privacidade, Instagram | `src/config.ts` |
| Textos e serviços da página inicial | `src/pages/index.astro` |
| Política de Privacidade | `src/pages/privacidade.astro` |
| Cores e fontes | `src/styles/global.css` (variáveis no topo) |
| Fotos | `src/assets/fotos/` (o Astro converte para WebP no build) |

> `src/config.ts` vai para o GitHub. Não coloque nele senhas nem tokens.

## Segurança

- **Content-Security-Policy restrita:** o site só carrega arquivos de si mesmo. Não há script nem estilo embutido no HTML (`astro.config.mjs` garante isso), então a política não precisa de `unsafe-inline`.
- **Cabeçalhos HTTP de segurança** (HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy, COOP etc.) em `public/_headers` (Netlify e Cloudflare Pages) e `vercel.json` (Vercel). No GitHub Pages, que não aceita cabeçalhos, a CSP vai por `<meta>`.
- **Sem serviços de terceiros:** as fontes são instaladas pelo npm (`@fontsource-variable`), em vez de virem do Google Fonts.
- **Links externos** com `rel="noopener noreferrer"`.
- **Dependências:** o Dependabot (`.github/dependabot.yml`) abre atualizações toda semana, e o workflow `.github/workflows/build.yml` roda `npm audit` e o build a cada push.

Se você trocar os cabeçalhos, mantenha `public/_headers` e `vercel.json` iguais.

## LGPD

- O site não usa cookies, formulários, analytics nem rastreadores, então não precisa de banner de cookies.
- A página `/privacidade` explica o tratamento de dados pelo WhatsApp, as bases legais (inclusive para dados de saúde), o tempo de guarda e os direitos do titular.
- Se um dia você adicionar Google Analytics, Pixel da Meta, mapa incorporado ou formulário, atualize a política (e, se houver cookies não essenciais, peça consentimento antes de carregá-los). Lembre também de liberar o domínio novo na CSP.

## Publicar

1. Crie um repositório no GitHub e envie este projeto (veja abaixo).
2. Na Netlify, Vercel ou Cloudflare Pages, importe o repositório.
   - Comando de build: `npm run build`
   - Pasta publicada: `dist`
3. Troque `site` em `astro.config.mjs` pelo domínio final.

```bash
git init
git add .
git commit -m "Primeira versão do portfólio"
git branch -M main
git remote add origin git@github.com:SEU-USUARIO/portfolio-luana-mendes.git
git push -u origin main
```

Depois do primeiro push, ative em **Settings → Code security** do repositório: *Dependabot alerts*, *Secret scanning* e *Private vulnerability reporting*.

## Direitos

As fotos e os textos pertencem a Luana Mendes, e todos os direitos são reservados. Eles não podem ser reutilizados sem autorização, mesmo que o repositório seja público.
