# Content Replacement Guide

## Replace first

- Name and title in page metadata and header
- Brand statement on the homepage hero
- Email address and social links
- Project names, descriptions, metrics, and image paths
- Biography and resume link
- Service descriptions and pricing guidance
- Food gallery captions and post URLs

## Content collections

All content lives in `data.js` under:

- `siteData.profile`
- `siteData.services`
- `siteData.projects`
- `siteData.foodStories`
- `siteData.referenceAnalysis`

## Image replacement

The site currently uses local SVG placeholders in `assets/`. Replace them with optimized WebP, AVIF, JPG, or PNG files and update the paths in `data.js`.

Recommended aspect ratios:

- Hero and cover images: `4:5`, `3:4`, `16:10`
- Gallery images: mixed `3:2`, `4:5`, `1:1`
- Food images: one portrait, one square, one landscape minimum

## Contact form destination

The Contact form opens a prefilled email draft. The default recipient is `siteData.profile.email` in `data.js`. You can override it in `site-config.js`:

```js
window.siteConfig = {
  siteUrl: "https://your-domain.com",
  contactEmail: "hello@your-domain.com",
  socialLinks: {
    instagram: "https://www.instagram.com/your-account/",
    linkedin: "https://www.linkedin.com/in/your-account/",
    foodInstagram: "https://www.instagram.com/stay_fed_/"
  }
};
```

## Sitemap

- `/`
- `/work.html`
- `/project.html?slug=...`
- `/about.html`
- `/contact.html`

## Component inventory

- Global header and overlay mobile nav
- Footer with back-to-top action
- Hero composition
- Featured project cards
- Services marquee
- Accordion services preview
- Archive filter toolbar
- Dynamic project case-study renderer
- Contact form

## Design-token system

- Background: `#f3ecdf`
- Surface: `#fbf6ee`
- Text: `#1e1a17`
- Muted text: `#6d6258`
- Accent gold: `#af8452`
- Border: `rgba(30, 26, 23, 0.12)`
- Radius large: `28px`
- Radius medium: `20px`
- Serif: `"Cormorant Garamond", serif`
- Sans: `"Manrope", sans-serif`

## Animation specification

- Intro reveal timing: `500ms` to `900ms`
- Buttons and hover states: `250ms` to `350ms`
- Ambient marquees: linear infinite movement
- Parallax: transform-only, clamped for performance
- Reduced-motion mode disables marquee, parallax, cursor, and large reveals

## Performance and accessibility review

- Semantic heading structure used across pages
- Focus-visible states added
- Mobile menu includes `aria-expanded` and background scroll lock
- Accordions use native buttons and `hidden` states
- Form uses labels, inline errors, and live status text
- Animations rely on opacity and transform where possible
- Placeholder images are local and lightweight

## Placeholder items still recommended

- Final logo or monogram
- Production domain
- Resume file
- Real testimonials
- Real social links
- Final project imagery
