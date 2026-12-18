# Personal Website — thyang-phys.github.io

Jekyll + Minimal Mistakes (dark skin). Hosted on GitHub Pages at https://drthyang.com.

## Tech stack
- Jekyll with `remote_theme: mmistakes/minimal-mistakes`
- Ruby version pinned in `.ruby-version`
- Navigation defined in `_data/navigation.yml`: Work, Publications, About (Research, AI Agents, Tools and Ecosystem are reached from Work and the homepage)
- Pages without the sidebar use `author_profile: false` and `classes: wide solo` (full width). Don't use the class name `full`: the theme already defines it.
- Publication data driven by `_data/publications.yml`. First-author papers carry `finding` (the result in one line, which leads the row on Publications) and, where a real figure from the paper exists, `figure` and `figure_alt`; `featured` puts a finding on the homepage. Don't use concept art as a paper figure.
- Tool data driven by `_data/tools.yml`: Tools, Ecosystem, the homepage, `llms.txt` and `sitemap-apps.xml` read their tool names, status, wording and links from it
- All CSS is inline per page file (no separate per-page stylesheets)

## Key conventions
- Dark theme accent color: `#4facfe` (blue) — use this for all highlights, links, borders
- Body text color: `#b0b0b0` on dark backgrounds
- Images live in `assets/images/`
- Pages use `layout: single` with `author_profile: true` unless they need a splash header
- Responsive breakpoint for card grids: `max-width: 768px` or `900px`

## Search and AI-answer metadata
- Each page sets a one-sentence `description:` in front matter (the search snippet). Never use `|` in descriptions: the theme runs them through Markdown, which turns pipes into a table.
- `seo_title:` overrides the `<title>` tag without a visible heading (used on the homepage). `_includes/seo.html` is a copy of the theme file with only that change.
- `_includes/schema.html` holds the homepage Person JSON-LD; `_includes/head/custom.html` builds publication JSON-LD from `_data/publications.yml`. ORNL appears only as employer, never on the personal projects.
- `llms.txt` lists the pages and tools in plain text. Its tool list is generated from `_data/tools.yml`; edit the page list by hand.
- `sitemap-apps.xml` lists the web apps for search engines: they live in their own repositories, so `sitemap.xml` leaves them out. It is generated from `_data/tools.yml`. `robots.txt` names both sitemaps (it replaces the one jekyll-sitemap would generate).
- Search Console / Bing verification codes go in `_config.yml` (`google_site_verification`, `bing_site_verification`).

## Site structure
| File | Purpose |
|---|---|
| `index.md` | Homepage: name, one line, links, three recent findings, then "Tools I build" (from `_data/tools.yml`) |
| `about.md` | Intro, short bios to copy (`_data/bio.yml`), timeline (`_data/timeline.yml`), direction, strengths |
| `work.md` | Work hub (in the menu): research themes, all tools from `_data/tools.yml`, AI agents; links to the detail pages below |
| `research.md` | Research project cards (splash layout, plain header via `_includes/page-head.html`; cards have anchors used by Work) |
| `software.md` | Tools page: cards generated from `_data/tools.yml` (splash layout, plain header) |
| `ecosystem.html` | Tools ecosystem: scroll walkthrough of how the tools connect (splash layout; page CSS scoped to `.eco`; script in `assets/js/ecosystem.js`) |
| `publications.md` | Publication list rendered from `_data/publications.yml` |
| `learning-notes.md` | Notes/projects page (currently has placeholder content) |
| `blog/index.md` | Blog index, posts live in `_posts/` |

## Known missing files
- `assets/resume.pdf` — not uploaded yet; the CV links (menu, homepage) stay commented out until it is
- Several placeholder images in `assets/images/` (see TODO.md for full list)

## Author info
- Name: Tsung-Han Yang, Ph.D.
- Role: Postdoctoral Researcher at Oak Ridge National Laboratory (ORNL)
- Focus: Quantum Materials (neutron scattering, RMC modeling) + Data Science / Quant Finance
- GitHub: https://github.com/drthyang
