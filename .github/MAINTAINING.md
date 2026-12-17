# Maintaining the site

Everything you'd normally change is in **one file: `js/content.js`**. Edit it on GitHub (open the file, click the pencil, commit) and the site redeploys in a minute or two.

## Common updates

**New role.** In `experience.roles`, copy the first `{ ... },` block, paste it at the top and edit it. Then update `home.role` (the line under your name).

```js
{
  org: "Company · Team",
  title: "Your title",
  dates: "Jan 2027 – Present",       // short month names keep the dates column tidy
  location: "Toronto",
  points: [
    "One result per line, with a number where there is one.",
  ],
  focus: "Three or four areas, comma-separated",
  // links: [{ label: "Project name", href: "#work:project-slug" }],   // optional
},
```

**New figure.** Add a row to `figures.rows` (`year`, `label`, `value`). Keep values short: `3,000+`, `$4.96M`.

**New project.** Add a row to `work.items`. Give it `paragraphs` to make it open in place, or only a `link` to make the row a straight link. A `slug` lets a role link to it with `"#work:<slug>"`. Leave `year: ""` if unsure; it shows as a dash.

**Credentials, capabilities, outside work, contact.** `education.rows`, `skills.categories`, `outside.items`, `contact.rows`.

**Résumé.** Replace the PDFs in `assets/resume/`, keeping the file names.

Keep the commas, quotes and brackets intact. If the page goes blank after an edit, a missing comma or quote is almost always the cause.

## House style

- Copy is plain and specific: what you did, for whom, and the number. No "leveraging", "cutting-edge" or "passionate".
- Monospace is for figures, dates and labels only.
- Colours live in `css/theme.css`. Light is "Bay Street Broadsheet"; dark is "After-Hours Terminal". Swap `--accent` to `#8c2d19` for FT oxblood instead of navy.

## Deploying

`.github/workflows/pages.yml` deploys every push to `main` (Settings → Pages → Source: GitHub Actions). It swaps `?v=dev` on CSS/JS links for the commit hash so visitors never get stale files.

## Files

```
index.html          Page skeleton: a masthead and numbered sections that js/site.js fills
js/content.js       All text and links  ← the only file you normally edit
js/site.js          Renders content.js; row toggles, theme, local clock, current-section underline
js/experiment.js    The calibration exhibit (its questions live in content.js)
js/theme-init.js    Applies the saved light/dark choice before first paint
css/theme.css       Colour, type, spacing and layout tokens
css/site.css        Layout and components
assets/             Headshot and résumé PDFs
```

Preview locally with `python3 -m http.server` in the repo folder, then open http://localhost:8000.
