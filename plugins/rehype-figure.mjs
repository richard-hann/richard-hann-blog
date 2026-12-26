// Turns a paragraph that holds only an image into a <figure>.
// The image title becomes the caption:  ![alt text](photo.jpg "Caption text")

const isBlank = (node) => node.type === 'text' && node.value.trim() === '';

function walk(node) {
  if (!node.children) return;
  node.children = node.children.map((child) => {
    if (child.type !== 'element') return child;
    if (child.tagName === 'p') {
      const kids = child.children.filter((k) => !isBlank(k));
      const img = kids.length === 1 && kids[0].type === 'element' && kids[0].tagName === 'img' ? kids[0] : null;
      if (img) {
        const caption = img.properties?.title;
        if (caption) delete img.properties.title;
        const children = [img];
        if (caption) {
          children.push({ type: 'element', tagName: 'figcaption', properties: {}, children: [{ type: 'text', value: String(caption) }] });
        }
        return { type: 'element', tagName: 'figure', properties: {}, children };
      }
    }
    walk(child);
    return child;
  });
}

export default function rehypeFigure() {
  return (tree) => walk(tree);
}
