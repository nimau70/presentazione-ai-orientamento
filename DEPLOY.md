# Deploy online — Cloudflare Workers + GitHub Pages (tutto automatico)

La presentazione è un sito statico che vive in **`public/`** (root del repo = file di config deploy).
Ogni `git push` su `main` pubblica automaticamente su **entrambi** gli URL:

- ☁️ **Cloudflare Workers**: `https://presentazione-ai-orientamento-dic2026.maurizio-nicoletta.workers.dev`
- 📄 **GitHub Pages**: `https://nimau70.github.io/presentazione-ai-orientamento/`

## Workflow automatici (già attivi nel repo)

| File | Cosa fa |
|---|---|
| `.github/workflows/cloudflare-workers.yml` | `wrangler deploy` su Cloudflare Workers (usa `wrangler.toml` + `worker.js`, asset da `public/`) |
| `.github/workflows/github-pages.yml` | deploy su GitHub Pages da `public/` (Actions ufficiali, senza secret) |

## Secret necessari (una volta sola)
GitHub → repo → **Settings → Secrets and variables → Actions → New repository secret**:
- `CLOUDFLARE_API_TOKEN` — Cloudflare dashboard → profilo → **API Tokens** → *Create Token* → template **Edit Cloudflare Workers**
- `CLOUDFLARE_ACCOUNT_ID` — Cloudflare dashboard → *Workers & Pages* → apri il worker → colonna destra in basso, **Account ID**

⚠️ Il token non va mai incollato in chat o nei file: solo nei Secret di GitHub.

## Forzare un deploy subito (senza push)
GitHub → **Actions** → scegli il workflow → **Run workflow**.

## Modifiche future
```bash
cd "Orientamento ITS /Presentazione per Orientamento/ai-orientamento"
# modifichi i file in public/ (index.html, css, js, assets...)
git add -A
git commit -m "descrizione modifica"
git push    # → deploy automatico su Cloudflare Workers E GitHub Pages
```

## Note
- Il sito resta apribile in locale: doppio click su `public/index.html` (i video YouTube richiedono internet).
- I video sono embed YouTube: non occupano spazio sull'hosting.
- Per un dominio custom su Cloudflare: dashboard → il worker → **Triggers** → *Custom Domains*.
