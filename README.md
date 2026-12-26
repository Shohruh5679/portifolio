# Shohruh Yovbosarov — Portfolio

**Status: Completed — static portfolio scope; maintained as projects evolve.**

**[Live portfolio](https://portifolio-phi-topaz-15.vercel.app/)** · **[Xiva Bron browser demo](https://portifolio-phi-topaz-15.vercel.app/demos/xiva-bron/)**

The live portfolio and bundled venue demo are reachable. The venue demo stores reservations only in the browser; the contact form does not send messages. This repository showcases projects without providing their production backends.

A responsive, static portfolio built with React, TypeScript, Vite, Tailwind CSS and Lucide React. All portfolio content is local frontend data. No backend, API calls, authentication or database.

The Cinematic AI design uses a brighter midnight-blue palette and a locally generated Three.js chrome torus. The 3D scene loads separately from the main page and includes pointer response, slow rotation, orbiting particles and scroll-driven scaling. Rendering pauses offscreen or in a hidden tab; mobile devices use fewer strands and particles and a capped pixel ratio. Reduced-motion preferences stop animation, and an SVG illustration is shown if WebGL is unavailable. Cards have pointer lighting and subtle tilt, hero buttons have magnetic motion, and a slim bar tracks scroll progress.

## Run locally

Use Node.js 22.12+ (Node.js 24 is supported).

```sh
npm install
npm run dev
```

Open the address printed by Vite, normally http://127.0.0.1:5173.

On Windows, if PowerShell blocks `npm.ps1`, use `npm.cmd install` and `npm.cmd run dev` or use Command Prompt. No execution-policy change is needed.

## Edit content

- `src/data/profile.ts`: bio, social links, achievements, areas of interest and contact copy.
- `src/data/projects.ts`: project descriptions, features, technologies, categories and links.
- `src/data/skills.ts`: skill groups.
- `src/data/journey.ts`: timeline entries and ambitions.
- `src/styles.css`: design tokens, component styles and responsive layouts.

Project cards use CSS artwork. `Xiva Bron` includes its original static demo under `public/demos/xiva-bron/`; its browser-only reservations are not sent to venues. Short case studies for Restaurant POS, Heritage Voice and Xiva Bron are in `src/data/caseStudies.ts`; copy is available in English, Uzbek and Russian.

The contact form validates inputs locally and shows a demo notification. It does not send, store or transmit messages. Visitors can contact Shohruh through the provided social links.

## Production build

```sh
npm run build
npm run preview
```

`dist/` is the complete static site. Fonts and visuals are bundled locally, with no external asset dependencies.

- **Vercel:** select the Vite preset, build command `npm run build`, output directory `dist`.
- **Netlify:** build command `npm run build`, publish directory `dist`.
- **GitHub Pages:** build and publish the contents of `dist` using the Pages Actions workflow or your preferred deployment method. Relative asset paths (`base: './'`) support a repository subdirectory. No SPA rewrite is required because navigation uses in-page anchors.

## Browser checks

```sh
npx playwright install chromium
npm run test:e2e
```

Playwright starts a local Vite dev server and checks project filtering, project modal keyboard behavior, the demo form, mobile navigation, reduced motion and responsive overflow. Axe checks the page and project dialog for WCAG A/AA accessibility issues on desktop and mobile. Automated checks complement manual screenshot review; they do not prove complete accessibility compliance.

Run `npm run format` to format the editable source files with Prettier.

## Contributing

For a correction or improvement, describe the affected section in an issue and keep content changes separate from visual changes. Verify project claims against the linked source, run `npm run build` and the browser checks above, and include real screenshots when changing the UI. Do not add credentials or unsupported experience claims.
