# Site Polish: Design Spec

Date: 2026-12-15. Site: Codigo Street & Culture (Next.js 16, Tailwind 4), live at
https://decodetheculture.vercel.app/. Reviewed at 1920px and 390px. Approved by the owner in chat
on 2026-12-15, including the decisions and extras below.

## Intent

Make the shop usable on phones, make the hero dependable, and give every page one consistent
design system, without losing the brand's look.

## Rules (apply to every priority)

- Keep the visual identity: black/white palette, heavy italic uppercase headings, streetwear feel.
- Do not change product data values, prices, routes or checkout logic unless a task says so.
- Use Tailwind classes and shared tokens/components rather than one-off values.
- No em dashes in any copy.
- After each priority group: run lint and build, check the dev server, fix errors before moving on.
- Keep distinctive touches (for example the centred, staggered Culture Collective layout).
  Standardise spacing, type and buttons around them. If something looks intentional and it is
  unclear, ask the owner.
- Admin pages, the database schema and checkout logic are out of scope.

## Process (owner's instructions)

- Branch `site-polish`, one commit per priority, no push until asked.
- Stop after Priority 1 and after Priority 2. Show before/after screenshots at 375, 768, 1280 and
  1920px and wait for the owner's OK.
- No brand guide or Figma exists. Use our own tokens.

## Approved decisions

1. The About link label is "Our Story" everywhere.
2. Fonts: Archivo (heavy italic) for headings, Inter for body.
3. Best sellers: add the flag, flag no products, hide the Best Sellers row until the owner names
   products.
4. Video: download ffmpeg temporarily outside the project. Make a mobile MP4 of about 2MB, a WebM
   and a sharp poster. Phones play the (portrait 720x1280) clip with the poster as fallback.
   Desktop does not stretch the portrait clip: it shows the sharp poster (or a tasteful
   blurred/cropped treatment if it looks good) until a landscape video is supplied. Fallback and
   retry logic applies to both.
5. Footer payments: show Cash on Delivery only. Remove Visa, Mastercard, Amex, Apple Pay. No
   GCash/Maya placeholders.

## Approved extras

- E1 (Priority 1): the header is white text on a white page at the top of every page except the
  homepage. Make it visible.
- E2 (Priority 1): at 390px the centred logo covers a header icon. Fix the overlap.
- E3: remove the dark mode toggle.
- E4: hide the footer links that 404 (Contact, Shipping & Returns, Size Chart, FAQ). No placeholder
  pages.
- E5 (Priority 1): the hero sound button sits under the chat bubble. Move it clear.
- E6: change "Worldwide Shipping" to "Nationwide Shipping".
- E7: hide the footer newsletter form until it is wired up. Leave a TODO.
- E8 (SEO) and E9 (checkout/admin security): not now. Write each up as a short task list at the
  end of the final report. Security is high priority for the next job.

## Priority 1: Mobile issues that block shopping

1. Product card "+ Cart" and "Buy Now" are opacity 0 on mobile (hover only). Always visible below
   `md`. Font from 8px to at least 11px. Tap target at least 44px tall.
2. "The Culture Collective" card images look dimmed on mobile (hover-only effect). Hover effect on
   `md` and up only.
3. New Drops and Best Sellers show one product per row on mobile. Grid becomes
   `grid-cols-2 md:grid-cols-3 lg:grid-cols-4` with a smaller gap on mobile (the owner approved
   3 per row from 768px after the Priority 1 review, because 4 was cramped). Card text must fit
   at 2 columns.
4. "Join The Collective" shows the Facebook QR first on mobile. Hide the QR below `md`. Keep the
   "Follow Codigo" button.
5. Header icons (search, cart, account) are 18px tap targets. At least 44x44px each via padding.
6. The chat bubble overlaps prices and the newsletter button on mobile. Add bottom padding or
   safe-area spacing on small screens, or shrink and offset the bubble.
7. Remove `maximum-scale=1` so users can pinch-zoom.

## Priority 2: Hero video

Root cause found in exploration: `Hero.tsx` never mounts the video below 768px, mounts it 1.2s
late on desktop, skips it for reduced motion, data saver or a narrow window at load, and has no
retry or fallback. The poster is a 470x412px image. The clip is portrait 720x1280 H.264 + AAC,
4.86MB, in `/public`.

1. `<video>` has autoPlay, muted, loop, playsInline and a poster. Set `video.muted = true` and
   `video.defaultMuted = true` in an effect, then `video.play()` with a `.catch()` that leaves the
   poster showing.
2. Poster shown while loading or if playback fails. Fade the video in only after `playing` fires.
3. Report size and codec. Provide H.264 MP4 plus WebM via multiple `<source>` tags, with a lighter
   file for mobile.
4. `preload="metadata"` (or "auto" for the hero only). Not lazy-mounted in a way that breaks
   autoplay.
5. The video element mounts once. No re-creation on re-render or route change.
6. Pause when off-screen (IntersectionObserver) or when the tab is hidden (visibilitychange).
   Resume with `play()` when back, catching errors.
7. Low Power Mode / data saver: keep the poster, optionally with a small play button. With
   `prefers-reduced-motion`, show the poster only.
8. Hosting: if the file is large and in `/public`, report it and recommend a CDN. Do not move it.
9. On mobile the CODIGO patch must be visible (object-position or a mobile-specific file).
10. Headline and buttons stay readable over video and poster (dark overlay).

Test by hard-reloading several times at mobile and desktop widths, including with cache disabled.
Report the root cause.

## Priority 3: Design system and homepage consistency

1. Typography: load Archivo (display) and Inter (body) with `next/font`. Wire into Tailwind as
   `font-display` and `font-body`.
2. Heading scale: two reusable sizes (section title, row title) with mobile and desktop values. A
   shared `<SectionHeading>` (eyebrow label, title, optional underline bar) used everywhere.
3. Alignment: one alignment rule per section type, the same on both breakpoints (Community Code is
   left on desktop but centred on mobile today). Culture Collective stays centred.
4. Section spacing: one vertical padding value per breakpoint (for example `py-16 md:py-24`) via a
   shared `<Section>` wrapper.
5. Container width: the same max-width container and side padding everywhere ("Join The
   Collective" is narrower today).
6. Small text: 11px is the smallest size (eyebrow labels and badges only). At least 14px for body
   and links.
7. Buttons: one primary (solid) and one secondary (outline) button component, reused everywhere.
8. Header: scrolled state is solid black with white text (or black with backdrop blur), the same on
   mobile and desktop.
9. Footer: one link style for both groups. On mobile the link groups are collapsible. Apply E4, E7
   and the Cash on Delivery decision here.

## Priority 4: Consistency across the whole site

Pages: Store, Collections, Lookbook, About, product detail, cart, account, 404.

1. Use the shared `<Section>`, `<SectionHeading>`, container, button and type tokens on every page.
   Remove one-off font sizes, paddings and max-widths.
2. Same header behaviour, footer, page-title style and spacing below the header on every page.
   (Account, login and register sit outside the shop layout today and have no header or footer.)
3. One shared ProductCard everywhere: same image ratio, badge style, name/price layout, and
   always-visible Cart/Buy Now on mobile.
4. One product grid rule on every listing page (2 columns on mobile, 3 to 4 on desktop).
5. Buttons, links, form inputs and empty states share the same styles.
6. Labels are the same everywhere. List mismatches before changing copy.

## Priority 5: Content and code cleanup

1. Exactly one H1 per page (the hero has two).
2. The account link gets visible/accessible text "Account" with a proper aria-label.
3. "Our Story" is the one label for /about.
4. Community Code: the repeated set is the marquee loop clone. Hide the clone from assistive tech,
   use unique images, give each image a descriptive alt.
5. Footer social links move to one config file with TODO values. Do not render a link with an
   empty URL.
6. Stats block: large numbers, small labels, shared tokens. Apply E6.
7. New Drops and Best Sellers read from their own source (newest vs a bestseller flag). Add the
   flag to the product data shape without changing existing values.
8. Normalise product name casing ("C • BLACK ACID WASH 01").
9. Flag section images with baked-in text in the summary. Do not edit images.
10. Footer payment labels become small monochrome SVG icons (Cash on Delivery only).

## Final check and report

- Check every page at 375, 768, 1280 and 1920px. Report horizontal overflow (other than the
  marquee and community strip), tap targets under 44px, text under 11px, and unexplained
  mobile/desktop differences.
- Confirm the hero plays or falls back cleanly on mobile and desktop. State the root cause.
- Table: page / what was inconsistent / what changed / anything needing the owner's decision.
- List extra recommendations found but not applied, plus the E8 and E9 task lists.
