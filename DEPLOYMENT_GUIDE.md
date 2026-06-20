# Deployment Guide

## Prerequisites
- Node.js 18+
- A GitHub account
- A Vercel or Netlify account (free tier works)

## 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit: Urban Brew Cafe"
git branch -M main
git remote add origin https://github.com/<your-username>/urban-brew-cafe.git
git push -u origin main
```

## 2. Deploy on Vercel
1. Go to https://vercel.com/new
2. Import your GitHub repository
3. Framework preset: **Vite**
4. Build command: `npm run build`
5. Output directory: `dist`
6. Click **Deploy** — your site is live in ~30 seconds.

Custom domain: Project → Settings → Domains → Add.

## 3. Deploy on Netlify
1. Go to https://app.netlify.com/start
2. Pick your repository
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Click **Deploy site**.

Add a `public/_redirects` file with:
```
/*    /index.html   200
```
so client-side routes (e.g. /menu) work on refresh.

## 4. Deploy on GitHub Pages (optional)
```bash
npm install --save-dev gh-pages
```
Add to `package.json` scripts:
```json
"predeploy": "npm run build",
"deploy": "gh-pages -d dist"
```
Set `base: '/urban-brew-cafe/'` in `vite.config.js`, then:
```bash
npm run deploy
```

## 5. Environment & SEO Checklist
- Update `<title>` and `<meta description>` in `index.html`
- Replace social/contact info in `src/components/Footer.jsx` and `src/pages/Contact.jsx`
- Swap placeholder images in `src/data/menu.js` and `src/data/gallery.js`
- Add `favicon.ico` to `/public`
- Generate `sitemap.xml` and `robots.txt` for production
