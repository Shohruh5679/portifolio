# Shohruh Yovbosarov — Portfolio

**Status: Completed — static portfolio scope; maintained as projects evolve.**

**[Live portfolio](https://portifolio-phi-topaz-15.vercel.app/)** · **[Xiva Bron browser demo](https://portifolio-phi-topaz-15.vercel.app/demos/xiva-bron/)**

The live portfolio and bundled venue demo are reachable. The venue demo stores reservations only in the browser; the contact form does not send messages. This repository showcases projects without providing their production backends.

A responsive, static portfolio built with React, TypeScript, Vite, Tailwind CSS and Lucide React. All portfolio content is local frontend data. No backend, API calls, authentication or database.

The current interface uses a navy and ice-blue winter palette, local CSS project artwork, and a subtle canvas snowfall layer. Snow can be stopped with a persistent toggle, respects reduced-motion preferences, and pauses in a hidden tab. Links and controls remain clickable through the decorative layer. Project notes describe purpose, implementation and current scope in English, Uzbek and Russian.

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

The current contact section links to Telegram and email and provides an email-copy button. It sends no form submissions. Visitors can use the social and contact links directly.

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
npx playwright test tests/winter.spec.ts tests/localization.spec.ts tests/project-evidence.spec.ts
```

Playwright starts a local Vite dev server and checks project filtering, expandable project notes, the original Xiva Bron demo, language switching, snowfall controls, reduced motion and responsive overflow. Axe checks the winter control on desktop and mobile. These targeted automated checks do not establish complete accessibility compliance.

Run `npm run format` to format the editable source files with Prettier.

## Contributing

For a correction or improvement, describe the affected section in an issue and keep content changes separate from visual changes. Verify project claims against the linked source, run `npm run build` and the browser checks above, and include real screenshots when changing the UI. Do not add credentials or unsupported experience claims.

## Winter profile alignment

The current `src/App.tsx` entry point uses the navy and ice-blue palette shared with the [GitHub profile](https://github.com/Shohruh5679). Project cards have short, expandable notes in English, Uzbek and Russian, with implemented features and current limitations stated separately.

`src/components/WinterEffects.tsx` draws subtle snowfall across the viewport. The canvas ignores pointer input, so project filters and links remain usable. The fixed snow button toggles the effect and saves that preference locally. A system reduced-motion preference overrides an earlier opt-in. Rendering stops in a hidden tab; smaller or lower-powered devices use fewer particles. `src/winter.css` contains the theme and control styling. No screenshot assets or extra animation dependency are required.

Validation for the current winter interface:

```sh
npm run build
npx playwright test tests/winter.spec.ts tests/localization.spec.ts tests/project-evidence.spec.ts
```

Some older cinematic test files target an earlier interface. The commands above cover the current entry point, project evidence, language switching, snowfall controls, reduced motion and responsive layout.
