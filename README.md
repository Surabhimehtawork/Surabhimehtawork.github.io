# Surabhi Mehta Portfolio

A premium, editorial-style personal portfolio website built with plain HTML, CSS, and JavaScript. The site is fully static, data-driven, and structured so content can be replaced without redesigning layouts.

## What is included

- Multi-page portfolio site
- Work archive with filters and load-more behavior
- Reusable project case-study template
- About and Contact pages
- Motion system with reduced-motion support
- Editable content collections in `data.js`
- SEO support with metadata, schema, `robots.txt`, and `sitemap.xml`
- Configurable contact form endpoint in `site-config.js`

## Files

- `index.html`: homepage
- `work.html`: project archive
- `project.html`: dynamic case-study template using `?slug=...`
- `about.html`: biography and experience page
- `contact.html`: inquiry page
- `styles.css`: global design system and responsive layouts
- `data.js`: content model for projects, services, and food
- `app.js`: rendering, filtering, transitions, accordions, form logic, and motion
- `site-config.js`: editable runtime config
- `CONTENT_GUIDE.md`: replacement guide and implementation notes

## Local preview

Use any static server. For example:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080`.

## Contact form setup

The Contact form validates the fields and opens a prefilled draft in the visitor’s email app. The visitor reviews and sends the draft there. The recipient comes from `siteData.profile.email` in `data.js` or an optional `contactEmail` override in `site-config.js`.

## Deployment

This site can be deployed to Netlify, Vercel static hosting, GitHub Pages, Cloudflare Pages, or any standard static host.

## Content updates

Update all portfolio content inside `data.js`. Project pages, work filters, service blocks, and the food gallery all pull from that shared content source.

## Reference analysis summary

The reference direction was interpreted at a high level as:

- oversized serif-led typography balanced by clean body text
- strong whitespace and asymmetric image placement
- image-led storytelling instead of dense copy
- layered motion using parallax, reveals, and horizontal movement
- calm pacing with premium editorial restraint

No branding, layout, imagery, or source assets were copied directly.
