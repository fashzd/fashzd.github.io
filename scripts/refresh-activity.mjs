import { readFile, writeFile } from 'node:fs/promises';
import { chartMarkup, feedUrl, periodLabel, readFeed, totalLabel } from '../activity.mjs';

async function loadFeed(filename) {
  if (filename) return JSON.parse(await readFile(filename, 'utf8'));
  const response = await fetch(feedUrl, { signal: AbortSignal.timeout(15000) });
  if (!response.ok) throw new Error(`Contribution feed returned HTTP ${response.status}`);
  return response.json();
}

const days = readFeed(await loadFeed(process.argv[2]));
const home = new URL('../index.html', import.meta.url);
const assets = new URL('../assets/activity/', import.meta.url);
const count = /(<strong data-activity-count>)[^<]*(<\/strong>)/;
const period = /(<p class="chart-readout" aria-live="polite">)[^<]*(<\/p>)/;
const html = await readFile(home, 'utf8');
if (!count.test(html) || !period.test(html)) throw new Error('The homepage graph caption could not be located.');

const snapshot = { start: days[0].date, days: days.map(day => [day.count, day.level]) };
const updated = html
  .replace(count, (_, start, end) => start + totalLabel(days) + end)
  .replace(period, (_, start, end) => start + periodLabel(days) + end);

await writeFile(new URL('skyline.svg', assets), chartMarkup(days) + '\n');
await writeFile(new URL('calendar.json', assets), JSON.stringify(snapshot) + '\n');
await writeFile(home, updated);
console.log(`${totalLabel(days)} contributions, ${periodLabel(days)}`);
