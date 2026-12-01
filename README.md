# Fatin Ruhul Shahazad

Fatin’s portfolio for contract backend engineering, AI development, and AI optimization. The site uses static HTML, CSS, JavaScript, and locally hosted DM Sans. [View the portfolio](https://fashzd.github.io/)

## Local preview

Run this command from the repository root and open [the local homepage](http://127.0.0.1:4173/).

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

GitHub Pages serves the root of `main` directly. Changes to the public domain also require updating the canonical and social URLs, `robots.txt`, and `sitemap.xml`.

## Updating the site

- **Homepage.** Edit the introduction, services, project rows, and contact details in `index.html`. The primary contact link opens a draft addressed to Fatin.
- **Projects.** Each project has the same space and links. Keep the rows in alphabetical order and update the matching entry in `projectDetails` in `script.js` when changing screenshots or walkthroughs.
- **Courses.** `courses.html` holds the AMD AI Academy and DeepLearning.AI records, visuals, learning notes, and issuer links. The original AMD PDFs retain their certificate form fields.
- **Hackathons.** `hackathons.html` pairs submissions with certificate previews, original downloads, and issuer records. The displayed certificate issue dates can differ from event dates. [lablab.ai profile](https://lablab.ai/u/@faz3d)
- **Design.** `styles.css` defines the shared typography, navigation, and dialogs. `consulting.css` styles the homepage and `hackathons.css` styles both archives. Font licenses are included in `assets/fonts/`.

## GitHub contribution graph

The skyline and calendar show the same 365 days of activity for [@fashzd](https://github.com/fashzd). Column height represents the daily contribution count. The first page load includes a rendered skyline, total, and date range. JavaScript enables the view switch and day-by-day inspection, then checks a public feed for updated counts. The local snapshot stays visible if the feed is unavailable. [Public feed source](https://github.com/grubersjoe/github-contributions-api)

To refresh the bundled graph and its fallback caption, run `node scripts/refresh-activity.mjs` with Node.js 20 or newer. An optional path to a downloaded feed JSON allows the same command to run offline.
