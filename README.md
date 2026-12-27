# Siddharth Singh — Portfolio

Personal portfolio site for Siddharth Singh (Software Engineer, PayU). Built with Astro, TypeScript, and Tailwind CSS.

## Develop

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Deploy to GitHub Pages

One-time setup on GitHub (logged in as `SIDDXSingh`):

1. Create a **public** repository named exactly `SIDDXSingh.github.io`.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Push this project:

```bash
cd /Users/siddxsingh/portfolio
git remote add origin https://github.com/SIDDXSingh/SIDDXSingh.github.io.git   # if not added
git push -u origin main
```

After the `Deploy to GitHub Pages` workflow finishes, the site is live at [https://siddxsingh.github.io](https://siddxsingh.github.io).