# Portfólio

Site pessoal em português e inglês: projetos, experiência e contato.

Next.js com exportação estática (`out/`), publicado no Cloudflare Pages a cada push na `main`. A única parte que roda no servidor é `functions/[[path]].js`, que manda quem entra sem idioma para `/pt` ou `/en`.

```bash
npm install
npm run dev      # http://localhost:3000/pt
npm run build    # gera out/
```

- Textos: `messages/pt.json` e `messages/en.json`.
- Projetos: `src/lib/projects.ts`.
- Endereço do site: `siteUrl` em `src/lib/i18n.ts`.
- Imagens de compartilhamento: `marca/criativos/og/og.html`, com o comando no próprio arquivo.
