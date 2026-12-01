// The same renderer supplies the first paint and the interactive account calendar.
const dayMillis = 86_400_000;
export const feedUrl = 'https://github-contributions-api.jogruber.de/v4/fashzd?y=last';
const dateText = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});
const monthText = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });
const topColors = ['#282d34', '#6c7d8b', '#92a4b3', '#b9c9d5', '#e3ecf2'];
const leftColors = ['#1e2228', '#36424c', '#485762', '#586977', '#748591'];
const rightColors = ['#242930', '#53616e', '#687b8a', '#8b9eac', '#a8bbc9'];

export function readSnapshot({ start, days }) {
  const first = Date.parse(start + 'T00:00:00Z');
  return days.map(([count, level], index) => ({
    date: new Date(first + index * dayMillis).toISOString().slice(0, 10), count, level,
  }));
}

// Only display complete, consecutive days. A failed refresh leaves the dated graph in place.
export function readFeed(feed) {
  if (!Array.isArray(feed?.contributions)) throw new Error('Missing calendar');
  const today = new Date().toISOString().slice(0, 10);
  const days = feed.contributions.filter(day => day?.date <= today)
    .sort((a, b) => a.date.localeCompare(b.date)).slice(-365);
  if (days.length !== 365) throw new Error('Incomplete calendar');
  days.forEach(({ date, count, level }, i) => {
    const stamp = Date.parse(date + 'T00:00:00Z');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !Number.isFinite(stamp) || new Date(stamp).toISOString().slice(0, 10) !== date ||
        !Number.isSafeInteger(count) || count < 0 || !Number.isInteger(level) || level < 0 || level > 4 ||
        (i && stamp !== Date.parse(days[i - 1].date + 'T00:00:00Z') + dayMillis)) {
      throw new Error('Invalid calendar day');
    }
  });
  return days;
}

const dateOf = day => new Date(day.date + 'T00:00:00Z');
const dayLabel = day => `${dateText.format(dateOf(day))} · ${day.count} contribution${day.count === 1 ? '' : 's'}`;
export const periodLabel = days => `${dateText.format(dateOf(days[0]))} – ${dateText.format(dateOf(days.at(-1)))}`;
const numberLabel = new Intl.NumberFormat('en');
export const totalLabel = days => numberLabel.format(days.reduce((total, day) => total + day.count, 0));
const points = coordinates => coordinates.map(pair => pair.map(value => +value.toFixed(2)).join(',')).join(' ');

export function chartMarkup(days, view = 'skyline') {
  const offset = dateOf(days[0]).getUTCDay();
  const peak = Math.max(1, ...days.map(day => day.count));
  const cells = days.map((day, i) => ({ day, i, w: Math.floor((offset + i) / 7), d: (offset + i) % 7 }));
  const calendar = view === 'calendar';
  const project = (week, weekday, h = 0) => [23 + week * 7.9 + weekday * 8, 166 - week * 1.06 + weekday * 5.3 - h];
  const labels = [];
  const firstMonth = dateOf(days[0]).getUTCMonth();
  for (const { day, i, w } of cells) {
    const date = dateOf(day);
    if (i !== 0 && (date.getUTCDate() !== 1 || (date.getUTCMonth() - firstMonth + 12) % 3 !== 0)) continue;
    if (i > days.length - 18) continue;
    const [x, y] = calendar ? [11 + w * 9.42, 154] : project(w + .2, 8.7);
    labels.push(`<text x="${x.toFixed(1)}" y="${y.toFixed(1)}">${monthText.format(date)}</text>`);
  }
  // Paint distant columns first so closer days correctly hide their rear faces.
  if (!calendar) cells.sort((a, b) => project(a.w, a.d)[1] - project(b.w, b.d)[1]);
  const marks = cells.map(({ day, i, w, d }) => {
    const { level, count } = day;
    const title = `<title>${dayLabel(day)}</title>`;
    if (calendar) {
      return `<g data-day="${i}">${title}<rect x="${(11 + w * 9.42).toFixed(2)}" y="${(40 + d * 13.4).toFixed(2)}" width="7.65" height="10.8" rx="1.3" fill="${topColors[level]}"/></g>`;
    }
    const height = count / peak * 96;
    const size = .87;
    const a = project(w, d, height), b = project(w + size, d, height);
    const c = project(w + size, d + size, height), e = project(w, d + size, height);
    const left = count ? `<polygon fill="${leftColors[level]}" points="${points([a, e, project(w, d + size), project(w, d)])}"/>` : '';
    const right = count ? `<polygon fill="${rightColors[level]}" points="${points([e, c, project(w + size, d + size), project(w, d + size)])}"/>` : '';
    return `<g data-day="${i}">${title}${left}${right}<polygon fill="${topColors[level]}" points="${points([a,b,c,e])}"/></g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 514 ${calendar ? '180' : '228'}" role="img" aria-labelledby="activity-graphic-title activity-graphic-desc"><title id="activity-graphic-title">GitHub contribution ${calendar ? 'calendar' : 'skyline'} for @fashzd</title><desc id="activity-graphic-desc">${totalLabel(days)} contributions, ${periodLabel(days)}. Each ${calendar ? 'square' : 'column'} represents a day. ${calendar ? 'Lighter squares indicate more activity.' : 'Height is proportional to the contribution count.'}</desc>${marks.join('')}<g fill="#a4abb2" font-family="system-ui,sans-serif" font-size="11">${labels.join('')}</g></svg>`;
}

async function enhanceActivity(figure) {
  const plot = figure.querySelector('.activity-plot');
  const controls = figure.querySelector('.chart-controls');
  const readout = figure.querySelector('.chart-readout');
  let days, view = 'skyline', selected = null;

  function select(index) {
    if (index === selected) return;
    plot.querySelector('[data-selected]')?.removeAttribute('data-selected');
    selected = index;
    if (index !== null) plot.querySelector(`[data-day="${index}"]`)?.setAttribute('data-selected', '');
    readout.textContent = index === null ? periodLabel(days) : dayLabel(days[index]);
  }
  function draw() {
    selected = null;
    plot.innerHTML = chartMarkup(days, view);
    figure.querySelector('[data-activity-count]').textContent = totalLabel(days);
    readout.textContent = periodLabel(days);
    for (const button of controls.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.view === view));
    }
  }
  try {
    const response = await fetch(new URL('./assets/activity/calendar.json', import.meta.url));
    if (!response.ok) throw new Error('Snapshot unavailable');
    days = readSnapshot(await response.json());
  } catch { return; }
  draw();
  controls.hidden = false;
  plot.tabIndex = 0;
  controls.addEventListener('click', event => {
    const button = event.target.closest('button[data-view]');
    if (!button || button.dataset.view === view) return;
    view = button.dataset.view;
    draw();
  });
  plot.addEventListener('pointerover', event => {
    const mark = event.target.closest('[data-day]');
    select(mark ? Number(mark.dataset.day) : null);
  });
  plot.addEventListener('pointerleave', () => select(null));
  plot.addEventListener('keydown', event => {
    let next = selected ?? days.length - 1;
    if (event.key === 'ArrowLeft') next--;
    else if (event.key === 'ArrowRight') next++;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = days.length - 1;
    else return;
    event.preventDefault();
    select(Math.max(0, Math.min(next, days.length - 1)));
  });
  plot.addEventListener('blur', () => select(null));
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6500);
  try {
    const response = await fetch(feedUrl, {
      credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal,
    });
    if (!response.ok) return;
    const refreshed = readFeed(await response.json());
    if (refreshed.at(-1).date < days.at(-1).date) return;
    if (refreshed.every((day, i) => day.date === days[i].date && day.count === days[i].count && day.level === days[i].level)) return;
    days = refreshed;
    draw();
  } catch {
    // Keep the locally served calendar and its exact dates when the public feed is unavailable.
  } finally { clearTimeout(timeout); }
}

if (typeof document !== 'undefined') {
  const figure = document.querySelector('.activity-figure');
  if (figure) enhanceActivity(figure);
}
