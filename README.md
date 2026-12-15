# Rafik Gatri · Developer Portfolio

**Live site: [rafikgatri.vercel.app](https://rafikgatri.vercel.app)**

My personal portfolio as a full-stack developer (FastAPI, Angular, React). I'm a
BTS Informatique de Gestion student at Collège LaSalle in Tunis, open to a
final-year internship (PFE) and to freelance or part-time work.

The site is bilingual (French and English) and shows:

- **Projects:** IronLog (AI workout tracker), KAMA CI biometric attendance
  system, a payment approval workflow prototype, the LOGIN Challenge app and the
  Allence AI code-review platform
- **Experience:** KAMA CI, Allence Tunisie, LOGIN Challenge, SOTETEL
- **Education and certifications:** BTP then BTS at Collège LaSalle, DGAC A1/A3
  drone pilot certificate
- **CV:** a downloadable PDF, kept in French

Company projects (KAMA CI, Allence) are company property. Their code stays
private, and the KAMA screenshots use demo data only.

---

## Stack

React 18 · Vite 6 · TypeScript · Tailwind CSS v4 · no backend · deployed on Vercel

- French / English switch, light and dark themes (both remembered)
- Accessible: semantic HTML, keyboard focus states, skip link, good contrast
- Mobile-first and responsive
- SEO and Open Graph meta, PNG share image, `robots.txt`
- Scroll-reveal motion that respects `prefers-reduced-motion`

## Run it locally

Requires **Node.js 18+**.

```bash
npm install      # install dependencies
npm run dev      # dev server on http://localhost:5173
npm run build    # type-check + production build into /dist
npm run preview  # preview the production build
```

## Project structure

```
public/
├─ cv-rafik-gatri.pdf      # CV served by the "Download CV" button
├─ og-image.png / .svg     # social share image (1200×630)
├─ ironlog/  kama/         # project screenshots
└─ favicon.svg, robots.txt
src/
├─ components/             # Sidebar, Hero, About, Skills, Projects, Experience, Contact, Footer…
│  └─ ui/                  # Section, Reveal, icons
├─ data/                   # all content lives here
│  ├─ profile.ts           # title, pitch, bio, contact links, CV path
│  ├─ skills.ts            # grouped skills
│  ├─ projects.ts          # project cards and link states
│  └─ experience.ts        # experience, education, certifications
├─ i18n/                   # FR/EN strings and language provider
├─ hooks/                  # theme, active section
└─ App.tsx, main.tsx, index.css
index.html                 # SEO / Open Graph meta, fonts
vercel.json, netlify.toml
```

## Updating content

Almost everything is in `src/data/`, with each text written as `{ fr, en }`.
Interface labels are in `src/i18n/strings.ts`.

Each project link (`demo`, `github`, `screenshots`) has one of four states:

| State | Renders as | Use for |
| --- | --- | --- |
| `{ type: "live", href: "https://…" }` | active button | a real demo or repo |
| `{ type: "soon" }` | "(soon)" placeholder | a link coming shortly |
| `{ type: "private" }` | locked "Private" label | company-owned work |
| `{ type: "none" }` | hidden | nothing to show |

A project with no link at all shows no status badge.

To update the CV, replace `public/cv-rafik-gatri.pdf` and keep the file name.

## Deploy

Vercel builds every push: `main` goes to production at rafikgatri.vercel.app,
and each pull request gets its own preview link. `netlify.toml` is kept so the
site can also deploy on Netlify (build `npm run build`, publish `dist`).

## License

Personal project © Rafik Gatri. The code is free to reference; the content and
CV are not.
