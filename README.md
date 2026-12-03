# Ahmed Ebeedy Portfolio

A single-page portfolio built with Next.js and exported as a static site for GitHub Pages. It includes service areas, selected web projects, training, and contact links.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build

```bash
npm run build
```

The static site is generated in `out/`.

## Deployment

### Vercel

Import this repository into Vercel and deploy with the default Next.js settings. Vercel builds the project from the repository root and serves it from `/`, so do not set `NEXT_PUBLIC_BASE_PATH` in Vercel.

### GitHub Pages

The GitHub Actions workflow deploys the static site when changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The workflow sets `NEXT_PUBLIC_BASE_PATH=/AhmedEbeedy` for the repository path; Vercel leaves it unset.

The former public `/api/chat` endpoint has been removed. It accepted unauthenticated requests that could trigger paid OpenAI usage and was not connected to the portfolio UI.
