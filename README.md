# Elmwood Apartments - dashboard

A self-contained static site (React + Vite). No third-party hosting platform or runtime is needed: `npm run build` produces plain HTML, JS and CSS in `dist/`.

## Build locally

```bash
cd elmwood-apartments
npm install
npm run build      # output in dist/
npm run preview    # optional: preview the build
```

A local build uses relative asset paths (`base: './'`), so the `dist/` folder works from any folder or domain root.

## Deploy to GitHub Pages (recommended)

1. Create a new GitHub repository for this property (for example `elmwood-apartments`). Private or public both work for the build; GitHub Pages on a private repo needs a paid GitHub plan.
2. Push this folder to the `main` branch:
   ```bash
   cd elmwood-apartments
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
3. Open the repo's **Actions** tab. The "Deploy to GitHub Pages" workflow (`.github/workflows/deploy.yml`) runs on every push to `main`, builds the site and publishes `dist/` to a `gh-pages` branch. Wait for it to turn green.
4. In the repo go to **Settings -> Pages -> Build and deployment -> Source: Deploy from a branch**, choose branch **`gh-pages`** and folder **`/ (root)`**, then Save.
5. After a minute the site is live at `https://<your-username>.github.io/<repo-name>/`.

The workflow sets `GITHUB_REPOSITORY` automatically, so the build uses `/<repo-name>/` as its base path. No config change is needed.

### Custom domain (optional)

In Settings -> Pages enter your domain under **Custom domain** and add the DNS record GitHub shows. For a domain at the root (for example `elmwood-apartments.example.com`), change `base` in `vite.config.ts` to `'/'`, commit and push.

### Updating the numbers

Edit `src/App.tsx` (the data block near the top), commit and push to `main`; the workflow republishes automatically.

## Other hosts

Cloudflare Pages / Netlify / Vercel: build command `npm run build`, output directory `dist`. Or drag-and-drop the built `dist/` folder.
