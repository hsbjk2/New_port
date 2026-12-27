# Interaction Inventory

## Cursor (initCursor)

| Behavior | Detail |
|----------|--------|
| Enable condition | `(hover: hover) and (pointer: fine)` — fine-pointer-only |
| JS check | `window.matchMedia('(hover: hover) and (pointer: fine)')` |
| Class added | `html.has-cursor` (by `enable()` function) |
| Appearance | White dot 14px diameter, difference-blended, follows pointer |
| Expansion | Grows to 40px `.is-large` on hover targets |
| Targets | `a, button, .hero-panel, .band, .post-card, .svc-card.is-prev, .svc-card.is-next, [role="button"]` |
| Reduced motion | Shake disabled, but cursor still enabled for fine pointers |
| Destroy | Removes element, removes `has-cursor`, nulls `cursorApi` |
| Events | pointermove, pointerleave, mouseleave/mouseenter, blur, fine change |

## Custom Cursor States

| State | Class | Appearance |
|-------|-------|------------|
| Default | `.cursor` (display:none) | Hidden until enabled |
| Visible | `.cursor.is-visible { display: block; }` | White dot shown |
| Large on target | `.cursor.is-large .cursor__dot { width: 40px; opacity: .6; }` | Expands over interactive elements |
| Following | Smooth interpolation: `curX += (targetX - curX) * a` where `a = 1 - Math.pow(0.70, dt / 16.667)` |

## Word-by-word Scroll Highlight (splitWords/updateWords)

| Behavior | Detail |
|----------|--------|
| Elements | `[data-words]` |
| Split into | `.w` spans, one per word |
| Highlight | `.w.on` class adds `color: #fff` |
| Dimmed | `.split-words .w` default `color: rgba(255,255,255,.4)` |
| Update logic | Based on viewport: `p = clamp((start - r.top) / max(1, (start - end)), 0, 1)` where `start = vh * 0.82`, `end = Math.max(vh * 0.32, 200)` |
| Count | `Math.round(p * b.words.length)` words highlighted |
| Initial load | `updateWords()` called in `boot()` |
| Resize/nav | Recalculated on window resize |

## Hero Carousel (initHero)

| Behavior | Detail |
|----------|--------|
| Auto cycle | `SLIDE_MS = 2500` per slide, `CYCLE_MS = 10000` (4 slides × 2500, with overlap) |
| Progress bar | `.hero-progress-fill` width = `progressFraction() * 100%` where `progressFraction() = (index * SLIDE_MS + elapsed) / max(CYCLE_MS, slides.length * SLIDE_MS)` |
| Counter | `.hero-counter` shows `01/04` format, padded 2-digit |
| prev/next arrows | `[data-hero-prev]` / `[data-hero-next]` click handlers |
| Manual override | Clicking arrow resets auto-cycle, `elapsed = 0` |
| Reduced motion | Disables transitions, `snapState(index)` immediately, no animation |
| Reduced motion class | `.js-anim .hero-title .word { transform: none !important; }` |

### Hero Progress Fill CSS

```css
.hero-progress span { flex: 1; height: 2px; background: rgba(255,255,255,.28); overflow: hidden; position: relative; }
.hero-progress span::after { content: ''; position: absolute; inset: 0; background: #fff; transform-origin: left; transform: scaleX(0); transition: transform .5s linear; }
.hero-progress span.is-done::after { transform: scaleX(1); }
.hero-progress span.is-active::after { animation: heroBar var(--hero-dur, 6s) linear both; }
.hero.is-paused .hero-progress span.is-active::after { animation-play-state: paused; }
@keyframes heroBar { from { transform: scaleX(0); } to { transform: scaleX(1); } }
```

## Accordions (initAccordion)

| Behavior | Process | FAQ |
|----------|---------|-----|
| Always one open | `alwaysOne=true` | `alwaysOne=false` |
| Item toggle | Click trigger → toggle `.is-open` + `aria-expanded` | Same, but multiple can be open |
| Icon rotation | `.acc-icon::before`/`.acc-icon::after` transform rotate | Same SVG structure, no fixed open/close state required |
| Body transition | `grid-template-rows: 0fr ↔ 1fr` over .45s | Same structure |
| Open/close animation | Body expands/collapses height | Same |

## Services Carousel (initServices)

| Behavior | Detail |
|----------|--------|
| Desktop layout | 4 cards absolute-positioned, `grid-template-columns: 53.72% 46.28%` |
| Card states | `is-active` (center), `is-prev` (left), `is-next` (right), `is-far` (far right) |
| Drag-to-slide | Mouse: `mousedown` (if not on arrow/link/button) → `mousemove` tracks `dragDelta` → `mouseup` decides direction if `absDelta > 40px` |
| Touch: | `touchstart/touchmove/touchend` same logic, `e.preventDefault()` on touchmove |
| Click blocking | 300ms block after drag end via `clickBlocked` timer |
| Arrow buttons | `.svc-prev` / `.svc-next` click → `go(active ± 1)` |
| Drag direction | Drag left (negative delta) → next service (`go(active + 1)`); Drag right (positive) → previous (`go(active - 1)`) |
| Reduced motion | Drag gestures disabled; cards stay in default layout |
| Card copy reveal | `.svc-reveal` class added to `.svc-copy > *, .svc-chip` with `transitionDelay: (0.06 + (i % 6) * 0.07)s` |
| Services head | `.services-head { display: none }` — relies on in-card eyebrow `WHAT WE OFFER` |

### Drag Decision Logic

```
absDelta > dragThreshold (40px)
  → dragLeft (delta < 0): go(active + 1) [next service]
  → dragRight (delta > 0): go(active - 1) [previous service]
```

## Testimonials Pinned Stack (initTestimonials)

| Behavior | Detail |
|----------|--------|
| Scroll-driven | `.testi-card.is-active` + `.testi-labels li.is-active` updated based on scroll position |
| Deck geometry | Current card at origin (0,0); next cards have transforms with translateY + rotate + scale |
| Label click | Labels clickable implicitly via scroll; `lis toggles .is-active` |
| Reduced motion | All cards get `style.transform = ''; style.opacity = ''; style.zIndex = ''`; no deck geometry |
| Auto-update | `updateTestimonials()` called on every scroll tick |
| Current position | `p = total > 0 ? scrolled / total : 1` where `scrolled = clamp(-rect.top, 0, total)` |
| Current card index | `act = clamp(Math.round(t), 0, n - 1)` where `t = p * (n - 1)` |

## Counters (initCounters)

| Behavior | Detail |
|----------|--------|
| Elements | `[data-count]` with `[data-suffix]` |
| Final values | `1,893+`, `1,886+`, `1,880`, `1,880%` (was 3100 in local, must be updated) |
| Format | `fmt(target) + suffix` where `fmt(v) = Math.round(v).toLocaleString('en-US')` |
| Animation | Count-up from 0 to target over 1700ms using `easeOut` cubic-bezier(0.22, 0.61, 0.36, 1) |
| IO threshold | 0.4 (IntersectionObserver) |
| Reduced motion | Immediate: `el.textContent = fmt(target) + suffix` — no animation |
| Current local values | `data-count="3100"` with suffixes `+`, `+`, ``, `%` — must change to `1893`/`1886`/`1880`/`1880` |

### Counter HTML Example

```html
<div class="stat reveal">
  <p class="stat-num" data-count="1893" data-suffix="+">3100+</p>
  <p class="stat-label">Projects Completed</p>
  <p class="stat-desc">From full rebrands to focused identity work.</p>
</div>
```

## Reveal on Scroll (initReveal)

| Behavior | Detail |
|----------|--------|
| Elements | `.reveal` |
| Default state | `opacity: 0; transform: translateY(24px); transition: opacity .8s var(--ease-out), transform .8s var(--ease-out)` |
| Visible state | `.reveal.is-visible { opacity: 1; transform: none; }` |
| IO config | `{threshold: 0.12, rootMargin: '0px 0px -40px 0px'}` — reveals earlier |
| Reduced motion | All `.reveal` get `.is-visible` immediately on load |
| Multiple reveals | Each observed independently; `io.unobserve(en.target)` after first view |
| Browser support | Requires IntersectionObserver; falls back to adding `.is-visible` to all |

## Custom Select (initSelects)

| Behavior | Detail |
|----------|--------|
| Elements | `[data-select]` with `.select-btn`, `.select-list`, `.select-value`, `.select-caret` |
| Open/close | Click btn toggles `.is-open` on root, `aria-expanded` on btn |
| Select action | Clicking a list button: updates `.select-value`, `[data-value]` on root, closes list |
| Keyboard | ArrowDown/Up navigate, Home/End jump, Escape closes |
| Selection aria | `.select-list button.is-active` has `aria-selected="true"` |
| Outside click | Document click closes if `open && !root.contains(e.target)` |
| Select-value | Displays selected option text |

### Select HTML Structure

```html
<div class="select" data-select data-value="all">
  <button class="select-btn">
    <span class="select-value">All</span>
    <svg>...</svg>
  </button>
  <div class="select-list" role="listbox">
    <button data-value="all" aria-selected="true">All</button>
    <button data-value="Design">Design</button>
    <button data-value="Branding">Branding</button>
    <!-- etc -->
  </div>
</div>
```

## Listing Filters (initListing)

| Behavior | Work (data-listing="work") | Blog (data-listing="blog") |
|----------|---------------------------|---------------------------|
| Filter by category | `[data-work]` / `[data-post]` `data-category` attribute | Same |
| Filter by search | `data-search` text contains input value | Same |
| Count format | `.listing-count` `(06)` — 2-digit zero-padded | Same |
| Empty state | `.empty-state` shown/hidden + `[data-empty-term]` text | Same |
| Initial filter | `page.getAttribute('data-filter')` or select value | Same |
| Select integration | `initSelects` callback updates `state.cat` | Same |

### Listing Count HTML

```html
<p class="listing-count" aria-live="polite">(06)</p>
```

### Empty State HTML

```html
<div class="empty-state" hidden>
  <strong>No articles found <span data-empty-term></span></strong>
  <p>Try another search or category.</p>
</div>
```

## Newsletter (initNewsletter)

| Behavior | Invalid/empty | Valid |
|----------|--------------|-------|
| Shake animation | 400ms `newsletter-input-shake` keyframes, then remove class + focus input | No shake |
| Error message | None — shake only, no red message/toast | `msg.textContent = 'Thanks — taking you to your confirmation…'` + `msg.className = 'form-msg is-ok'` |
| Button state | Subscribe button remains enabled | Disabled + text `Subscribing…` |
| Redirect | None immediately | `window.setTimeout(() => window.location.href = 'subscribe-confirmation.html?email=' + encodeURIComponent(value), 500)` after 500ms |
| Cancel shake | Any `input` event clears timeout, removes shake class | N/A |
| Reduced motion | Shake animation disabled (no `newsletter-input-shake` class added) | N/A |

### Shake Keyframes

```css
@keyframes newsletterShake {
  0%, 100% { transform: translateX(0); }
  20% { transform: translateX(-8px); }
  40% { transform: translateX(8px); }
  60% { transform: translateX(-5px); }
  80% { transform: translateX(5px); }
}
```

`.newsletter-input-shake { animation: newsletterShake .4s; }`

## Contact Form (initContactForm)

| Validation | Message | Class |
|------------|---------|-------|
| Name empty | `Please tell us your name.` | `.field.has-error` + `.field-error` text |
| Email empty | `Please add your email address.` | Same |
| Email invalid | `That email address does not look right.` | Same |
| Phone invalid (if provided) | `Please check the phone number.` | Same |
| Project type empty | `Please pick a project type.` | Same |
| Message empty | `Tell us a little about your project.` | Same |
| Message < 10 chars | `Please add a little more detail (10+ characters).` | Same |
| Submit invalid | `Please fix the highlighted fields and try again.` | `.form-msg.is-error` |

### Success State

- `.form-success` replaces form
- `.tick` svg + h3 `Thank you, <firstname>.`
- p with email address
- `.btn.btn-outline-dark` "Send another message" — restores original form on click, resets fields, focuses name input

### Loading State

- 1100ms timeout with `Sending…` on button
- Then success state replaces form

## Motion Layer (initMotion)

| Behavior | Detail |
|----------|--------|
| Gated on | `!reduceMotion.matches && html.js-anim` |
| Heading word reveal | `.wr` class added to `.process-title, .faq-lead h2, .home-blog h2, .services-head h2, .more-posts h2, .next-head h2`; `splitHeading()` splits into `.word`/`.wi`; `observeEnter` adds `.is-in` |
| Services reveal | `.svc-reveal` added to `.svc-copy > *, .svc-chip` with `transitionDelay: (0.06 + (i % 6) * 0.07)s` |
| Band scroll reveals | `.is-in` added when band enters viewport; `.is-info` when `r.top <= h * 0.32 && r.bottom > 0` |
| Marquee transform | `b.marquee.style.transform = 'translate3d(-500 * p, 0, 0)'` where `p = clamp((h - r.top) / (h * 1.8), 0, 1)` |
| Footer rise | `.f-rev` class added; IO `{threshold: 0.05, rootMargin: '0px'}` adds `.is-visible` |
| Hero parallax | `.hero-bg` `translate3d(0, Math.min(y * 0.3, 600)px, 0)` on scroll |
| CTA marquee/media | Transform based on scroll position |
| Rolling text | `.roll` / `.roll-line` / `.roll-char` / `.roll-char__in` per-letter or whole-label |
| Band hover | `.is-expanded` on mouseenter/focus, media/img opacity 1, info opacity 1, overlay opacity 1 |
| Reduced motion | All motion disabled; simplified layouts; immediate states |

### Rolling Text Structure

```html
<!-- Whole-label (links/buttons) -->
<span class="roll">
  <span class="roll__i" aria-hidden="true">Text</span>
  <span class="roll__i">Text</span>
</span>

<!-- Per-letter (menu overlay) -->
<span class="roll-line">
  <span class="roll-char" style--ci="0"><span class="roll-char__in">T</span></span>
  <span class="roll-char" style--ci="1"><span class="roll-char__in">e</span></span>
  <!-- ... -->
</span>
```

## Scroll-linked Effects

| Effect | Target | Logic |
|--------|--------|-------|
| Hero parallax | `.hero-bg` | `translate3d(0, min(y*0.3, 600)px, 0)` |
| Band marquee | `.band-marquee` | `translate3d(-500 * p, 0, 0)` where `p = clamp((h - r.top) / (h * 1.8), 0, 1)` |
| CTA lines | `.cta-marquee .marquee__item:first-child .mq-line` | `translate3d(-k, 0, 0)` where `k = clamp((r.top + 100) * 0.5556, 0, 500)` |
| CTA media | `.cta-media` | `translate(-50%, -50%) translate3d(0, -17 + 169*p, 0)` where `p = clamp((h - r.top) / (h + r.height), 0, 1)` |
| Footer pieces | `.site-footer .footer-stay, .footer-sub, .newsletter, .footer-links, .footer-socials, .footer-phone, .footer-email, .footer-logo-wrap` | `.f-rev` added, then `.is-visible` on IO enter |

## Boot Sequence (boot())

| Step | Detail |
|------|--------|
| Remove no-js | `document.documentElement.classList.remove('no-js')` |
| Add js-anim | If `!reduceMotion.matches` → `classList.add('js-anim')` |
| Init menu | `initMenu()` |
| Split words | `splitWords()` (all `[data-words]`) |
| Init hero | `initHero()` |
| Init particles | `initParticles()` (all `[data-particle]`) |
| Init cursor | `initCursor()` (fine-pointer only) |
| Init accordions | `initAccordion('.process', ...)` and `initAccordion('.faq', ...)` |
| Init services | `initServices()` |
| Init testimonials | `initTestimonials()` |
| Init counters | `initCounters()` |
| Init reveals | `initReveal()` |
| Init selects | `initSelects()` |
| Init listing | `initListing()` |
| Init newsletter | `initNewsletter()` |
| Init contact form | `initContactForm()` |
| Update words | `updateWords()` |
| On scroll | `onScroll()` + `window.addEventListener('scroll', onScroll, {passive: true})` |
| On resize | `window.addEventListener('resize', onScroll)` |
| Reduced motion change | `reduceMotion.addEventListener('change', onScroll)` |

## Reduced Motion (prefers-reduced-motion: reduce) Behaviors

| Component | Reduced Motion Behavior |
|-----------|------------------------|
| Particle system | `motionEnabled = false`; canvas hidden; no repel animation |
| Custom cursor | Shake disabled; cursor still fine-pointer-only |
| Hero carousel | `snapState(index)` immediately; no transitions |
| Accordions | Disabled (no toggle animation) |
| Ticker | Marquee frozen |
| Testimonials | Deck geometry disabled; cards static |
| Counters | Immediate `fmt(target) + suffix` — no count-up animation |
| Reveal | All `.reveal` get `.is-visible` immediately |
| Services drag | Disabled; cards in static layout |
| Band hover | Disabled; no `.is-expanded` |
| Rolling text | Transitions disabled (`.01ms`) |
| Hero progress | `transition-duration: .01ms` |
| All animations/transitions | `animation-duration: .01ms !important; animation-iteration-count: 1 !important; transition-duration: .01ms !important;` |
