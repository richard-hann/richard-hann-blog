---
name: Richard Hann
description: Personal site and blog on UAV icing and drone science in the Arctic.
colors:
  night-900: "#070e1a"
  night-700: "#173a6b"
  night-300: "#9fb0c6"
  night-200: "#c9d3de"
  night-100: "#e4e9ef"
  paper: "#f5f7f8"
  white: "#ffffff"
  ink: "#0c1a2b"
  ink-soft: "#24364b"
  muted: "#4a5b70"
  lamp: "#ffd166"
typography:
  display:
    fontFamily: "'Archivo Variable', Archivo, 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.5rem, 5vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "'Archivo Variable', Archivo, 'Segoe UI', system-ui, sans-serif"
    fontSize: "clamp(2.25rem, 5vw, 3.5rem)"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  title:
    fontFamily: "'Archivo Variable', Archivo, 'Segoe UI', system-ui, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 600
    lineHeight: 1.25
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "'Source Serif 4 Variable', 'Source Serif 4', Georgia, serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "'Archivo Variable', Archivo, 'Segoe UI', system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 500
    lineHeight: 1.5
spacing:
  gutter: "clamp(1.25rem, 4.5vw, 4rem)"
  page: "82rem"
  measure: "42rem"
components:
  band:
    backgroundColor: "{colors.night-900}"
    textColor: "{colors.white}"
    padding: "1.25rem 0"
  latest-panel:
    backgroundColor: "rgb(7 14 26 / 0.86)"
    textColor: "{colors.white}"
    padding: "1.75rem 2rem 1.5rem"
  post-row:
    textColor: "{colors.ink}"
    typography: "{typography.title}"
    padding: "0.8rem 0"
  post-row-hover:
    textColor: "{colors.night-700}"
  new-tag:
    backgroundColor: "{colors.lamp}"
    textColor: "{colors.night-900}"
    padding: "0.2rem 0.5rem"
  search-field:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "0.7rem 0.9rem"
  search-button:
    backgroundColor: "{colors.night-900}"
    textColor: "{colors.white}"
    padding: "0 1.1rem"
  search-button-hover:
    backgroundColor: "{colors.night-700}"
  quote-box:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    padding: "1.1rem 1.4rem"
  footer:
    backgroundColor: "{colors.night-900}"
    textColor: "{colors.night-200}"
    padding: "2rem 0 2.5rem"
---

# Design System: Richard Hann

## Overview

**Creative North Star: "The Opening Spread"**

The front page opens like the first spread of a magazine. One of Richard's own photographs fills the first screen. His name and the menu sit on it at the top. A large statement sits at the bottom left. A dark panel at the right lists the five latest posts. The blog is in view before the visitor scrolls.

Every other page is quiet. A plain navy bar at the top, cool paper below, a navy footer. Text does the work there. The colours come from the photograph: night blue for the dark parts, a cool near-white for the paper, and one yellow taken from the headlamp.

The site refuses the pale academic blog with a portrait and a grid of post cards. It also refuses anything corporate, salesy or flashy.

**Key Characteristics:**
- One full-frame photograph, on the front page only.
- Flat surfaces. No shadows, no rounded corners, no decorative line art.
- Thin rules separate things. Boxes are rare.
- Sans-serif for the frame and titles, serif for reading text.
- Yellow appears once per view, on the newest post.

## Colors

Night blues from the front-page photograph, cool paper, and one yellow.

### Primary
- **Night Navy** (`night-900`): The top bar, the footer, the latest-posts panel, the search button, video backgrounds. The dark frame of the site.
- **Link Blue** (`night-700`): Links, year labels in the post list, list bullets, the focus outline, the current topic. The only colour for "you can click this" on paper.

### Secondary
- **Headlamp Yellow** (`lamp`): Marks the newest post. Yellow text "New" in the dark panel, a yellow tag "NEW" in the post list.

### Neutral
- **Cool Paper** (`paper`): Page background on every page.
- **White** (`white`): Text on navy. Background of the search field, quotes and code blocks.
- **Ink** (`ink`): Headings and post titles on paper. The heavy section rule.
- **Soft Ink** (`ink-soft`): Running text and intro paragraphs.
- **Muted** (`muted`): Dates, topic names beside posts, counts, captions.
- **Rule Grey, strong** (`night-300`): The line that opens each year in the post list.
- **Rule Grey, light** (`night-200`): Lines between rows, borders of quotes and code blocks, footer text on navy.
- **Placeholder Grey** (`night-100`): Shown behind photographs while they load.

### Named Rules
**The Headlamp Rule.** Yellow marks the newest post and nothing else. No yellow buttons, links or highlights.

**The One Blue Rule.** On paper, anything clickable that is coloured is Link Blue. On navy, links are white.

## Typography

**Frame and Title Font:** Archivo (variable), with Segoe UI and the system sans-serif as fallback. Firm and compact. Used for the name, the menu, all headings, post titles, dates and labels.

**Reading Font:** Source Serif 4 (variable, with italics), with Georgia as fallback. Used for post text, intro paragraphs and the bio on the photograph.

Both fonts ship with the site. Nothing is loaded from a font service.

### Hierarchy
- **Display** (700, 2.5rem to 4.25rem, line height 1, tracking -0.03em): The front-page statement only. At most 15 characters wide per line.
- **Headline** (600, 2.25rem to 3.5rem, line height 1.1, tracking -0.025em): Page titles. Post titles are slightly smaller (2rem to 3.25rem, line height 1.06).
- **Title** (600, 1.1875rem, line height 1.25, tracking -0.01em): Post titles in every list, film titles, older and newer post links.
- **Lead** (serif, 1.1875rem, line height 1.55): The paragraph under a page title.
- **Body** (serif, 1.125rem, line height 1.65; 1.0625rem on phones): Post text. Lines are at most 42rem wide.
- **Label** (500 or 600, 0.9375rem): Menu, dates, topic names, counts, small links. Dates in the dark panel are smaller (0.8125rem).

Section headings inside posts are sans-serif: 1.625rem, 1.375rem and 1.125rem.

### Named Rules
**The Two Voices Rule.** Archivo names and labels things. Source Serif 4 is for reading. Do not set long text in Archivo or headings in the serif.

**The Aligned Figures Rule.** Dates, years and counts use tabular figures so they line up in columns.

## Layout

- Content sits in a column up to 82rem wide, with side margins that grow from 1.25rem to 4rem.
- On the front page, on wide screens, the photograph area uses the full window width. Only the side margins remain.
- The first screen of the front page is as tall as the window, up to 64rem.
- The front-page statement and the latest-posts panel sit side by side. The panel is 20rem to 26rem wide. It opens with the picture of the newest post and its title in larger type (1.5rem, weight 700); the four earlier posts follow as titles. A row of topics sits below the photograph.
- The post list is a table without boxes: year at the left (5.5rem), then date (8.5rem), title, and topics at the right.
- Space between major sections runs from 2.5rem to 3.5rem. The footer sits 4rem to 7rem below the content.
- Two breakpoints. Below 60rem the front page becomes one column: the photograph takes the top 46% of the screen and fades into navy, then the statement, then the posts without a panel. Below 44rem the post list stacks: year, then date, title and topics on separate lines.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth comes from two things only: the photograph behind the front-page text, and navy against paper.

The photograph is darkened at the top and bottom by a gradient so white text stays readable (66% dark at the top, 12% in the middle, 88% at the bottom). The latest-posts panel is Night Navy at 86% opacity, so the photograph shows through faintly.

### Named Rules
**The Flat Rule.** No shadows and no blur. If something needs to stand out, use a rule, a navy surface or weight.

## Shapes

Square corners everywhere (0 radius). This includes the search field, the button, the yellow tag, quotes, images and videos.

Lines carry the structure:
- A 2px Ink rule opens a section.
- A 1px strong grey rule opens each year.
- 1px light grey rules separate rows.
- A 2px underline marks the current menu item.

Videos are always 16:9. Photographs keep their own proportions.

## Components

### Navigation
Quiet and always in the same place. A navy bar with the name at the left (bold, 1.25rem) and the menu at the right. Menu links are white, weight 500, with no underline. Hovering shows a 2px half-transparent white line under the link. The current page has a solid white line. "CV and publications" stands slightly apart and carries a small arrow, because it leaves the site. On phones the menu wraps onto two lines and the links get taller to be easy to tap.

### Front-page photograph
The signature piece. The photograph fills the header, cropped to keep Richard in view (focus point 27% from the left). The statement, a two-line bio in serif and an "About me" link sit at the bottom left in white.

### Latest-posts panel
A dark translucent rectangle on the photograph. Heading "Latest posts", then five entries, each with a small date above a white title. Thin white lines at 28% opacity separate them. The newest entry has "New" in yellow after its date. A link to all posts closes the panel. Titles underline on hover.

### Post list
The main way to browse. Grouped by year. Each row has date, title and topics. Titles are Ink and turn Link Blue with an underline on hover. Topics are Muted and link to their topic page. The newest post carries the yellow "NEW" tag before its title (bold, 0.75rem, capitals, wide spacing).

### Topic list
On the front page: topic names with their post count at the right, separated by light rules, in columns. On a topic page: a row of text links, the current one in Link Blue with a 2px underline.

### Search
A white field with a 1px Ink border and a navy "Search" button joined to its right side. The button turns Link Blue on hover. The label sits above the field. Search was removed from the site on 26 December 2026; this entry describes the component kept in `_removed/search.astro`.

### Page head
Every inner page starts the same way: a large title, then one short serif paragraph. A 2px rule follows where a list begins.

### Post text
Serif text in one column. Images have a sans-serif caption under a thin rule. Quotes and code sit in white boxes with a 1px light border. At the end, a rule, then "Older post" and "Newer post" side by side, then a link back to all posts.

### Footer
Navy, with one line saying who Richard is at the left and three white links at the right (CV, UAV Icing Lab, Instagram).

### Focus and motion
Keyboard focus shows a 2px outline, Link Blue on paper and white on navy. A "Skip to content" link appears on first Tab. Nothing animates except smooth scrolling to "All posts", which is switched off for visitors who ask for reduced motion.

## Imagery

All photographs are Richard Hann's own.

- **Front page** (`src/assets/site/hero.webp`, 1853 by 849 pixels): Richard in a red jacket with a headlamp, seen from behind, facing snow mountains across a frozen fjord at night. Supplied by Richard on 26 December 2026. The menu reads Blog, About, Photography, Media, CV.
- **Post images** (`src/assets/uploads`) and **gallery** (`src/assets/photography`): from the WordPress export of his blog.

No stock photographs, no generated images, no illustrations.

## Do's and Don'ts

### Do:
- **Do** keep the full-frame photograph to the front page. Inner pages get the plain navy bar.
- **Do** use Richard's own photographs only.
- **Do** keep yellow for the newest post (`lamp`).
- **Do** use Archivo for titles and labels and Source Serif 4 for reading text.
- **Do** keep reading text within 42rem.
- **Do** separate things with rules: 2px Ink to open a section, 1px grey between rows.
- **Do** keep corners square and surfaces flat.
- **Do** start every inner page with the same title and one-paragraph head.

### Don't:
- **Don't** add shadows, rounded corners, blur or decorative line art.
- **Don't** show posts as a grid of cards.
- **Don't** add a second accent colour, or use yellow for buttons or links.
- **Don't** put a photograph behind text on inner pages.
- **Don't** add animation or effects. The site should not look corporate, salesy or flashy.
- **Don't** use stock or generated images.
