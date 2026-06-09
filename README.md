# Raheeb Aslam Portfolio

Modern React portfolio built with Vite.

## Local development

```bash
npm install
npm run dev
```

Open the local URL shown by Vite.

## Production build

```bash
npm run build
npm run preview
```

The optimized output is generated in `dist/`.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. Sign in at [vercel.com](https://vercel.com) with GitHub.
3. Select **Add New > Project** and import the repository.
4. Vercel should detect **Vite** automatically.
5. Confirm these settings:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
6. Select **Deploy**.
7. In **Project Settings > Domains**, connect a custom domain if needed.

Every push to the production branch will create a new production deployment. Pull requests receive preview deployments automatically.

## Content updates

Portfolio content is stored in `src/App.jsx`. Styling is in `src/styles.css`.

