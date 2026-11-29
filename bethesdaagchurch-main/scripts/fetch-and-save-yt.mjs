
import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function updateStatic() {
  const [streamsRes, videosRes] = await Promise.all([
    fetch('https://www.youtube.com/@Bethesda_AG/streams', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    }),
    fetch('https://www.youtube.com/@Bethesda_AG/videos', {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept-Language': 'en-US,en;q=0.9',
      },
    }),
  ]);

  const seen = new Set();
  const allVideos = [];

  function extractVideos(html) {
    const match = html.match(/var ytInitialData = ({[\s\S]*?});<\/script>/);
    if (!match) return;
    try {
      const data = JSON.parse(match[1]);
      function walk(obj) {
        if (!obj || typeof obj !== 'object') return;
        if (Array.isArray(obj)) {
          for (const item of obj) walk(item);
          return;
        }
        if (obj.lockupViewModel && obj.lockupViewModel.contentId) {
          const id = obj.lockupViewModel.contentId;
          const title = obj.lockupViewModel.metadata?.lockupMetadataViewModel?.title?.content || '';
          let publishedAt = '';
          const metaRows = obj.lockupViewModel.metadata?.lockupMetadataViewModel?.metadata?.contentMetadataViewModel?.metadataRows || [];
          for (const row of metaRows) {
            for (const part of row.parts || []) {
              const text = part.text?.content || '';
              if (text.includes('Streamed') || text.includes('ago') || text.includes('hour') || text.includes('day') || text.includes('week') || text.includes('month') || text.includes('year')) {
                publishedAt = text;
              }
            }
          }
          if (id && title && !seen.has(id)) {
            seen.add(id);
            allVideos.push({
              id,
              title,
              thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
              publishedAt: publishedAt || 'Recent',
              url: `https://www.youtube.com/watch?v=${id}`,
              embedUrl: `https://www.youtube.com/embed/${id}`,
            });
          }
        }
        for (const k of Object.keys(obj)) {
          if (k !== 'lockupViewModel') walk(obj[k]);
        }
      }
      walk(data);
    } catch (e) {
      console.error(e);
    }
  }

  if (streamsRes.ok) extractVideos(await streamsRes.text());
  if (videosRes.ok) extractVideos(await videosRes.text());

  console.log(`Extracted ${allVideos.length} videos`);
  const targetPath = join(__dirname, '../src/lib/static-yt-videos.json');
  writeFileSync(targetPath, JSON.stringify(allVideos, null, 2));
  console.log('Saved to', targetPath);
}

updateStatic();
