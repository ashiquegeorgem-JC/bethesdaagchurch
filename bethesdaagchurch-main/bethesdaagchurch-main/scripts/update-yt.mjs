import { writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

async function updateYouTubeVideos() {
  const headers = {
    'User-Agent':
      'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
    'Accept-Language': 'en-US,en;q=0.9',
  };

  const [streamsRes, videosRes, rssRes] = await Promise.all([
    fetch('https://www.youtube.com/@Bethesda_AG/streams', { headers }),
    fetch('https://www.youtube.com/@Bethesda_AG/videos', { headers }),
    fetch('https://www.youtube.com/feeds/videos.xml?channel_id=UCnQD9HnHdoVQOdY3oDrw2-Q'),
  ]);

  const seen = new Set();
  const videos = [];

  // 1. Process RSS feed (guaranteed official recent uploads)
  if (rssRes.ok) {
    const xml = await rssRes.text();
    const entries = [...xml.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];
    for (const entry of entries) {
      const content = entry[1];
      const videoId = content.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1];
      const title = content.match(/<title>([^<]+)<\/title>/)?.[1];
      const published = content.match(/<published>([^<]+)<\/published>/)?.[1];
      if (videoId && title && !seen.has(videoId)) {
        seen.add(videoId);
        videos.push({
          id: videoId,
          title: title.replace(/&amp;/g, '&'),
          thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
          publishedAt: published
            ? new Date(published).toLocaleDateString('en-IN', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })
            : 'Recently streamed',
          url: `https://www.youtube.com/watch?v=${videoId}`,
          embedUrl: `https://www.youtube.com/embed/${videoId}`,
        });
      }
    }
  }

  // 2. Extract from /streams and /videos HTML
  function extractFromHtml(html) {
    const match =
      html.match(/var ytInitialData = ({[\s\S]*?});<\/script>/) ||
      html.match(/ytInitialData"\s*:\s*({[\s\S]*?})\s*;\s*</);
    if (!match) return;

    try {
      const ytData = JSON.parse(match[1]);

      function walk(obj) {
        if (!obj || typeof obj !== 'object') return;
        if (Array.isArray(obj)) {
          for (const item of obj) walk(item);
          return;
        }

        if (obj.lockupViewModel) {
          const lv = obj.lockupViewModel;
          let videoId = null;

          const thumbUrl = lv.contentImage?.thumbnailViewModel?.image?.sources?.[0]?.url;
          if (thumbUrl) {
            const m = thumbUrl.match(/\/vi\/([a-zA-Z0-9_-]{11})\//);
            if (m) videoId = m[1];
          }

          const title = lv.metadata?.lockupMetadataViewModel?.title?.content;

          let publishedAt = '';
          const metaRows =
            lv.metadata?.lockupMetadataViewModel?.metadata?.contentMetadataViewModel
              ?.metadataRows;

          if (metaRows) {
            for (const row of metaRows) {
              for (const part of row.metadataParts || []) {
                const text = part.text?.content || '';
                if (
                  text.includes('ago') ||
                  text.includes('year') ||
                  text.includes('month') ||
                  text.includes('week') ||
                  text.includes('day') ||
                  text.includes('Streamed')
                ) {
                  publishedAt = text;
                }
              }
            }
          }

          if (videoId && title && !seen.has(videoId)) {
            seen.add(videoId);
            videos.push({
              id: videoId,
              title: title.replace(/&amp;/g, '&'),
              thumbnail: `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`,
              publishedAt: publishedAt || 'Recently streamed',
              url: `https://www.youtube.com/watch?v=${videoId}`,
              embedUrl: `https://www.youtube.com/embed/${videoId}`,
            });
          }
        }

        for (const k of Object.keys(obj)) {
          if (k !== 'lockupViewModel') walk(obj[k]);
        }
      }

      walk(ytData);
    } catch (e) {
      console.warn('HTML extract error:', e);
    }
  }

  if (streamsRes.ok) extractFromHtml(await streamsRes.text());
  if (videosRes.ok) extractFromHtml(await videosRes.text());

  console.log(`Total unique videos collected: ${videos.length}`);
  videos.slice(0, 5).forEach((v, i) => console.log(`${i + 1}. [${v.id}] ${v.title} (${v.publishedAt})`));

  const targetPath = join(__dirname, '../src/lib/static-yt-videos.json');
  writeFileSync(targetPath, JSON.stringify(videos, null, 2), 'utf8');
  console.log(`Saved ${videos.length} videos to ${targetPath}`);
}

updateYouTubeVideos();
