# CV — Alexander Rousseau

Personal CV site built with [Astro](https://astro.build) and [Tailwind CSS](https://tailwindcss.com).
Design based on [dstotijn/astro-cv](https://github.com/dstotijn/astro-cv) (MIT).

## Develop

```sh
npm install
npm run dev      # http://localhost:4321
```

## Editing content

- Name, title, contact, summary: `src/data/profile.ts`
- Technical knowledge: `src/data/technical-knowledge.ts`
- Certifications: `src/data/certifications.ts`
- Experience: one markdown file per job in `src/content/jobs/`
  (frontmatter: `role`, `organization`, `orgURL`, `from`, `to` — omit `to` for the current job)

## Build & deploy

GitHub Pages serves this repo from the **repo root** (Pages source: branch
`main`), so the built files (`index.html`, `_astro/`, `CNAME`, …) are committed
at the root. After editing content, run:

- `npm run publish` — build, sync built files to the root, stage everything
- `npm run deploy` — same, plus commit and push (custom message: `npm run deploy -- "Message"`)

`.github/workflows/cv.yaml` runs a CI build check on every push (it does not
deploy — the branch itself is the deploy).
- PDF: use the browser's print dialog — print styles are included
