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

## GitHub Pages deployment

The GitHub Actions workflow deploys the site when changes are pushed to `main`. In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The project is configured for the repository path `/AhmedEbeedy`.

The former public `/api/chat` endpoint has been removed. It accepted unauthenticated requests that could trigger paid OpenAI usage and was not connected to the portfolio UI.
