# Responsive Specification

## Breakpoints

| Label | Width | Description |
|-------|-------|-------------|
| Desktop large | 1920px | Reference width; full hero, full bands, 4-column grid |
| Desktop | 1440px | Reference width; primary design width |
| Laptop | 1366px | Full width, minor adjustments to grid gaps |
| Tablet | 1024px | Column grid adjustments, font size clamping |
| Mobile large | 768px | Single column, stacked layouts |
| Mobile small | 390px | iPhone SE portrait; tightest constraints |
| Mobile very small | 360px | Compact mobile; minimum viable width |
| Phone threshold | 600px | `@media (max-width: 600px)` — pad variable changes |

## Home Page (index.html) Responsive Rules

### Above 900px (desktop)

- Full hero with all taglines, progress bar, counter
- 6 project bands with full-width media and info panels
- 4-column services carousel with card split 53.72/46.28
- Full process accordions with 220px trigger column
- Full ticker with 60px gap
- 3 testimonial cards with full deck geometry
- 6 FAQ accordions
- 3-column post grid
- Full CTA with media 400×400, marquee rows y+398..498
- Footer with all elements in original positions

### Below 900px (max-width: 900px)

| Rule | Value |
|------|-------|
| `.intro-grid` | `grid-template-columns: 1fr` (single column) |
| `.intro-main` | `padding-left: 0` |
| `.hero-title` | `font-size: clamp(32px, 11vw, 64px); white-space: normal` |
| `.hero-tagline` | `font-size: 24px; bottom: 120px` |
| `.hero-panel` | `width: calc(100% - (2 * var(--pad)))` (full width) |
| `.band-info` | `left: var(--pad); width: calc(100% - (2 * var(--pad)))` (full width, padded) |
| `.svc-card` | `left: var(--pad); width: calc(100% - (2 * var(--pad))); grid-template-columns: 1fr; height: auto; top: 12%` |
| `.svc-prev` | `left: 8px` |
| `.svc-next` | `right: 8px` |
| `.faq-grid` | `grid-template-columns: 1fr; column-gap: 0` (single column) |
| `.faq-aside` | `padding-top: 24px` (reduced from 269px) |
| `.post-grid` | `grid-template-columns: 1fr` (single column) |
| `.home-blog .post-grid` | `grid-template-columns: 1fr` |
| `.site-footer .wrap` | `height: auto; min-height: 753px` |
| `.footer-links, .footer-socials, .footer-phone, .footer-email` | `position: static; margin-top: 16px` (absolute → static) |
| `.footer-giant` | `font-size: clamp(48px, 14vw, 96px)` (fluid) |
| `.process-title` | `margin-left: 0` (centered) |
| `.process-trigger` | `grid-template-columns: 1fr` (single column, no 220px trigger) |
| `.process-body p` | `margin-left: 0` (full width) |
| `.testi-card` | `width: 90%` (narrower stack) |
| `.cta-media` | `width: 280px; max-width: 70vw` (smaller) |
| `.cta .btn` | `top: calc(50% + 160px)` (lower position) |
| `.page-header h1` | `font-size: 48px` (reduced from 110px) |
| `.listing-bar` | `flex-wrap: wrap` (search/select wrap to next line) |
| `.site-nav` | `display: none` (hidden on mobile) |

### Below 600px (max-width: 600px)

- `:root { --pad: 20px; }` — page padding halves from 40px to 20px
- All mobile rules above apply additionally
- `.hero-panel` width becomes `calc(100% - (2 * 20px)) = calc(100% - 40px)`
- `.footer-giant` fluid size already handles this

## About Page (about.html) Responsive Rules

### Above 900px

- Full hero header with h1 110px/600 lh110
- Intro grid 571fr 789fr (two-column)
- Cols with two paragraphs
- Editorial figure 1360×979
- Values grid 4 value-cards
- Team 4 rows with bios, photos 440×330
- Stats grid 4 stats with Geist 80px numbers
- CTA positioned for about
- Footer same as home

### Below 900px

- `.about-grid`: single column flow
- Intro: single column, text above values
- Trust avatars: single row, full width
- Values: single column, stacked value-cards
- Team: single column, bios stacked full-width
- Stats: single column, stacked stat items
- CTA: full width, lower position
- Footer: same adjustments as home

### Below 600px

- `:root { --pad: 20px; }`
- All mobile-large rules apply
- Headings fluid: `font-size: clamp()` where appropriate
- Grid columns: 100%

## Work Page (work.html) Responsive Rules

### Above 900px

- 6 project bands full-width with media 37%/1:1, info at 31.47%/74.2%
- Services carousel 4 cards with 53.72/46.28 split
- Listing header with search, select, count (06)
- Empty state hidden initially
- Footer with full navigation

### Below 900px

| Rule | Value |
|------|-------|
| `.band-info` | `left: var(--pad); width: calc(100% - (2 * var(--pad)))` (full width) |
| `.svc-card` | `left: var(--pad); width: calc(100% - (2 * var(--pad))); grid-template-columns: 1fr; height: auto; top: 12%` |
| `.svc-prev` | `left: 8px` |
| `.svc-next` | `right: 8px` |
| `.site-nav` | `display: none` |
| `.listing-bar` | `flex-wrap: wrap` |
| `.search-box, .select` | `width: 100%` (full-width search and select) |
| `.empty-state` | Visibility based on filter results |
| Footer | Full width, adjusted positions |

### Below 600px

- Same as 900px rules with `:root { --pad: 20px; }`
- Band media: aspect-ratio still 1/1 but full-width with centered crop
- Select width: 100%

## Contact Page (contact.html) Responsive Rules

### Above 900px

- Form with split fields: email 445px at x494, phone 445px at x955
- Gallery images 672×504 side by side
- Info links at left, form at right
- Footer with phone 24px/600 #605f5f at x860 y308, email 40px/600 at x860 y343
- Gallery captions Baskerville 22/500 white at y1688

### Below 900px

| Rule | Value |
|------|-------|
| Form fields: single column | All `.field` full width; `.field.field-row` becomes `.field` single |
| Email input: width 100% | |
| Phone input: width 100% | |
| Select: width 100% | |
| Textarea: width 100% | |
| Gallery: single column | `.gallery-card` stacks vertically |
| Info links: static position | `.contact-info` full width, links full width |
| Footer phone/email: static position | `.footer-phone`, `.footer-email` `position: static; margin-top: 16px` |

### Below 600px

- Same as 900px with `:root { --pad: 20px; }`
- Form labels: 12px/600 size
- Inputs: 906×46 (full width, height may reduce)
- Select: full width 238×44 at 494 y967 (from original) — but with 100% width
- Textarea: 906×160 full width

## Blog Page (blog.html) Responsive Rules

### Above 900px

- 3-column post grid (443×443 images)
- Dark header with search 352×20 at x76, select 238×44 at x456, count x1358 y502
- Excerpt 15/500 y1172, title 20/600 lh26 y1187
- Footer with phone/email at x900

### Below 900px

| Rule | Value |
|------|-------|
| Post grid: 1 column | `.post-grid` `grid-template-columns: 1fr` |
| Search input: width 100% | `.search-box input` full width |
| Select: width 100% | `.select` full width |
| Count: still visible | `.listing-count` `(06)` |
| Empty state: shows/hides based on results | |
| Footer: phone/email stack vertically | `.footer-phone`, `.footer-email` `position: static; margin-top: 16px` |

### Below 600px

- Same as 900px with `:root { --pad: 20px; }`
- Search/select full width 100%
- Heading sizes: `clamp()` where used

## Detail Page (work-aster-bloom.html) Responsive Rules

### Above 900px

- Full detail head with h1 + summary + intro
- Cover image 1360×765
- Detail-side meta with Type/year/client
- Detail-content with `.detail-imgs.cols-2` (2×2 grid of 672×672)
- `.detail-text` with labels and H2 paragraphs
- Next project band anchor

### Below 900px

- Single column layout
- `.detail-imgs` becomes `.detail-imgs cols-2` but with 1 column flow (each img full width, stacked)
- Meta still visible below cover
- Text blocks stack vertically

### Below 600px

- Full width everything
- Headings scaled down
- Meta below content

## Article Page (blog-brand-voice.html) Responsive Rules

### Above 900px

- Article head with h1 + h5 subheading (26px/600/33.8px/-1.04px #605f5f)
- Article body with meta (author Marcus Bennett 15px/500/19.5px/-0.6px + role Brand Strategist)
- 2-column article-grid with cover 906×604 + sections + 2×2 article-imgs 445×445
- More posts grid 4 cards
- CTA same as other pages
- Footer

### Below 900px

- Single column article body
- Cover full width, sections below
- Article images full width, stacked
- Meta still above or below cover
- Post grid 1 column

### Below 600px

- Full width everything
- Heading sizes reduced via clamp()
- Meta and content reflow

## Reduced Motion Responsive

All reduced motion behaviors from the interaction inventory apply above — the CSS `@media (prefers-reduced-motion: reduce)` rules take precedence over all above responsive rules. Key overrides:

- `animation-duration: .01ms !important`
- `transition-duration: .01ms !important`  
- `animation-iteration-count: 1 !important`
- Hero carousel: snapState instead of transition
- Services drag: disabled, static layout
- Band hover: disabled
- Counters: immediate values
- Reveal: immediate `.is-visible`
- Particle system: disabled
- Custom cursor: shake disabled, but fine-pointer logic still applies

## CSS Container Queries / Named Breakpoints

The CSS uses custom properties:

```css
:root {
  --pad: 40px;
}
@media (max-width: 600px) {
  :root { --pad: 20px; }
}
```

All `.clamp()`-based typography uses these tokens. The `--wrap` calculates:

```css
--wrap: min(100vw - (2 * var(--pad)), var(--maxw));
```

Where `--maxw: 1520px`. This means:

- Above 1560px (1920 - 80): wrap = 1520px (maxed out)
- Between 600px and 1560px: wrap = 100vw - 80px (fluid)
- Below 600px: wrap = 100vw - 40px (fluid with smaller pad)

## Responsive Summary Table

| Feature | 1920 | 1440 | 1366 | 1024 | 768 | 390 | 360 | <600 |
|---------|------|------|------|------|-----|-----|-----|------|
| Pad | 40px | 40px | 40px | 40px | 40px | 20px | 20px | 20px |
| Wrap | 1520px | 1520px | fluid | fluid | fluid | fluid | fluid | fluid |
| Hero title | full | full | clamp(32px,11vw,64px) | clamp | clamp | clamp | clamp | clamp |
| Hero tagline | full | full | 24px bottom:120px | clamp | clamp | clamp | clamp | clamp |
| Services cards | 4, 53/46 split | 4, 53/46 split | 4, responsive | 1 fr | 1 fr | 1 fr | 1 fr | 1 fr |
| Post grid | 3 col | 3 col | 3 col | 1 col | 1 col | 1 col | 1 col | 1 col |
| Footer links | absolute | absolute | absolute | static | static | static | static | static |
| Footer giant | 600×calc | 600×calc | clamp(48px,14vw,96px) | clamp | clamp | clamp | clamp | clamp |
