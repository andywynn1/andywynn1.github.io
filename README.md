# Andrew's Archive

Personal site. React, TypeScript, Vite, Tailwind. Content lives in `src/data/*.json`.

## Run it

```
npm install
npm run dev       # local preview
npm run build     # type check and production build
npm run deploy    # build and push dist/ to the gh-pages branch (goes live)
```

## Editing content

Image paths are relative to `public/`, with no `public/` prefix: `assets/albums/cover.webp`.
An empty or broken path shows a labelled tile. Leave unknown text as `""`.

| File | What it holds |
| --- | --- |
| `profile.json` | `siteName`, `name`, `tagline`, `intro`, `portrait`, `resume`, `contact[]` (`id`, `label`, `value`, `url`, `icon` as an Iconify name, optional `image` path that replaces the icon). Entries with no value are hidden |
| `homepage.json` | `currently`: `label`, `featuredId`, `nextId`, `nextLabel` (ids come from experience.json). `education.label`. `personal`: `label`, `caption`, `albums[]` (`title`, `artist`, `artwork`) |
| `experience.json` | `id`, `organization`, `role`, `group` (`professional`, `technical`, `research`), `start`, `end`, `location`, `summary`, `contributions[]`, `logo`, `links[]` (`label`, `url`) |
| `education.json` | `school`, `program`, `graduation`, `details[]`, `logo` |
| `interests.json` | `id`, `title`, `text`, `image`, optional `focus` (crop position) |
| `navigation.json` | the four home bars: `id`, `label`, `path`, `note`, `image`, `focus` (crop position, e.g. `50% 30%`) |
| `projects.json` | `placeholdersPerDiscipline`, `disciplines[]`, `projects[]` |

### Add a project

1. Make a folder such as `public/assets/projects/ee/my-project/` and add `cover.webp` plus any gallery images.
   Projects in more than one discipline go in one folder. Do not copy them.
2. Add one object to `projects` in `projects.json`. Only `id`, `title` and `disciplines` are required.

```json
{
  "id": "my-project",
  "title": "Project title",
  "disciplines": ["ee", "cs"],
  "tier": "featured",
  "description": "", "overview": "", "problem": "", "year": "",
  "image": "assets/projects/ee/my-project/cover.webp",
  "technologies": [], "contributions": [], "implementation": "", "results": [],
  "gallery": [], "github": "", "externalLinks": []
}
```

`"tier": "featured"` gives it a star and pins it first. With no real projects in a tab, "Project Slot 01" holds the star.

`disciplines` takes any mix of `ee`, `cs`, `physics`, `statistics` and `misc`.
It appears in every listed discipline, and each one shows one fewer "Coming Soon" slot.

### Resume

Put the PDF at `public/resume.pdf`, then set `"resume": "resume.pdf"` in `profile.json`.
Remove your phone number from that copy first. The file is public.

## Status

Done: foundation, home bars, the four pages, project pages, the bar-to-header transition.
Left: design tuning, phone polish, deploy workflow.
