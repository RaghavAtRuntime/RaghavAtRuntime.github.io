# Maintaining the site

Internal notes for editing and deploying the portfolio. The public overview is the root [`README.md`](../README.md). This file lives in `.github/`, which the Pages deploy leaves out of the published site.

A static site with no build step. Open `index.html` in a browser, or serve the folder with any static server (`python3 -m http.server`).

## Deploying

`.github/workflows/pages.yml` deploys every push to `main`. It replaces the `?v=dev` on CSS/JS links with the commit hash, so visitors never mix a new page with old cached files. Keep `?v=dev` on any new `css/` or `js/` link you add.

For the workflow to publish, set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** (once). If Pages is left on "Deploy from a branch", the site still publishes from `main`; `.nojekyll` stops Jekyll from touching the files, but the `?v=dev` cache-busting won't run.

## Project structure

```
index.html            Homepage shell: empty containers that js/site.js fills in

css/
  theme.css           Light palette, fonts and widths (edit colours here)
  theme-dark.css      Dark palette (all pages)
  site.css            Homepage styles
  article.css         Styles shared by every standalone article page

js/
  content.js          All homepage text, links and lists (edit copy here)
  icons.js            Inline SVG icon markup
  theme-init.js       Applies the saved light/dark choice before first paint
  site.js             Renders content.js into index.html; theme toggle, carousels, nav menu,
                      hero threshold chart, scroll reveals and count-up figures
  experiment.js       "Try it yourself" calibration experiment
  comments.js         Browser-local comment box on field notes
  article.js          Reading-progress bar and reading time on article pages

case-studies/         Full write-ups linked from "Case studies"
notes/                Field notes linked from the Notes carousel

assets/
  covers/             Field-note cover illustrations (SVG)
  images/             Headshot and Off the Clock illustrations
  resume/             Resume PDFs (AI & data science, strategy & finance)
```

## Editing content

Almost all homepage text lives in `js/content.js`. Edit the text between the quotes, keeping the commas and brackets intact, then refresh the browser.

| To change…                   | Edit in `js/content.js`                                    |
| ---------------------------- | ---------------------------------------------------------- |
| Hero text, facts, buttons    | `home`                                                     |
| Featured carousel            | `home.featured.items`                                      |
| Skill cards on the homepage  | `home.skillsPreview.items` (icons are in `icons.js`)       |
| Case studies                 | `caseStudies.items`                                        |
| "From the workbench" list    | `caseStudies.archive`                                      |
| Calibration experiment       | `experiment` (questions, answers, result copy, study bars) |
| Field notes carousel         | `blog.items`                                               |
| Off the Clock cards          | `creativeWork.items`                                       |
| About, skills, experience    | `about`                                                    |
| Contact links, footer        | `contact`, `footer`                                        |

### Add a case study

Add an object to `caseStudies.items`:

```js
{
  slug: "my-new-project",            // used for #case-studies:my-new-project links
  title: "My New Project",
  meta: "Where · what",
  paragraphs: ["First paragraph.", "Second paragraph."],
  tags: ["Forecasting", "Python"],
  detail: { href: "case-studies/my-new-project.html", label: "Read the case study" },
  // or an outside link: { href: "https://github.com/...", label: "View on GitHub", external: true }
},
```

Then copy `case-studies/mje-triage.html` to `case-studies/my-new-project.html` and edit it. Link to the case study from anywhere with `href: "#case-studies:my-new-project"`.

### Add a field note

Copy a page in `notes/`, then add an item to `blog.items` with a `slug`, `title`, `meta`, `image` (a cover in `assets/covers/`) and `link.href`. The first four notes appear in the carousel; any after that are listed under "More notes".

### The hero chart

The two curves in `index.html` are pre-drawn normal distributions. Their means and spreads must match `CLEAN` and `REJECT` in `setupHeroThreshold()` in `js/site.js`, which computes the readout. They're illustrative, not real data.

### Resume PDFs

`assets/resume/` holds PDF exports of the two resumes. Replace them with fresh exports from Word whenever the resume changes (keep the file names, or update the links in `content.js` and `index.html`).
