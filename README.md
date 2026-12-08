# Fardin Pirjade — portfolio

Static site built with [Astro](https://astro.build). Design and decisions: see `PORTFOLIO_BRIEF.md`.

## Run it on your laptop

```powershell
npm install
npm run dev
```

Then open http://localhost:4321. The page reloads as you save files.

## Where things live

| What | File |
|---|---|
| Name, intro, phone, links, highlights, experience, skills, hero collage | `src/data/site.ts` |
| Projects (one file each) | `src/content/projects/*.md` |
| Photos | `public/images/projects/<project-name>/` |
| Resume PDF | `public/resume.pdf` |
| Colours and fonts | `src/styles/global.css` |

## Add a project

1. Copy any file in `src/content/projects/`, rename it (the file name becomes the URL: `my-robot.md` → `/projects/my-robot/`).
2. Edit the fields at the top: `title`, `where`, `summary`, `tech`, `cats` (any of `iot`, `pcb`, `robotics`, `medtech`, `radio`), `order`, and `featured: true` for a double-width card. Optional: `badge` (a short label on the card photo, e.g. "Conference paper") and `award` (a highlighted panel with photos on the project page; see `frc-robots.md`). Achievements on the home page live in `awards` in `src/data/site.ts`.
3. Write the story below the `---` line in Markdown.

## Add photos

1. Put images in `public/images/projects/<project-name>/` (JPG or WebP, about 1600px wide, under 400 KB).
2. In the project's `.md` file add:

```yaml
cover: /images/projects/air-quality-monitor/cover.jpg
gallery:
  - src: /images/projects/air-quality-monitor/pcb.jpg
    caption: Bare PCB before assembly
```

The cover also appears in the hero collage and the experience chips automatically.

## Publish on GitHub Pages

1. Create a repo named `fardin-pirjade.github.io` and push this folder to `main`.
2. In the repo: Settings → Pages → Source: **GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site via `.github/workflows/deploy.yml`.
