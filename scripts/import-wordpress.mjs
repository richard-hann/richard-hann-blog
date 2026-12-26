// One-off import of the WordPress export in _export/ into Markdown posts.
// Run with: npm run import:wordpress
// It overwrites src/content/posts/*.md and copies the referenced images to
// src/assets/uploads/. Topics come from scripts/topics.json when a post is
// listed there, otherwise from the WordPress categories.

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import TurndownService from 'turndown';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const exp = path.join(root, '_export');
const mediaRoot = path.join(exp, 'media', 'sites', '68');
const postsDir = path.join(root, 'src', 'content', 'posts');
const assetsDir = path.join(root, 'src', 'assets', 'uploads');
const BLOG = 'https://www.ntnu.no/blogger/richard-hann/';

const readJson = (name) => JSON.parse(fs.readFileSync(path.join(exp, name), 'utf8').replace(/^\uFEFF/, ''));
const posts = readJson('posts.json').sort((a, b) => a.date.localeCompare(b.date));
const cats = new Map(readJson('cats.json').map((c) => [c.id, c.name]));
const media = new Map(readJson('media.json').map((m) => [m.id, m]));
const topicsFile = path.join(root, 'scripts', 'topics.json');
const topicOverrides = fs.existsSync(topicsFile) ? JSON.parse(fs.readFileSync(topicsFile, 'utf8')) : {};
const slugs = new Set(posts.map((p) => p.slug));

const entities = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', hellip: '…' };
const decode = (s) =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&([a-z]+);/g, (m, n) => entities[n] ?? m);
const stripTags = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

const report = { remoteImages: [], missingImages: [], captionLinks: 0, droppedEmbeds: [] };
const copied = new Set();

// WordPress categories that are folded into a broader topic.
const mergeTopics = { 'Wind tunnel': 'Icing', Meteorology: 'Atmosphere', 'Atmospheric Pollution': 'Atmosphere' };

// Where an image URL lives inside _export/media/sites/68, or null if it is not ours.
function exportPath(src) {
  const m = src.match(/\/wp-content\/uploads\/sites\/68\/(.+?)(?:\?.*)?$/);
  if (m) {
    const rel = decodeURIComponent(m[1]);
    const unsized = rel.replace(/-\d+x\d+(\.[a-z0-9]+)$/i, '$1');
    const scaled = unsized.replace(/(\.[a-z0-9]+)$/i, '-scaled$1');
    return [unsized, scaled, rel].find((r) => fs.existsSync(path.join(mediaRoot, r))) ?? rel;
  }
  const lab = src.match(/^https?:\/\/uavicinglab\.files\.wordpress\.com\/(.+?)(?:\?.*)?$/);
  if (lab) return path.join('external', 'uavicinglab', decodeURIComponent(lab[1]));
  return null;
}

// Fetch images the media export did not contain (sized variants without an
// original, and images hosted on the UAV Icing Lab's WordPress site).
async function prefetch() {
  const wanted = new Set();
  for (const post of posts) {
    for (const m of post.content.rendered.matchAll(/<img[^>]+src="([^"]+)"/g)) wanted.add(decode(m[1]));
  }
  for (const src of wanted) {
    const rel = exportPath(src);
    if (!rel || fs.existsSync(path.join(mediaRoot, rel))) continue;
    try {
      const res = await fetch(src);
      if (!res.ok) throw new Error(String(res.status));
      const dest = path.join(mediaRoot, rel);
      fs.mkdirSync(path.dirname(dest), { recursive: true });
      fs.writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      console.log(`fetched ${src}`);
    } catch (err) {
      console.log(`could not fetch ${src}: ${err.message}`);
    }
  }
}
await prefetch();

// Map an image URL to its exported file and copy it into src/assets.
function localImage(src, fromFile) {
  const rel = exportPath(src);
  if (!rel) return null;
  const abs = path.join(mediaRoot, rel);
  if (!fs.existsSync(abs)) {
    report.missingImages.push(src);
    return null;
  }
  const dest = path.join(assetsDir, rel);
  if (!copied.has(dest)) {
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.copyFileSync(abs, dest);
    copied.add(dest);
  }
  return path.relative(path.dirname(fromFile), dest).split(path.sep).join('/');
}

function cleanLink(href) {
  if (!href) return href;
  let url = href.replace(/[?&]utm_[a-z]+=[^&#]*/g, '').replace(/\?$/, '');
  if (url.startsWith(BLOG)) {
    const last = url.replace(/[#?].*$/, '').replace(/\/$/, '').split('/').pop();
    if (slugs.has(last)) return `/posts/${last}/`;
  }
  return url;
}

function makeTurndown(fromFile, slug) {
  const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*', codeBlockStyle: 'fenced' });

  const imageMd = (img, caption) => {
    const src = img.getAttribute('src') || '';
    const alt = (img.getAttribute('alt') || '').replace(/[\[\]]/g, '').trim();
    let target = localImage(src, fromFile);
    if (!target) {
      target = src;
      if (/^https?:/.test(src)) report.remoteImages.push({ slug, src });
    }
    if (/[\s()]/.test(target)) target = `<${target}>`;
    const title = caption ? ` "${caption.replace(/"/g, '\\"')}"` : '';
    return `![${alt}](${target}${title})`;
  };

  td.addRule('youtube', {
    filter: (node) => node.nodeName === 'IFRAME',
    replacement: (_, node) => {
      const src = node.getAttribute('src') || '';
      const yt = src.match(/youtube(?:-nocookie)?\.com\/embed\/([\w-]+)/);
      if (!yt) {
        report.droppedEmbeds.push({ slug, src });
        return '';
      }
      const title = (node.getAttribute('title') || 'Video').replace(/"/g, '&quot;');
      return `\n\n<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/${yt[1]}" title="${title}" loading="lazy" allowfullscreen></iframe></div>\n\n`;
    },
  });

  td.addRule('figure', {
    filter: (node) => node.nodeName === 'FIGURE' && node.querySelector('img') && !node.querySelector('figure'),
    replacement: (_, node) => {
      const cap = node.querySelector('figcaption');
      if (cap && cap.querySelector('a')) report.captionLinks++;
      const caption = cap ? cap.textContent.replace(/\s+/g, ' ').trim() : '';
      const imgs = Array.from(node.querySelectorAll('img'));
      return '\n\n' + imgs.map((img, i) => imageMd(img, i === imgs.length - 1 ? caption : '')).join('\n\n') + '\n\n';
    },
  });

  td.addRule('gallery', {
    filter: (node) => node.nodeName === 'FIGURE' && node.querySelector('figure'),
    replacement: (content) => `\n\n${content}\n\n`,
  });

  td.addRule('image', {
    filter: 'img',
    replacement: (_, node) => imageMd(node, ''),
  });

  td.addRule('link', {
    filter: (node) => node.nodeName === 'A' && node.getAttribute('href'),
    replacement: (content, node) => {
      const href = cleanLink(node.getAttribute('href'));
      if (!content.trim()) return '';
      if (/^!\[/.test(content.trim()) && /\/wp-content\/uploads\/|attachment_id=/.test(href)) return content;
      return `[${content}](${href})`;
    },
  });

  td.remove(['script', 'style']);
  return td;
}

fs.rmSync(postsDir, { recursive: true, force: true });
fs.mkdirSync(postsDir, { recursive: true });

const index = [];
posts.forEach((post, i) => {
  const day = post.date.slice(0, 10);
  const file = path.join(postsDir, `${day}-${post.slug}.md`);
  const title = stripTags(post.title.rendered);
  const wpTopics = post.categories.map((id) => cats.get(id)).filter((n) => n && n !== 'No category');
  const topics = topicOverrides[post.slug] ?? [...new Set(wpTopics.map((t) => mergeTopics[t] ?? t))];
  const excerpt = stripTags(post.excerpt.rendered).replace(/\s*(…|\[…\]|\.\.\.)$/, '…');

  const front = [`title: ${JSON.stringify(title)}`, `date: ${day}`, `plate: ${i + 1}`, `topics: ${JSON.stringify(topics)}`, `excerpt: ${JSON.stringify(excerpt)}`];
  const fm = media.get(post.featured_media);
  if (fm) {
    const cover = localImage(fm.source_url, file);
    if (cover) {
      front.push(`cover: ${JSON.stringify(cover.startsWith('.') ? cover : './' + cover)}`);
      front.push(`coverAlt: ${JSON.stringify((fm.alt_text || '').trim())}`);
    }
  }
  front.push(`wpUrl: ${JSON.stringify(post.link)}`);

  const body = makeTurndown(file, post.slug)
    .turndown(post.content.rendered)
    .replace(/\u00a0/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();

  // When the cover image also appears in the text, the post page does not repeat it on top.
  const coverLine = front.find((l) => l.startsWith('cover: '));
  if (coverLine) front.push(`coverInBody: ${body.includes(JSON.parse(coverLine.slice(7)).replace(/^\.\//, ''))}`);

  fs.writeFileSync(file, `---\n${front.join('\n')}\n---\n\n${body}\n`, 'utf8');
  index.push({ plate: i + 1, day, slug: post.slug, title, wpTopics });
});

fs.writeFileSync(path.join(exp, 'import-index.json'), JSON.stringify(index, null, 1), 'utf8');

// Photography page: copy the gallery originals to src/assets/photography.
const photoDir = path.join(root, 'src', 'assets', 'photography');
const photoPage = readJson('pages.json').find((p) => p.slug === 'photography');
let photos = 0;
if (photoPage) {
  fs.mkdirSync(photoDir, { recursive: true });
  const seen = new Set();
  for (const m of photoPage.content.rendered.matchAll(/<img[^>]+src="([^"]+)"/g)) {
    const rel = exportPath(decode(m[1]));
    if (!rel || seen.has(rel) || !fs.existsSync(path.join(mediaRoot, rel))) continue;
    seen.add(rel);
    photos++;
    const name = `${String(photos).padStart(2, '0')}-${path.basename(rel)}`;
    fs.copyFileSync(path.join(mediaRoot, rel), path.join(photoDir, name));
  }
}
console.log(`photography images copied: ${photos}`);
console.log(`posts written: ${posts.length}`);
console.log(`images copied: ${copied.size}`);
console.log(`captions that had links (kept as plain text): ${report.captionLinks}`);
const remote = [...new Set(report.remoteImages.map((r) => `${r.slug}: ${r.src}`))];
const missing = [...new Set(report.missingImages)];
console.log(`remote images left remote: ${remote.length}`);
remote.forEach((s) => console.log(`  ${s}`));
console.log(`images not found in export: ${missing.length}`);
missing.forEach((s) => console.log(`  ${s}`));
console.log(`embeds dropped: ${report.droppedEmbeds.length}`);
report.droppedEmbeds.forEach((r) => console.log(`  ${r.slug}: ${r.src}`));
