import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const mockDataPath = join(__dirname, '../src/lib/mock-data.ts');

// Exact orientation mapping for the 56 photos
// Landscape indices (4:3, 1280x960): 2, 9, 10, 15, 18, 20, 21, 22, 23, 28, 30, 32, 36, 39, 44, 49, 50, 51, 52, 53, 56
const landscapeIndices = new Set([2, 9, 10, 15, 18, 20, 21, 22, 23, 28, 30, 32, 36, 39, 44, 49, 50, 51, 52, 53, 56]);

const galleryItems = [];

for (let i = 1; i <= 56; i++) {
  const num = String(i).padStart(2, '0');
  const isLandscape = landscapeIndices.has(i);
  
  galleryItems.push({
    id: `bagc-photo-${num}`,
    image: `/images/gallery/bagc-${num}.jpeg`,
    aspect: isLandscape ? 'landscape' : 'portrait',
    width: isLandscape ? 1280 : 960,
    height: isLandscape ? 960 : 1280,
  });
}

const itemsCode = `// ── Gallery Items ─────────────────────────────────────────────
export const GALLERY_ITEMS = ${JSON.stringify(galleryItems, null, 2)};`;

let content = readFileSync(mockDataPath, 'utf8');

const startMark = '// ── Gallery Items ─────────────────────────────────────────────';
const endMark = '// ── Admin Dashboard Stats ─────────────────────────────────────';

const startIndex = content.indexOf(startMark);
const endIndex = content.indexOf(endMark);

if (startIndex !== -1 && endIndex !== -1) {
  content = content.substring(0, startIndex) + itemsCode + '\n\n' + content.substring(endIndex);
  writeFileSync(mockDataPath, content, 'utf8');
  console.log(`Updated ${galleryItems.length} gallery items with exact aspect ratios!`);
} else {
  console.error('Could not find markers in mock-data.ts');
}
