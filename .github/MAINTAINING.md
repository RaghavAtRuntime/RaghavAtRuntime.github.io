# Maintaining the site

Everything you'd normally change is in **one file: `js/content.js`**. Edit it on GitHub (open the file, click the pencil, commit), and the site redeploys in a minute or two. No other file needs touching.

## Common updates

**New job or promotion.** In `experience.roles`, copy the first `{ ... },` block, paste it at the top of the list and edit it. Roles show newest first and are numbered automatically. Then update the `Role` line in `home.facts`.

```js
{
  org: "Company · Team",
  title: "Your title",
  dates: "Month YYYY – present",
  location: "Toronto",
  points: [
    "One achievement per line, ideally with a number.",
    "Another achievement.",
  ],
  tags: ["Skill", "Skill", "Skill"],
  // links: [{ label: "Project name", href: "#work:project-slug" }],   // optional
},
```

When a role ends, change `"... – present"` to the end month.

**New credential.** Add an item to `experience.education.items` (icons: `education`, `credential`, `role`).

**New project.** Add an item to `work.items` (shown as an expandable card) or a one-liner to `work.archive` (a link list). A card's `slug` lets you link to it from a role with `"#work:<slug>"`.

**Skills, hobbies, contact.** `skills.categories`, `creativeWork.items`, `contact.links`. Bump `footer.updated` when you like.

**Resume.** Replace the PDFs in `assets/resume/` with new exports from Word, keeping the same file names.

Keep the commas, quotes and brackets intact. If the page goes blank after an edit, a missing comma or quote is almost always the cause; your browser's developer console will point to the line.

## Deploying

`.github/workflows/pages.yml` deploys every push to `main`. Set **Settings → Pages → Build and deployment → Source** to **GitHub Actions** once. The workflow swaps the `?v=dev` on CSS/JS links for the commit hash so visitors never get stale files.

## Files

```
index.html          Page skeleton: empty sections that js/site.js fills in
js/content.js       All the text and links  ← the only file you normally edit
js/site.js          Renders content.js; theme toggle, nav, reveals
js/experiment.js    The calibration test (its questions live in content.js)
js/icons.js         Small inline icons
js/theme-init.js    Applies the saved light/dark choice before first paint
css/theme.css       Light palette and fonts
css/theme-dark.css  Dark palette
css/site.css        Layout and components
assets/             Headshot, hobby illustrations, resume PDFs
```

Preview locally with `python3 -m http.server` in the repo folder, then open http://localhost:8000.
