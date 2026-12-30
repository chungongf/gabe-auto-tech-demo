# Gabe Auto Tech — website demonstration concept

Independent static website demonstration prepared for **Gabe Auto Tech** in Apopka, FL.

This is **not** an official or live business website.

## Shop facts used on the site

- Address: 2441 S Orange Blossom Trail, Apopka, FL 32703
- Phone: (407) 445-6061
- Email: gabeautotech@aol.com

Services, hours, service area, and imagery are placeholders to confirm with the owner.

## Local development

```bash
npm ci
npm run dev
```

The app is configured for GitHub Pages at:

`https://chungongf.github.io/gabe-auto-tech-demo/`

```bash
npm run build
```

The static export is written to `out/`.

## GitHub Pages

The workflow in `.github/workflows/deploy-pages.yml` builds the site and deploys `./out` on pushes to `main`.

`next.config.ts` sets `output: "export"`, `basePath: "/gabe-auto-tech-demo"`, `assetPrefix: "/gabe-auto-tech-demo/"`, unoptimized images, and trailing slashes. `public/.nojekyll` is included so GitHub Pages serves `_next` assets.
