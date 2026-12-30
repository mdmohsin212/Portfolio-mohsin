# Md Mohsin · AI/ML portfolio

A static React and Vite site about computer vision and multimodal systems. It uses JavaScript, Tailwind CSS 3 through PostCSS, and a locally bundled Latin subset of Inter Variable. The page needs no backend, secrets or model service.

## Local development

Use npm with Node.js 20.19+ on the 20.x line, or 22.12+.

```sh
npm ci
npm run dev
```

Run these checks and review the production build locally.

```sh
npm run lint
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open [the preview](http://127.0.0.1:4173/). Vite writes static assets to `dist/`. The existing Vercel configuration supports the single page. All sections use fragment links, including `#experience` for education.



`public/preview.png` is a locally rendered 1200 × 630 share graphic using that still, the site typography and `public/favicon.svg`. Update the PNG and image alt text together if the design changes. The original `public/b.png` is unused.