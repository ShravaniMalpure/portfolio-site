# Shravani Malpure: Data Analyst Portfolio

Portfolio website built with **Next.js (App Router) + TypeScript**, plain CSS, fully static pages, no database and no API keys.
It is ready to deploy on **Vercel** (zero config beyond `vercel.json`).

Pages: Home (about, skills, featured projects, dashboard projects, experience, education, contact) and **Projects** (all 11 projects with filter, plus a detail page per project with charts and dashboard images).

## Run locally
Needs Node.js 20 or newer.
```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static pages)
npm start        # serve the production build
```

## Where to edit things (all content is in `data/`)
| File | What it controls |
|---|---|
| `data/site.json` | name, tagline, email, **social links**, GitHub username, site URL |
| `data/resume.json` | skills, resume projects, experience, virtual internships, education |
| `data/projects.json` | the list of projects, including each card's `insight` (add a new object to add a project) |
| `public/projects/<slug>/` | the images used for each project |
| `public/Shravani-Malpure-Data-Analyst-Resume.pdf` | resume download (replace the file to update it) |

### Add a project later
1. Copy its chart or dashboard screenshots into `public/projects/<slug>/`.
2. Add an entry to `data/projects.json` (copy an existing one; `num`, `slug`, `title`, `summary`, `tech`, `images`...).
3. Save. The card, the filter and the detail page appear automatically.

### Dashboard previews and links
In `data/resume.json`, each dashboard has `image` and `repo` fields. Put a screenshot in `public/projects/dashboards/`, set `image` to its path (for example `/projects/dashboards/sales.png`), and set `repo` to a link if there is one. Empty fields are hidden.

## Deploy
Vercel redeploys automatically when `main` is updated.

## Honesty notes
- Every analytics project is built on synthetic or simulated data and says so on its card and page.
- Charts for projects 02, 03 and 11 were drawn from those projects' real output files with `scripts/make_charts.py` (those projects have no chart images of their own). Other images are copied from each project's own reports.
- Your phone number is on your resume but is not shown on the website. Add it to `data/site.json` and `app/page.tsx` only if you want it public.

## Profile photo

Drop your photo at `public/profile.jpg` (exact filename, lowercase). Use a square image, about 600x600 px, face centred, under 300 KB. It is cropped to a circle in the hero card and the About section. If the file is missing, your initials are shown instead.
