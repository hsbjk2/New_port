# Reference Specification

## Overview

This document captures the reference specification for the static recreation of https://aldena.framer.media/. The original site is a 19-page static HTML/CSS/vanilla-JS portfolio. This recreation must match it pixel-perfectly across five routes (`/`, `/about`, `/work`, `/contact`, `/blog`) plus detail and article pages.

## Pages & Routes

| Route | File | Key Elements |
|-------|------|-------------|
| `/` | `index.html` | hero, intro, 6 project bands, services carousel, process, ticker, 3 testimonial cards, FAQ, home-blog CTA, footer |
| `/about` | `about.html` | hero header + trust avatars, intro/editorial/values, team (4 bios), logo marquee, stats grid, CTA, footer |
| `/work` | `work.html` | listing header + search/select/count, 6 project bands, empty-state, footer. **No duplicate `.offer` section.** |
| `/contact` | `contact.html` | hero header, contact-grid (info links + form), contact-gallery, footer |
| `/blog` | `blog.html` | dark listing header + search/select/count, 6 post-cards, empty-state, footer |
| `/work/:slug` | `work-*.html` | detail page: `.page-detail.nav-light` → `.detail-head > .wrap.detail-head-grid > h1 + .reveal`, `.detail-cover`, `.detail-side`/`.detail-meta`, `.detail-content` with `.detail-imgs.cols-2`, `.detail-text`, `.next-project`, footer |
| `/blog/:slug` | `blog-*.html` | article page: `.page-article.nav-light` → `article > .article-head` (h1 + `.detail-summary`), `.article-body > .wrap.article-grid`, `.article-meta` with `.author`/`.author-name`/`.author-role` + dl, `.article-main` with `.article-cover`, `.article-section`, `.article-imgs`, `.more-posts`, `.cta`, footer |
| `/confirm` | `subscribe-confirmation.html` | `.page-confirm` with `.menu-btn`/overlay, `.confirm` containing `.confirm-icon` + h1/p + `.btn btn-light`, footer |

## Layout & Dimensions

### Home (index.html) — Total Height: 11885px

| Section | Y-range (px) | Notes |
|---------|-------------|-------|
| Hero | 0–900 | h1 particle visual, tagline h3 y697 x40 40/500 lh52; lines x42 y800/820/841 14/600; counter x1349 y740; panel text x1090 y774; video intro x40 y1028 280×280 |
| Intro | 900–1890 | black, 52/600 lh57.2 ls-2.08 x611 y1025, founder x611 y1722 40×40 |
| Bands (6 projects) | y1890/2790/3690+ | each 900px min-height; order: Aster Bloom, Nova Grid, Marrow Coffee, Fern Field, Halden Press, Ostara Wine |
| Services | 4590–5490 | active card x166 y4788 1128×504; card split 53.72/46.28; copy padding ~22px; eyebrow+h3 x188, h3 y≈4843 40/600 lh48 ls-1.6, desc y4923 w522, price y5198/$6,000 40/600 y5220; chip x1181 y4828; media x742 y4808 522×464; nested img x794 y4855 418×371; arrows 32×32 near x108/1300 y5024 |
| Process | 5490–6404 | title 72/600 lh72 ls-3.6, first h4 x260 y5842 30/600 lh39, item 001 y5853, body p x260 w500 y5893 |
| Ticker | 6404–6480 |
| Testimonials | 6480–8130 | cards ~898×550, quote 30/600 lh39, name Baskervville 22/500, photo 120×120 |
| FAQ | 8130–9120 | h2 72/600 y8258, sub y8426, first h6 y8535 20/600 lh26, body y8577 w600, aside img x1074 y8527 326×326 |
| Home-blog | 9120–10232 | h2 y9248, grid y9465 443×443 x40/499/957, title y9924 x48, excerpt x60 w403, Read More y10076 |
| CTA | 10232–11132 | labels corners: SINCE 2016 x41 y+42, BRANDING & CONTENT right 1399; 50+ BRANDS SHAPED x41 y+845, BASED IN NEW YORK right 1399; media 400×400 x520 y+250; marquee rows y+398..498 ~148px; button x639..801 y+674..713 |
| Footer | 11132–11885 | h3 x40 y+80 40/600, sub y+136, input 500×47 bg #e6e6e6, button 500×42 y+259, copy y+340, links x899 y+79 20/500, phone x900 y+308 Geist 24/600 #605f5f, email x900 y+343 40/600 |

### About (about.html) — Total Height: 6717px

| Section | Y-range (px) | Notes |
|---------|-------------|-------|
| Header | 600 | h1 x40 y344 110/600 lh110, lead y494 16/500, trust avatars x1104 y496 36px + text x1248 |
| Intro | 600–2573 | eyebrow x40 y728, lead x382 y725 52/600 lh57.2, cols x382/899 y1078 w501 16/500, editorial x40 y970 1360×979, values y2029 |
| Team | 2573–4542 | h2 x491 y2701 72/600, bios x40 w326 15/500 #605f5f, photos x523 440×330, names x1094 Baskervville 32/500, roles x1094 14/600 uppercase #999 |
| Stats | 4542–5062 | logo marquee y~4612, stat nums x40/384/728/1072 y4802 Geist 80/600 lh80, labels y4890 14/600, desc y4915 15/500 #999 w328 |
| CTA | 5063–5963 |
| Footer | 5964–6717 |

### Work (work.html) — Total Height: 6753px

| Section | Y-range (px) | Notes |
|---------|-------------|-------|
| Header | 600 dark | h1 "Selected Works" x40 y236 110/600, lead x40 y386, search x76 y504, select x456 y492 238×44, count x1358 y502 |
| 6 Bands | y600/1500/2400/3300/4200/5100 | each 900px; project order: Aster Bloom, Nova Grid, Marrow Coffee, Fern Field, Halden Press, Ostara Wine |
| Footer | 6000–6753 |

### Contact (contact.html) — Total Height: 2833px

| Section | Y-range (px) | Notes |
|---------|-------------|-------|
| Header | 600 | h1 x40 y365 110/600, lead y515 |
| Info links | x40 w302 h6 20/600 lh26 y≈745/804/863 |
| Form | x494 w906 labels 12/600 y728/836/945/1053, inputs 906×46, email/phone halves 445 at x494/x955, select x494 y967 890×46, textarea 906×160 y1076, submit 906×44 y1276 |
| Gallery | imgs x40/x728 y1298 672×654, captions Baskervville 22/500 white y1688 |
| Footer | 2080–2833 |

### Blog (blog.html) — Total Height: 2686px

| Section | Y-range (px) | Notes |
|---------|-------------|-------|
| Header | 600 dark | h1 x40 y236, lead x40 y386, search input x76 y504 352×20, select x456 y492 238×44, count x1358 y502 Geist 24/600 |
| Listing | 600–1933 | images 443×443 x40/499/957 y728/1287; meta x60/519/977 y748 12/600; excerpt y1172 w403 15/500; title y1187 20/600 lh26 |
| Footer | 1933–2686 |

### Detail (work-aster-bloom.html) — Total Height: 5500px

### Article (blog-brand-voice.html) — Total Height: 5310px

## Typography

### Fonts (local, OFL-licensed)

- **Baskervville** — serif, weights 400 700, used for: h1/h2/h3/h4 headings, display type, service prices, price labels, .h-72/.h-60/.display-52, post titles, service h3, testimonial names, logo text, giant footer text, detail h1/h2, article h1/h2, section h2, value cards, CTA labels, rolling text
- **Inter** — system UI, weights 400 500 600 700, used for: body text, .h-72/.h-60, .section-sub, .eyebrow, .process-name, .process-time, .process-body p, form labels/inputs/selects, counter, meta text, author name/role, stats labels, CTA labels, nav, select btn, button text
- **Geist** — used for: stat nums (.stat-num), footer phone (.footer-phone), CTA labels

### Shared Type Rules

- `.eyebrow`: 12px font-weight 600 line-height 1.2 letter-spacing -0.03em text-transform uppercase color var(--soft)
- `.h-72`: 72px font-weight 600 line-height 1 letter-spacing -0.05em
- `.h-60`: 60px font-weight 600 line-height 1.2 letter-spacing -0.04em
- `.section-sub`: 16px line-height 1.3 color var(--muted) max-width 600px
- `.center`: text-align center
- `.section-sub.center`: margin-inline auto

### Type Scales

| Element | Font | Size | Weight | Line-height | Letter-spacing |
|---------|------|------|--------|-------------|----------------|
| Body | Inter | 15px | 500 | 1.3 | -0.04em |
| H1 | Baskervville | calc((100vw - (2*var(--pad))) * 0.17096) | 600 | 1 | -0.04em |
| H2 | Baskervville | 72px | 600 | 1 | -0.05em |
| H3 | Baskervville | 32px | 500 | 1.2 | -0.04em (or 40/600 lh48 ls-1.6 for detail) |
| H4 | Baskervville | 22px | 500 | 1.2 | -0.04em (detail section h2) |
| H5 | Inter | 26px | 600 | 33.8px | -1.04px |
| H6 | Inter | 20px | 600 | 26px | -0.8px |
| Body text | Inter | 15px | 500 | 1.3 | -0.04em |
| Small text | Inter | 12px | 600 | 13.2px | -0.36px |
| Stat nums | Geist | 80px | 600 | 80px (lh80) | -0.96px |
| CTA labels | mixed | 14px | 600 | 1.2 | -0.03em |

## Colours

| Token | Value | Usage |
|-------|-------|-------|
| --ink | #000000 | Body text, headings |
| --white | #ffffff | Backgrounds, btn-light |
| --muted | #605f5f | Muted text, secondary labels |
| --soft | #999999 | Secondary labels, non-primary text |
| --line | rgba(255, 255, 255, 0.2) | Horizontal rules |
| --line-dark | #e6e6e6 | FAQ border, form field borders |
| --paper | #f4f4f4 | Services bg, footer bg |
| --pad | 40px (20px < 600px) | Page wrap padding |
| --maxw | 1520px | Max content width |
| --wrap | min(100vw - (2*var(--pad)), var(--maxw)) | Container width |

## Assets

### Fonts (local, OFL-licensed)

- `assets/fonts/baskervville.woff2` / `baskervville-italic.woff2`
- `assets/fonts/geist.woff2` / `geist-italic.woff2`
- `assets/fonts/inter.woff2` / `inter-italic.woff2`

### Image Assets (55MB WebP, named by reference hashes)

| Asset | Usage |
|-------|-------|
| `9951CPntYdpWiH0n13bQWSiI.webp` | Home hero background |
| `uJBlWSLvyvXecvCjtO3dd7DrJk.webp` | Founder portrait (about + newsletter) |
| `D9Fkqr9YTnv9JZf3ySNJR2W4Kg.webp` | About page-header-img |
| `Mb7dbQTliyCP8AqxrHCRpEkKrQs.webp` et al. | Trust avatars (5 images) |
| `WguPM6HPYTluOZxSMcYEgbD8qQU.webp` | Aster Bloom band |
| `hH00a4VHWtZ62VAvH51MjlEa1dA.webp` | Aster Bloom detail cover + media |
| `dr9Kjuoj8tBkGoVNCxADGYRQc0.webp` | Nova Grid band + next-project |
| `xrJdHryeemb6EZoFAfmzsqvyA.webp` | Marrow Coffee band |
| `RaLNS4VgX9hxs1sW2xYQzvlrkk.webp` | Fern Field band |
| `hOvpiSlieUl3BJbta2DszojjoU.webp` | Halden Press band |
| `E1BFWtVvx0Ki1hDvwENhzMlXprI.webp` | Ostara Wine band |
| `kpBv8nDwHuDnulhZDyTkA5e3jKY.webp` | Brand Identity service |
| `t7BA8vHW8KWtPHPdXBrQyM50gE.webp` | Visual Design service |
| `F3Hkc6HIgflzBGzwpmXVz9l988.webp` | Content & Voice service |
| `o0pbgb2IJo19Cm8jajdjFYuXf0.webp` | Brand Refresh service |
| `GFfZxqU7yP7bDfc4SYK6oTjxhP0.webp` | Blog post thumbnail |
| `rnAwUwI9QEUlWFS2AfAcBqfS2E.webp` | "The art of white space" thumbnail |
| `3USy4GbPVcqIt9mlHN3CTHVLc.webp` | "Why constraints make better design work" thumbnail |
| `GYo2HArVHQv1mCOdF4g72pKs.webp` | "Color systems that scale" thumbnail |
| `yvaxkMMXh26b1c0HcnRgQxBeYE.webp` | "Designing for performance" thumbnail |
| `OYZccGUzRAYmPuKUnDLEHu4Ecg.webp` | "From wireframe to finished" thumbnail |
| `JQKiV9hqS7rm6aldQ0Z1uylnig.webp` | Article cover + author portrait |
| `kRHKTkGEOH9j8rgGB3OnjnmZE.webp` | Article illustration |
| `Ol4H5V1OxbU3iQ6ShVj5hHkVjnk.webp` | Article illustration |
| `SzjFXUY1x6vnxLmLO3GR6COuBw.webp` | Article illustration |
| `Dwq9BSuZkBJdcGrUPr6Tju956E.webp` | Article illustration |
| `CwRDnaK71gnb49cyGrerAsBcbo.webp` | Testimonial Marcus Bennett photo |
| `OffbPo1xN9en13sHjYeafadd2w8.webp` | Testimonial Elena Ruiz photo |
| `soZrFw6hoHsNFJED4LLBoszdMyE.webp` | Testimonial Priya Nair photo |
| `bF3Hkc6HIgflzBGzwpmXVz9l988.webp` | (additional service imagery) |
| `bg90xKt959PXOTphpNCl0tuSDJo.webp` | FAQ aside background |
| `WguPM6HP.png` / `hH00a4VH.png` / `kpBv8nDw.png` | Cropped references |
| `studio-reel.mp4` | Hero intro + CTA video |
| `reel-poster.webp` | Video poster image |

### Colour Tokens

All colours derive from the CSS `:root` tokens: `--ink`, `--white`, `--muted`, `--soft`, `--line`, `--line-dark`, `--paper`.

## Interactions

### Hero Carousel (initHero)

- `SLIDE_MS = 2500`, `CYCLE_MS = 10000`, `OUT_MS = 600`, `OUT_MOVE_MS = 430`, `IN_DELAY = 670`, `IN_MS = 520`
- Progress bar `.hero-progress-fill` width animates via `progressFraction()` = `(index * SLIDE_MS + elapsed) / max(CYCLE_MS, slides.length * SLIDE_MS)`
- Counter `.hero-counter` updates `pad2(i+1) + '/' + pad2(slides.length)` (e.g. `01/04`)
- Arrows: `[data-hero-prev]` / `[data-hero-next]` click handlers
- Reduced motion: disables slide transitions, snapState instead
- JS class: `.js-anim` added to `<html>` on boot (index uses `class="js-anim"`, others use `class="no-js"`)

### Custom Cursor (initCursor)

- Enabled only for `(hover: hover) and (pointer: fine)` — fine-pointer-only
- White difference-blended dot, follows pointer with interpolation
- Expands on hover targets (`.hero-panel, .band, .post-card, .svc-card.is-prev, .svc-card.is-next, [role="button"]`)
- JS adds `html.has-cursor` class; `.cursor.is-visible { display: block; }`
- Reduced motion: disables shake, cursor still enabled for fine pointers

### Word-by-word Scroll Highlight (splitWords/updateWords)

- `[data-words]` elements split into `.w` spans
- `.w.on` class highlights visible words based on viewport position
- `.split-words .w { color: rgba(255, 255, 255, .4); transition: color .3s linear; }`
- `.split-words .w.on { color: #fff; }`

### Accordions (initAccordion)

- Process: `alwaysOne=true` — only one item open at a time
- FAQ: `alwaysOne=false` — multiple items can be open
- `.acc-trigger` click toggles `.is-open` on item + `aria-expanded`
- `.acc-icon` rotates via `.acc-icon::before,::after` transform
- `.acc-body` transitions `grid-template-rows` 0fr ↔ 1fr

### Services Carousel (initServices)

- Desktop: `.svc-card` with `is-active/is-prev/is-next/is-far` classes
- Layout: absolute positioned, `grid-template-columns: 53.72% 46.28%`
- Drag-to-slide: mouse `mousedown/mousemove/mouseup` and touch `touchstart/touchmove/touchend`
- Click blocking during/after drag (300ms block)
- Arrow buttons `.svc-prev` / `.svc-next`
- On reduced motion: drag gestures disabled, stacked layout
- Card copy + image reveal: `.svc-reveal` class added, transitionDelay `(0.06 + (i % 6) * 0.07)s`
- Services head `.services-head { display: none }` — relies on in-card eyebrow `WHAT WE OFFER`

### Testimonials Pinned Stack (initTestimonials)

- Scroll-driven: `.testi-card.is-active` + `.testi-labels li.is-active`
- Deck geometry: current card at origin, next cards peek out with transform chain
- Reduced motion: cards get `style.transform = ''; style.opacity = ''; style.zIndex = ''`
- Labels clickable (implicit via scroll, not explicit JS)

### Counters (initCounters)

- `[data-count]` elements with `[data-suffix]` 
- Suffixes: `+` (e.g. `1893+`), `+` (e.g. `1886+`), `` (e.g. `1880`), `%` (e.g. `1880%`)
- Final values must be: `1,893+`, `1,886+`, `1,880`, `1,880%`
- IO threshold: 0.4
- On reduced motion: `el.textContent = fmt(target) + suffix` immediately, no animation
- Current local values have `3100` — must be updated to `1893/1886/1880/1880`

### Reveal on Scroll (initReveal)

- `.reveal` elements: `opacity: 0; transform: translateY(24px); transition: opacity .8s var(--ease-out), transform .8s var(--ease-out)`
- `.reveal.is-visible { opacity: 1; transform: none; }`
- On reduced motion: all `.reveal` get `.is-visible` immediately
- RootMargin: `0px 0px -40px 0px` (reveal earlier)
- IO threshold: 0.12

### Custom Select (initSelects)

- `[data-select]` with `.select-btn` / `.select-list` / `.select-value`
- Click opens list, selects update `.select-value` and `[data-value]` on root
- `.is-open` class on root + `[data-select]`
- Keyboard: ArrowDown/Up/Home/End, Escape to close
- Click away to close

### Listing Filters (initListing)

- `[data-listing="work"]` or `[data-listing="blog"]`
- Filter by `data-work`/`data-post` and `data-search`/`data-category`
- `.listing-count` format: `(06)` — 2-digit zero-padded
- `.empty-state` shown/hidden + `[data-empty-term]` text
- Select filter updates `[data-select]` and `state.cat`
- Search updates `state.q`

### Newsletter (initNewsletter)

- Invalid/empty email: 400ms horizontal shake + focus only (no red message/toast)
- Class: `newsletter-input-shake` with `@keyframes newsletterShake { 0%,100%{transform:translateX(0);} 20%{transform:translateX(-8px);} 40%{transform:translateX(8px);} 60%{transform:translateX(-5px);} 80%{transform:translateX(5px);} }`
- Valid email: `msg.textContent = 'Thanks — taking you to your confirmation…'` + `msg.className = 'form-msg is-ok'` + button disabled `Subscribing…` + `window.setTimeout(() => window.location.href = 'subscribe-confirmation.html?email=' + encodeURIComponent(value), 500)`
- Cancel shake on any `input` activity
- Reduced motion: disables shake animation

### Contact Form (initContactForm)

- Validation messages (exact):
  - `Please tell us your name.` (name empty)
  - `Please add your email address.` (email empty)
  - `That email address does not look right.` (invalid format)
  - `Please check the phone number.` (invalid phone)
  - `Please pick a project type.` (no selection)
  - `Tell us a little about your project.` (message empty)
  - `Please add a little more detail (10+ characters).` (message < 10 chars)
- Invalid submit: `Please fix the highlighted fields and try again.` + `.form-msg.is-error`
- Success: `.form-success` with `.tick` svg, h3 `Thank you, <firstname>.`, p with email, `.btn.btn-outline-dark` "Send another message" which restores form/reset/focus
- Loading: 1100ms with `Sending…`, then success state
- Fields re-enable on "Send another message"

### Motion Layer (initMotion)

- Gated on `!reduceMotion.matches && html.js-anim`
- Adds `.wr` + `.is-in` via `observeEnter` to: `.process-title, .faq-lead h2, .home-blog h2, .services-head h2, .more-posts h2, .next-head h2`
- Adds `.svc-reveal` to `.svc-copy > *, .svc-chip` with transitionDelay `(0.06 + (i % 6) * 0.07)s`
- Adds `.is-in`/`.is-info` to bands on scroll
- Adds `.f-rev` then `.is-visible` to footer elements via IO `{threshold: 0.05, rootMargin: '0px'}`
- `.reveal.in` opacity/transform vs JS `.is-visible` (and motion headings `.is-in`)
- Rolling text: `.roll` / `.roll-line` / `.roll-char` / `.roll-char__in` per-letter/h whole-label
- Band hover: `.is-expanded` on mouseenter/focus, media/img opacity 1, info opacity 1, view-more-overlay opacity 1
- Hero parallax: `.hero-bg` translate3d(0, y*0.3, 0) capped at 600px
- CTA marquee transform and media parallax on scroll
- Footer pieces rise in `.is-visible`

### Reduced Motion (prefers-reduced-motion: reduce)

- `html { scroll-behavior: auto; }`
- `*, *::before, *::after { animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important; }`
- `.js-anim .hero-title .word, .js-anim .cta-title .word, .js-anim .intro-body .word { transform: none !important; }`
- Particle system: `motionEnabled = !reduceMotion.matches`
- Cursor: `window.matchMedia('(prefers-reduced-motion: reduce)')` — shake disabled, but cursor still fine-pointer-only
- Accordions, ticker, marquee: all disabled/ simplified
- Reveal: immediate `.is-visible` add
- Counters: immediate `fmt(target) + suffix`
- Services drag: disabled
- Band hover: disabled
- Hero carousel: snapState (no transition)

### No-js Fallback

- `html:not(.js) .hero-title .word, html:not(.js) .cta-title .word, html:not(.js) .intro-body .word { transform: none; }`
- Index: `<html class="js-anim">` → boot removes `no-js`, adds `js-anim`
- Secondary pages: `<html class="no-js">` → boot removes `no-js`, adds `js-anim` if no reduced motion

## Responsive Breakpoints

| Width | Changes |
|-------|---------|
| 1920 | Reference full width |
| 1440 | Reference full width |
| 1366 | Full width, see mobile adjustments below |
| 1024 | See mobile adjustments |
| 768 | See mobile adjustments |
| 390 | iPhone SE |
| 360 | iPhone SE (compact) |
| < 600px | Font pad reduces to 20px |

### Mobile (max-width: 900px)

- `.intro-grid`: `grid-template-columns: 1fr`
- `.intro-main`: `padding-left: 0`
- `.hero-title`: `font-size: clamp(32px, 11vw, 64px); white-space: normal`
- `.hero-tagline`: `font-size: 24px; bottom: 120px`
- `.hero-panel`: `width: calc(100% - (2*var(--pad)))`
- `.band-info`: `left: var(--pad); width: calc(100% - (2*var(--pad)))`
- `.svc-card`: `left: var(--pad); width: calc(100% - (2*var(--pad))); grid-template-columns: 1fr; height: auto; top: 12%`
- `.svc-prev`: `left: 8px`
- `.svc-next`: `right: 8px`
- `.faq-grid`: `grid-template-columns: 1fr; column-gap: 0`
- `.faq-aside`: `padding-top: 24px`
- `.post-grid`: `grid-template-columns: 1fr`
- `.home-blog .post-grid`: `grid-template-columns: 1fr`
- `.site-footer .wrap`: `height: auto; min-height: 753px`
- `.footer-links, .footer-socials, .footer-phone, .footer-email`: `position: static; margin-top: 16px`
- `.footer-giant`: `font-size: clamp(48px, 14vw, 96px)`
- `.process-title`: `margin-left: 0`
- `.process-trigger`: `grid-template-columns: 1fr`
- `.process-body p`: `margin-left: 0`
- `.testi-card`: `width: 90%`
- `.cta-media`: `width: 280px; max-width: 70vw`
- `.cta .btn`: `top: calc(50% + 160px)`
- `.page-header h1`: `font-size: 48px`
- `.listing-bar`: `flex-wrap: wrap`
- `.site-nav`: `display: none`

## Spec Files Required

1. `reference-specification.md` — ✓ (written above)
2. `page-section-inventory.md` — inventory of all page sections, their DOM structure, and key measurements
3. `asset-inventory.md` — inventory of all local assets (fonts, images, video), their sizes, and usage
4. `interaction-inventory.md` — inventory of all interactions, states, and event handlers
5. `responsive-specification.md` — responsive rules per breakpoint, including reduced motion fallbacks
