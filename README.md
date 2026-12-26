# richardhann.com

The personal site and blog of Richard Hann. A static site built with [Astro](https://astro.build), meant for GitHub Pages. It replaces the WordPress blog at ntnu.no/blogger/richard-hann.

## Run it

Node.js 22 or newer is needed.

```powershell
npm install
```

```powershell
npm run dev
```

`npm run dev` serves the site at http://localhost:4321 and reloads when a file changes.

```powershell
npm run build
```

```powershell
npm run preview
```

`npm run build` writes the finished site to `dist/`. `npm run preview` serves that folder.

## Write a post

Add one Markdown file to `src/content/posts/`. Name it `YYYY-MM-DD-short-title.md`. The part after the date becomes the address: `2027-01-15-new-icing-paper.md` is published at `/posts/new-icing-paper/`.

```markdown
---
title: "New icing paper"
date: 2027-01-15
plate: 59
topics: ["Icing", "UAVs"]
excerpt: "One or two sentences shown on the front page and in link previews."
cover: "../../assets/uploads/2027/01/wing.jpg"
coverAlt: "Ice on the leading edge of a wing section"
---

Text of the post in Markdown.

![Ice on a wing](../../assets/uploads/2027/01/wing.jpg "This text becomes the caption under the image.")
```

| Field | Meaning |
|---|---|
| `title` | Title of the post. |
| `date` | Publication date. Posts are sorted by it. |
| `plate` | Running number of the post. The newest post has the highest number. |
| `topics` | One or more topics. A new name creates a new topic page. |
| `excerpt` | Short summary for the front page and for search engines. |
| `cover` | Lead image, as a path relative to the post file. Optional. |
| `coverAlt` | Description of the lead image for screen readers. |
| `coverInBody` | Set to `true` if the cover image also appears in the text, so it is not shown twice. |

Put images in `src/assets/uploads/<year>/<month>/`. Astro resizes them and converts them to WebP at build time. The text in quotes after an image path becomes its caption. A YouTube video is embedded like this:

```html
<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID" title="Title of the video" loading="lazy" allowfullscreen></iframe></div>
```

## Other pages

| Page | File |
|---|---|
| Front page | `src/pages/index.astro`. The photograph that fills the first screen is `src/assets/site/hero.webp`. Replace that file to change it, and update the description (`heroAlt`) in `index.astro`. |
| About | `src/pages/about.astro` |
| Media | `src/pages/media.astro` (list of YouTube ids at the top). The menu calls the front page Blog. |
| Photography | `src/pages/photography.astro`. It shows every image in `src/assets/photography/`, in file name order. Descriptions are in `src/data/photography.json`. |
| Topic lists | `src/pages/topics/[topic].astro` (one list per topic, generated from the posts) |

Colours, type and shared styles are in `src/styles/global.css`. The header, navigation and footer are in `src/layouts/Base.astro`. `DESIGN.md` describes the design system and `PRODUCT.md` describes what the site is for.

## The WordPress import

`_export/` holds the raw export of the old blog, taken on 23 December 2026 from its public REST API: `posts.json`, `pages.json`, `cats.json`, `tags.json` and `media.json`, plus the original media files in `_export/media/` (not in git).

```powershell
npm run import:wordpress
```

This runs `scripts/import-wordpress.mjs`. It deletes and rewrites every file in `src/content/posts/`, so edits made by hand to imported posts are lost. Run it again only to redo the import. It also copies the images the posts use to `src/assets/uploads/` and the gallery images to `src/assets/photography/`.

What the import does to the content:

- Wind tunnel is merged into the topic Icing. Meteorology and Atmospheric Pollution are merged into Atmosphere.
- Sized image variants are replaced by the original files.
- Tracking parameters are removed from links, and links between posts point to the new addresses.
- Each post keeps its old address in `wpUrl`, for redirects.

To override the topics of a post, create `scripts/topics.json` with the post's short title as key, for example `{ "trappers-trail": ["Svalbard", "Photography"] }`, and run the import again.

## Removed on request

The Topics overview page and the search page were removed on 26 December 2026. Their files are kept in `_removed/`. To restore search, move `search.astro` back to `src/pages/` and set the build script in `package.json` to `astro build && pagefind --site dist`.

## Not done yet

- Publishing: no GitHub repository, no deploy workflow and no DNS change exist yet.
- Redirects from the old NTNU addresses.
- Image descriptions (alt text) for most post images. The old blog had none.
- An RSS feed.
- A full-resolution front-page photograph. `src/assets/site/hero.webp` is 1853 by 849 pixels, supplied by Richard on 26 December 2026. It is slightly soft on screens wider than about 1900 pixels.
