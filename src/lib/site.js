// Turns a path saved by Pages CMS ("/images/x.jpg") into one that works
// under the site's base path (e.g. "/mineralshow/images/x.jpg").
export function asset(path) {
  if (!path) return '';
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:') || path.startsWith('tel:')) return path;
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + (path.startsWith('/') ? path : '/' + path);
}

export function link(path) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}

// Fixed facts about the ten cottages (from the 2016 site plan). Not edited in the CMS.
export const BUNGALOWS = {
  1: { sqft: 660, x: 80.5, y: 81.6 },
  2: { sqft: 604, x: 23.2, y: 77.2 },
  3: { sqft: 695, x: 80.5, y: 62.6 },
  4: { sqft: 660, x: 23.2, y: 60.1 },
  5: { sqft: 695, x: 80.2, y: 45.1 },
  6: { sqft: 1148, x: 22.6, y: 41.4 },
  7: { sqft: 815, x: 77.5, y: 26.0 },
  8: { sqft: 624, x: 22.6, y: 21.9 },
  9: { sqft: 815, x: 59.9, y: 23.2 },
  10: { sqft: 645, x: 43.5, y: 23.2 },
};

// All dealer files, sorted by bungalow number.
export function getDealers() {
  const files = import.meta.glob('../content/dealers/*.md', { eager: true });
  return Object.entries(files)
    .map(([file, mod]) => {
      const slug = file.split('/').pop().replace(/\.md$/, '');
      return { slug, ...mod.frontmatter };
    })
    .filter((d) => d.published !== false)
    .sort((a, b) => Number(a.bungalow) - Number(b.bungalow));
}
