# Md Mohsin · AI/ML portfolio


**Live site:** [mohsin416.vercel.app](https://mohsin416.vercel.app/) · [LinkedIn](https://www.linkedin.com/in/mohsin416/) · [Email](mailto:siam.mohsin2005@gmail.com)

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

## Editing

- `src/data.js` holds the identity, single resume URL, project links, example rules, evaluation rows, skills and education.
- `src/App.jsx` contains the introduction, background and contact copy. `src/uiComponents.jsx` contains navigation, icons and external links.
- `src/Projects.jsx` renders the case studies, figures and technical details. The signed count errors come from the local [WasteScope per-sequence report](https://github.com/mdmohsin212/WasteScope/blob/main/reports/tracking/T3_botsort/test/per_sequence.csv) rows in CSV order. Recheck the figure labels and scale if the evaluation changes.
- `src/RuleExample.jsx` switches between three local explanations for the same observation. The [PageToFrame controlled cases](https://github.com/mdmohsin212/PageToFrame/tree/main/reports/joint) and [NExT-GQA results](https://github.com/mdmohsin212/PageToFrame/tree/main/reports/video) are separate studies.
- `src/index.css` defines typography, layout, focus states and breakpoints. `index.html` holds metadata and absolute social URLs.

## Assets

`public/Md_Mohsin_Resume.pdf` is the original one-page resume. Replace it in place when updating the document. Vite serves it from the configured base path, and it will be publicly readable after deployment.

`src/TrackExample.jsx` draws an original three-step illustration of track reconnection. The bin ID is illustrative. The adjacent count chart uses measured results.

`public/parcel.webp` is a frame at 00:03 from the public [PageToFrame synthetic parcel clip](https://github.com/mdmohsin212/PageToFrame/blob/main/web/parcel.mp4), captured from the raw MP4 at 896 × 504. The site loads only the still. The rule example is illustrative and does not run inference.

`public/preview.png` is a locally rendered 1200 × 630 share graphic using that still, the site typography and `public/favicon.svg`. Update the PNG and image alt text together if the design changes. The original `public/b.png` is unused.
