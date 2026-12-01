# Fatin — Independent AI Engineering & Consulting

A responsive consulting website and portfolio for [fashzd.github.io](https://fashzd.github.io/), focused on AI agents, workflow automation, and AI product engineering for US SaaS teams and software agencies. Built with HTML, CSS, and vanilla JavaScript, with locally served fonts and actual project screenshots. No build process or runtime dependencies.

## Preview

Serve the repository over HTTP with any static server. For example:

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Then open http://127.0.0.1:4173. The core portfolio also works without JavaScript; JavaScript adds project filtering, case study dialogs, screenshot galleries, the workflow illustration controls, mobile menu, and email copying.

## Content

- `index.html`: services, project summaries, delivery process, professional background, course credentials, international-client FAQ, contact details, and SEO metadata.
- `hackathons.html`: lablab.ai projects and their hackathon certificates, with original project and certificate verification links.
- `styles.css`: responsive design, locally hosted typography, and reduced-motion support.
- `hackathons.css`: homepage hackathon highlights, the build log, and responsive certificate galleries.
- `consulting.css`: client-facing sections and responsive adjustments that retain the original portfolio design.
- `script.js`: interactions and the detailed case study content in `projectDetails`.
- `assets/projects/`: original project screenshots.
- `assets/course-certificates/`: unchanged original AMD AI Academy PDFs. Course names and recipient names are stored in the PDF form fields; preserve those fields when handling the originals.
- `assets/hackathons/`: optimized original submission covers from the public lablab.ai profile.
- `assets/certificates/`: unmodified original certificate PNGs and lightweight WebP previews. Originals load when opened or downloaded.
- `project-notes.md`: source material for the experience and project descriptions.

Update both project summaries in `index.html` and case studies in `script.js` when changing project details. Add real profile or certificate links only when available. The portfolio makes no calls to AI services and collects no visitor data.

## Commercial content

The main navigation prioritizes services, selected work, the delivery process, and contact. Courses and hackathons remain on the homepage as supporting evidence, with archive and course links in the footer. The public projects are labelled as independent products, an MVP/demo, or portfolio work; descriptions cover working behavior and engineering contributions rather than unmeasured client impact.

The primary project enquiry uses the existing email address with a prefilled brief. There is no contact-form backend or booking integration. Add a verified booking or LinkedIn URL when supplied. Call times are agreed with the client; the site does not promise fixed US business-hours coverage. Domain changes and legal business disclosures require confirmed owner details.

The hackathon records come from [Fatin's lablab.ai profile](https://lablab.ai/u/@faz3d). These are **certificates of completion** from the events. The displayed issue dates come from the public certificate records and differ from the hackathon event dates. Each project links to its matching certificate, and each certificate links back to the issuer's public record.

## GitHub Pages

Publish the root directory of the repository's `main` branch in GitHub Pages settings. `.nojekyll` lets Pages serve these static files directly. Relative asset URLs also support previews under a subdirectory. If moving to a different public domain, update the canonical URL, Open Graph URLs, `robots.txt`, and `sitemap.xml`.

## Fonts

DM Sans and Instrument Serif are distributed under the SIL Open Font License. Their license texts are in `assets/fonts/`.

The homepage Courses & Certifications section links to AMD AI Academy and DeepLearning.AI issuer records. Agent Skills with Anthropic is labelled as a course accomplishment, matching the issuer. The AMD records show the completion year; their original PDFs preserve the source date exactly.

Course visuals use the original AMD certificate contents, the issuer-generated DeepLearning.AI certificate image, and the official Agent Skills course thumbnail (credited to its instructor). The DeepLearning.AI takeaways follow the published course outlines. AMD’s detailed syllabus requires a login, so those cards use broad learning-focus descriptions supported by their certificate titles and linked first-party learning resources.
