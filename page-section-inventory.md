# Page Section Inventory

## Home (index.html) — Section-by-Section

### 1. Navigation (`.site-nav`)
- Fixed position, top 30px, z-index 60
- Flex container, center-justified, gap 20px, padding var(--pad)
- Links: color #fff, 12px/13px, uppercase, hover letter-spacing .22em, fade to rgba(255,255,255,.72)
- `.nav-light` body: color #000, hover color var(--muted)
- Active link: letter-spacing .22em

### 2. Menu Button (`.menu-btn`)
- Fixed, left 50% bottom 19px, transform translateX(-50%), z-index 300
- Width 56px height 35px, flex column, align-center, gap 4px
- Background #605f5f, hover #1a1a1a
- Three spans (28x3px #fff), rotate/opacity animations when body.menu-open

### 3. Menu Overlay (`.menu-overlay`)
- Fixed inset 0, z-index 250, bg rgba(0,0,.78), backdrop-filter blur(10px)
- Opacity 0/visibility hidden initially, transition .35s
- `.is-open`: opacity 1 visibility visible
- Nav: flex column, gap 8x, margin-top 61vh, transform translateY(-50%)
- Links: 32px/500 lh 1.2, hover letter-spacing .2em color #cfcfcf

### 4. Hero Section (`.hero`)
- Position relative, height 100vh/100svh min-Height 620px, #000 color #fff, overflow hidden isolation: isolate
- `.hero-bg` / `.hero-bg img`: absolute inset 0 100% 100% object-fit cover
- `.hero-bg img`: animation heroZoom 1.8s ease both
- `.hero-shade`: absolute inset 0, linear-gradient 180deg rgba(0,0,.32) 0%, rgba(0,0,0) 34%, rgba(0,0,.18) 70%, rgba(0,0,.5) 100%

### 5. Hero Heading (`.hero-heading`)
- Absolute left pad right top 80px z-index 3
- font-family serif weight 600 line-height 1 letter-spacing -0.04em
- font-size: calc((100vw - (2*var(--pad))) * 0.17096)
- white-space nowrap, animation fadeUp 1s .15s ease-out both

### 6. Hero Taglines (`.hero-tagline.hero-tagline-d, .hero-tagline.hero-tagline-m`)
- SVGs with foreignObject h3 hero-tagline-text
- Tagline-d: viewBox 0 0 274.2 52, position absolute left pad bottom 150px z-index 3, font serif size 40 weight 500 lh 1.3 ls -0.03em
- Tagline-m: viewBox 0 0 440 70, position absolute left pad bottom 150px z-index 3, font serif size 40 weight 500 lh 1.3 ls -0.03em
- Both: animation fadeUp .9s .35s ease-out both

### 7. Hero Lines (`.hero-lines`)
- Absolute left pad right top 80px z-index 3
- Flex column gap 3px, font 14px weight 600 lh 17 ls -0.03em, uppercase, rgba(255,255,255,.8)
- P: "Designed to endure.", "Written to resonate.", "Considered in every detail."
- Animation fadeUp .9s .5s ease-out both

### 8. Hero Panel (`.hero-panel`)
- Absolute right pad bottom 40px z-index 4, width 326px max-width calc(100%-(2*var(--pad))), bg rgba(0,0,.6), backdrop-filter blur(8px)
- Padding 14px 16px 16px, animation fadeUp .9s .55s ease-out both
- Row: `.hero-panel-row` flex align-center gap 4px
- Counter: `.hero-counter` 12px weight 500 ls -0.02em
- Arrows: `.hero-arrow` 26x26 margin-left -6px opacity .9 transition .25s
- `.hero-arrows`: wraps arrows + counter

### 9. Hero Slides (`.hero-slides`)
- Relative min-height 66px margin-top 4px
- `.hero-slide` absolute inset 0 auto auto 0 width 100% opacity 0 transform translateY(8px) transition .45s, pointer-events none
- `.is-active`: opacity 1 transform none pointer-events auto position relative
- Inner: `.hero-slide-inner` contains h2 + p

### 10. Intro Section (`.intro`)
- Background #000 color #fff padding 128px 0
- Grid: `.intro-grid` grid-template-columns 571fr 789fr align-items start
- Aside: `.intro-aside` flex-col align-flex-start, `.reveal` reveals on scroll
- Media: `.intro-media` width 280px height 280px bg #000 overflow-hidden, video + span "Aldena"
- Span: absolute inset 0 display grid place-items-center font serif 32px 500 ls -0.03em text-shadow 0 1px 18px rgba(0,0,.55)
- BTN: `.intro-aside .btn` margin-top 40px min-width 152px
- Main: `.intro-main` padding-left 0
- Display-52: `.display-52` 52px 600 lh 1.1 ls -0.04em mb 57px max-width 790px
- Split words: `.split-words .w { color: rgba(255,255,255,.4) transition .3s }`, `.split-words .w.on { color: #fff }`

### 11. Founder (`.founder`)
- Flex align-center gap 12px margin-top 64px
- img 40x40 border-radius 50% object-fit cover
- Name: 15px 500 lh 20 ls -0.04em
- Role: 15px 500 lh 20 ls -0.04em color rgba(255,255,255,.8)

### 12. Project Bands (`.band` - 6 items)
- Position relative display block height 100vh/100svh min-height 620px overflow hidden bg #000 color #fff isolation: isolate
- `.band-bg`: absolute inset 0 width 100% height 100% object-fit cover transition transform 1.4s, will-change transform
- `.band-shade`: absolute inset 0 bg rgba(0,0,.5) transition background .6s
- Hover: `.band:hover .band-shade` bg rgba(0,0,.42)
- Marquee: `.band-marquee` absolute left 0 right 0 top 36.6% overflow hidden white-space nowrap pointer-events none opacity .34
- Track: `.marquee__track` inline-flex will-change transform animation marquee var(--marquee-dur, 30s) linear infinite
- Items: `.marquee__item` inline-block padding-right .38em font serif weight 600 lh 1.2 ls -0.06em font-size min(13.9vw, 224px)
- Marquee animation: from translateX(0) to translateX(-33.3333%)
- Wrap: `.band-wrap` absolute inset 0 left 50% transform translateX(-50%) height 100%
- Media: `.band-media` absolute left 50% top 17.1% transform translateX(-50%) width 37% aspect-ratio 1/1 overflow hidden bg #111
- img: width 100% height 100% object-fit cover
- Info: `.band-info` absolute left 31.47% top 74.2% width 40%
- Head: `.band-head` flex align-baseline justify-space-between gap 16px
- h3: 26px 600 lh 1.3 ls -0.04em
- year: `.band-year` 14px weight 600 ls -0.03em uppercase color rgba(255,255,255,.8)
- p: 15px weight 500 lh 1.3 color rgba(255,255,255,.8) max-width 350px

### 13. Services Section (`.services`)
- Position relative bg var(--paper) height clamp(700px, 62.5vw, 900px) overflow hidden
- `.services .wrap`: height 100%
- Head: `.services-head` display none (kept for CSS only; relies on in-card eyebrow)
- Stage: `.svc-stage` absolute inset 0
- Track: `.svc-track` absolute inset 0
- Cards: `.svc-card` absolute top 22% left 8.53% width 82.94% height 56%
  - transition transform .75s, opacity .55s, box-shadow .5s
  - transform-origin 50% 50% will-change transform
  - is-active: transform none opacity 1 z-index 3
  - is-prev: transform translateX(-101%) scale(.9) opacity .55 z-index 2 cursor pointer
  - is-next: transform translateX(101%) scale(.9) opacity .55 z-index 2 cursor pointer
  - is-far: transform translateX(101%) scale(.8) opacity 0 z-index 1 pointer-events none
- Copy: `.svc-copy` position relative padding 26px 32px 26px min-width 0
- h3: margin-top 9px 40px 600 lh 1.2 ls -0.04em
- desc: `.svc-desc` 15px 500 lh 1.3 color var(--muted) max-width 522px
- price: `.svc-price` absolute left 32px bottom 30px
  - span: 12px 600 ls -0.03em uppercase color var(--soft)
  - strong: block margin-top 4px var(--num) 40px 600 lh 1 ls -0.04em
- Media: `.svc-media` position relative margin 20px 20px 20px 0 bg #000 overflow hidden
- img: absolute inset 0 width 100% height 100% object-fit cover
- Chip: `.svc-chip` absolute top 12px right 12px z-index 2 12px 12px 12px 1 600 lh 1.1 ls -0.03em uppercase text-transform color #000 bg #fff

### 14. Process Section (`.process`)
- Background #000 color #fff padding 128px 0 127px
- Title: `.process-title` 72px 600 lh 1 ls -0.05em max-width 680px margin-left 16.18%
- List: `.process-list` margin-top 63px
- Items: `.process-item` border-top 1px solid var(--line), &:last-child border-bottom 1px solid var(--line)
- Trigger: `.process-trigger` grid-template-columns 220px 1fr auto align-items start width 100% text-left padding 17px 0 16px color #fff
- Number: `.process-num` 14px 600 lh 17 ls -0.03em uppercase color rgba(255,255,255,.8) padding-top 10px
- Name: `.process-name` 30px 600 lh 39 ls -0.04em transition opacity .3s
- Time: `.process-time` 14px 600 lh 17 ls -0.03em uppercase no-wrap
- On not open: opacity .55
- On hover when not open: opacity 1
- Body: `.process-body` grid-template-rows 0fr transition .5s, >div overflow hidden
- Open: padding-bottom 12px, grid-template-rows 1fr
- Body p: margin-left 220px max-width 500px 15px 500 lh 1.3 color rgba(255,255,255,.8)

### 15. Ticker (`.ticker`)
- Background #0d0d0d height 76px overflow hidden
- Mask: linear-gradient 90deg transparent 0, #000 9%, #000 91%, transparent 100% (webkit/mask-image)
- Mask same (standard)
- Track: `.ticker-track` display flex align-items center width max-content animation tickerMove 32s linear infinite will-change transform
- Group: `.ticker-group` display flex align-items gap 60px padding-right 60px
- img: height 36px width auto filter brightness(0) invert(1) opacity .8
- Animation: tickerMove 32s linear infinite

### 16. Testimonials (`.testimonials`)
- Background #000 color #fff height calc(100vh + 750px) calc(100svh + 750px)
- Sticky: `.testimonials-sticky` position sticky top 0 height 100vh 100svh overflow hidden
- Title: `.testimonials-title` absolute left pad bottom 42px z-index 20 14px 600 lh 1.2 ls -0.03em uppercase
- Deck: `.testi-deck` absolute inset 0 display grid place-items-start center padding-top 148px perspective 1400px
- Cards: `.testi-card` relative margin 0 width 65% max-width 898px aspect-ratio 898/550 bg #fff color #000 flex-col padding 78px 20px 19px 28px box-shadow 0 2px 0 rgba(0,0,.04) will-change transform opacity
- nth-child(2): bg #eeeeee
- is-active: bg #fff
- Quote: `.quote-mark` absolute left 26px top 26px serif 86 lh .7 ls -0.12em color #e3e3e3 user-select none pointer-events none
- Blockquote: 30px 600 lh 1.3 ls -0.04em max-width 648px
- Foot: `.testi-foot` margin-auto display flex align-items-end justify-space-between gap 20px
- Name: `.testi-name` serif 22px 500 lh 1.1 ls -0.03em
- Role: `.testi-role` 15px 500 lh 1.3 ls -0.04em color var(--muted)
- Photo: `.testi-photo` width 120px height 120 object-fit none flex-none order 2
- Labels: `.testi-labels` absolute right pad bottom 36px z-index 20 flex-col gap 3px
- li: display none 14px 600 lh 17 ls -0.03em uppercase color #fff
- is-active: display block

### 17. FAQ (`.faq`)
- Background #fff padding 128px 0 128px
- Grid: `.faq-grid` grid-template-columns minmax(0, 898fr) minmax(0, 326fr) column-gap 136px align-items start
- Lead: `.faq-lead .section-sub` margin-top 24px
- Accordion: `.accordion` margin-top 68px
- Items: `.acc-item` border-top 1px solid var(--line-dark), &:last-child border-bottom 1px solid var(--line-dark)
- Trigger: `.acc-trigger` flex align-start justify-space-between gap 24px width 100% padding 23px 0 text-left
- Span first: 20px 600 lh 1.3 ls -0.04em
- Icon: `.acc-icon` relative flex-none width 18px height 26px margin-right 8px
- Icon before/after: content '' absolute left 50% top 50% width 14px height 1.5px bg #000 transition .4s
- Before: transform translate(-50%,-50%)
- After: transform translate(-50%,-50%) rotate(90deg)
- Open: .acc-item.is-open .acc-icon::after transforms rotate(0deg)
- Body: `.acc-body` grid-template-rows 0fr transition .45s, >div overflow hidden
- Open: grid-template-rows 1fr
- Body p: 15px 500 lh 1.3 color var(--muted) max-width 600px padding 0 0 6px
- Aside: `.faq-aside` padding-top 269px
- img: width 100% aspect-ratio 1/1 object-fit cover
- p: 16px lh 1.3 color var(--muted) margin-top 16px
- BTN: `.faq-aside .btn` margin-top 18px

### 18. Blog Cards (`.post-grid`, `.post-card`)
- Post grid: `.post-grid` display grid grid-template-columns repeat(3, minmax(0, 1fr)) gap 16px
- Card: `.post-card` display block color #000
- Thumb: `.post-thumb` relative aspect-ratio 1/1 overflow hidden bg #111
- img: width 100% height 100% object-fit cover transition transform 1s
- After pseudo: content '' absolute inset 0 bg rgba(0,0,.5) opacity 0 transition .45s
- On hover/focus: transform scale(1.16), opacity 1
- Meta: `.post-meta` absolute top 20px left 20px z-index 2 12px 600 lh 1.2 ls -0.03em uppercase color #fff
- Excerpt: `.post-excerpt` absolute left 20px right 20px bottom 20px z-index 2 15px 500 lh 1.3 ls -0.04em color #fff opacity 0 transform translateY(10px) transition .45s
- Title: `.post-title` padding 8px 8px 20px 20px 600 lh 26 ls -0.04em
- Hover: .post-card:hover .post-thumb img transform scale(1.16), .post-card:focus-visible .post-thumb img same, .post-card:hover .post-thumb::after opacity 1, .post-card:focus-visible .post-thumb::after same, .post-card:hover .post-excerpt opacity 1 transform none, .post-card:focus-visible .post-excerpt same

### 19. Home Blog (`.home-blog`)
- Background #fff padding 128px 0 129px
- Sub: `.home-blog .section-sub` margin-top 24px
- Grid: `.home-blog .post-grid` margin-top 79px
- Center BTN: `.center-btn` margin-top 88px text-center

### 20. CTA Section (`.cta`)
- Background #000 color #fff height 100vh/100svh min-height 700px overflow hidden flex-col align-center justify-center
- Labels: `.cta-label` 14px 600 lh 1.2 ls -0.03em uppercase color rgba(255,255,255,.6)
  - tl: absolute top 40px left var(--pad)
  - tr: top 40px right var(--pad)
  - bl: bottom 40px left var(--pad)
  - br: bottom 40px right var(--pad)
- Media: `.cta-media` absolute left 50% top 50% transform translate(-50%,-50%) z-index 1 width 400px max-width 80vw aspect-ratio 1/1 object-fit cover bg #111
- Marquee: `.cta-marquee` absolute left 0 right 0 top 50% transform translateY(-50%) z-index 2 overflow hidden white-space nowrap pointer-events none
- Items: `.marquee__item` font-size min(11vw, 170px) ls -0.045em padding-right .32em
- MQ line: `.mq-line` display inline
- BTN: `.cta .btn` absolute left 50% top calc(50% + 222px) transform translateX(-50%) z-index 3

### 21. Footer (`.site-footer`)
- Position relative bg var(--paper) color #000 overflow hidden
- `.site-footer .wrap`: height 753px
- Footer stay: `.footer-stay` absolute left top 80px z-index 2 40px 600 lh 1.2 ls -0.04em
- Footer sub: `.footer-sub` absolute left top 136px z-index 2 16px lh 1.3 color var(--muted)
- Newsletter: `.newsletter` absolute left top 196px z-index 3 width 500px max-width 100% flex-col
- Input: width 100% height 47px padding 0 16px border 0 transparent bg #e6e6e6 15px 500 color #000 transition .25s
- Placeholder: color #8a8a8a
- Focus: outline none bg #fff
- BTN: width 100% height 42px bg #000 color #fff 14px 600 ls -0.03em uppercase transition .3s hover bg #2a2a2a
- Form msg: `.form-msg` 13px lh 1.35 ls -0.02em color var(--muted) min-height 0, :empty display none, .is-error color #c0392b, .is-ok color #1e7d43
- Footer copy: `.footer-copy` absolute left top 340px z-index 2 12px 600 ls -0.03em uppercase color var(--muted) a:hover underline
- Links row: `.footer-links-row` absolute left 859px top 79px z-index 3 display flex gap 48px
- Links: .footer-links static flex-col, .footer-socials static flex-col
- a: inline-block mb 8px 20px 500 lh 24 ls 0 transition .35s color .3s transform-origin left center white-space nowrap
- Hover/focus: letter-spacing .2em color var(--muted)
- Phone: `.footer-phone` absolute left 860px top 308px z-index 3 Geist 24px 600 lh 24 ls -0.04em color var(--muted) transition .3s hover color var(--muted)
- Email: `.footer-email` absolute left 860px top 343px z-index 3 40px 600 ls -0.04em color #000 transition .3s hover color var(--muted)
- Giant: `.footer-giant` absolute left top 520px z-index 1 white-space nowrap pointer-events none user-select font serif 600 lh 1 ls -0.04em color #dadada font-size calc(var(--wrap) * 0.17096)

## About Page (about.html) Sections

### 1. Page Header (`.page-header.page-header--hero`)
- Background #000 center/cover no-repeat, color #fff overflow hidden
- ::after: absolute inset 0 bg rgba(0,0,.38) pointer-events none
- Wrap: relative z-index 2
- h1: 110px 600 lh 1.12 ls -0.03em animation fadeUp .9s .1s ease-out both
- Trust: `.header-trust` absolute right pad bottom 68px z-index 3 flex align-center gap 8px 12px 600 ls -0.03em uppercase

### 2. Trust Avatars (`.avatars`)
- Display flex align-center, img 36x36 border-radius 50% object-fit cover, margin-left -11px, border 0

### 3. About Intro (`.about-intro.section-dark`)
- Padding/margin structure with grid about-grid
- Eyebrow: 12px 600 lh 1.2 ls -0.03em uppercase color var(--soft) id "studio-title"
- Content: `.about-content` with lead and cols
- Lead: 16px 500 lh 57.2 ls 2.08 x611 y1025 color #fff
- Cols: `.about-cols` with two p elements
- Editorial: figure about-editorial img 1360x729
- Values: `.about-values` with grid value-card 4 items
  - h3: 32px 500 color #605f5f
  - p: 15px 500 color #605f5f

### 4. Team Section (`.team-section`)
- h2: 72px 600 ls -0.05em y491
- Sub: section-sub under h2
- Rows: `.team-rows` with 4 `.team-row` articles
- Each row: bio 15px 500 w326 15px 500 #605f5f, photo 440x330, name 32px Baskerville, role 14px 600 uppercase #999
- Socials: 5 links with Instagram/LinkedIn/X svgs

### 5. Stats Section (`.stats-section`)
- Logo marquee with 6 logo boxes repeating
- Stats grid: 4 `.stat` items
  - stat-num:[data-count] Geist 80px 600 lh80, labels 14px 600 color #999, desc 15px 500 #999 w328
  - Current local: 3100+ / 3100+ / 3100 / 3100% → must be 1893+ / 1886+ / 1880 / 1880%

### 6. CTA (about CTA)
- Same structure as home CTA but positioned for about page

### 7. Footer (same as home)

## Work Page (work.html) Sections

### 1. Page Header (`.page-header.page-header--listing`)
- h1 "Selected Works", lead paragraph, listing-bar with search + select + count (06)

### 2. Listing Bands (`.listing-bands`)
- 6 `.band` anchors with data-work/data-category/data-title attributes
- Each: band-bg, band-shade, band-marquee, wrap, band-media, band-info/head/year/p

### 3. Duplicate .offer Sections — MUST BE DELETED
- Lines 135–255: two `<section class="offer section-light">` blocks with duplicate svc-stage/svc-track/svc-card groups
- Must be removed entirely; services rely on in-card eyebrow `WHAT WE OFFER` + `.services-head{display:none}`

### 4. Empty State (`.empty-state` hidden)
- "No projects found" + `[data-empty-term]`

### 5. Footer (same as home)

## Contact Page (contact.html) Sections

### 1. Page Header (`.page-header.page-header--hero`)
- h1 "Get in Touch", lead paragraph

### 2. Contact Section (`.contact-section`)
- Grid: `.contact-grid` with info + form
- Info: `.contact-info` reveal with links (mail, phone, LinkedIn) + svgs
- Form: `.contact-form` with fields name/email/phone/projectType/message
  - Field layout: `.field` single, `.field.field-row` split email+phone
  - Each: label, input, `.field-error` p
  - Validation messages exact text as specified
  - Select projectType with 4 options
  - BTN `.btn-submit` type submit

### 3. Contact Gallery (`.contact-gallery`)
- Two `.gallery-card` figures with images 672x504 + captions "The Team." / "The Office."
- Baskerville 22px 500 white captions y1688

### 4. Footer (same as home)

## Blog Page (blog.html) Sections

### 1. Page Header (`.page-header.page-header--listing.dark`)
- h1 "Studio Journal", lead, listing-bar with search + select + count (06) dark mode

### 2. Listing (`.listing.post-grid--listing[data-listing="blog"]`)
- 6 `.post-card` items with data-post/data-category/data-search
- Grid: `.post-grid` same as home
- Cards: thumb 443x443, meta 12/600 y748, excerpt 15/500 y1172, title 20/600 lh26 y1187
- Empty state: hidden, "No articles found" + `[data-empty-term]`

### 3. Footer (same as home)

## Detail Page (work-aster-bloom.html) Sections

### 1. Detail Head (`.detail-head`)
- Wrap with h1 "Aster Bloom" + `.reveal` containing `.detail-summary` p + `.detail-intro` p

### 2. Detail Cover (`.detail-cover`)
- Wrap with `.detail-cover-img` img 1360x765 + `.detail-side`
- Meta: `.detail-meta` with `.meta-row` dl: dt.k + dd.v (Type, year, client)
- BTN: `.btn.btn-dark` "View Live Site" external link

### 3. Detail Content (`.detail-content`)
- Imgs: `.detail-imgs.cols-2` repeating with 2 figures each 672x672
- Text: `.detail-text` with `.label` + h2 + p blocks (The Challenge / The Outcome)
- Labels: Baskerville 32/500

### 4. Next Project (`.next-project`)
- h2 "Next Project." 60px/600 + sub
- Band anchor `.band.band-next` with Nova Grid data

### 5. Footer (same as home)

## Article Page (blog-brand-voice.html) Sections

### 1. Article Head (`.article-head`)
- Wrap with h1 + `.detail-summary` p (h5 subheading: 26px/600/33.8px/-1.04px #605f5f)

### 2. Article Body (`.article-body > .wrap.article-grid`)
- Meta: `.article-meta` with `.author` img 40x40 + `.author-name` "Marcus Bennett" 15px/500/19.5px/-0.6px + `.author-role` "Brand Strategist"
- DL: `.meta-row` dt.k + dd.v (Category, date, length)
- Main: `.article-main` with:
  - Cover: `.article-cover` img 906x604
  - Sections: `.article-section` with h2 + p (26px/600/33.8px/-1.04px black for subheading)
  - Imgs: `.article-imgs` figure 445x445 each
- Body paragraphs with H2/H3/H6 meta text

### 3. More Posts (`.more-posts`)
- h2 "More to explore." 60px/600 + sub p
- Post grid 4 cards with data-post/data-category/data-search

### 4. CTA (same as other pages)

### 5. Footer (same as home)
