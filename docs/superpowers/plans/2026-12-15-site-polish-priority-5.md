# Site Polish Priority 5: Content And Code Cleanup

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this
> plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Fix the content and markup issues on the homepage and header: one H1, the "Our Story"
label, an accessible Community Code strip, a stats block on the shared tokens, separate sources for
New Drops and Best Sellers, and consistent product name casing.

**Architecture:** Three small pure modules carry the logic and are unit tested
(`src/lib/productName.ts`, `src/lib/productRows.ts`, `src/data/community-alts.ts`). The components
(Hero, Header, ProductGrid, SocialProof) are changed to use them and get component tests.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind 4, Jest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-15-site-polish-design.md` (Priority 5).

## Global Constraints

- Keep the visual identity. No em dashes in copy.
- Do not change prices, routes or checkout logic. The only product data value that changes is the
  casing of one name (item 8 says so).
- The database schema is not touched. `isBestSeller` is added to the TypeScript product shape only.
- Images are not edited. Images with text baked in are listed for the owner.
- One commit on `site-polish`. No push.

## Already done in Priority 3

- Item 5: footer social links come from `src/data/site-links.ts`; empty URLs are not rendered.
- Item 10: the footer shows a Cash on Delivery icon only.

## Review Focus

1. A product name that is already mixed case must not be changed by the casing fix.
2. The Best Sellers row must not flash a loading skeleton and then vanish when nothing is flagged.
3. A community image the owner uploads later (not in the built-in list) still gets alt text.
4. The second copy of the Community Code strip must not be reachable by keyboard or screen reader.
5. The header nav must still fit beside the centred logo at 1024px with the new label.

---

### Task 1: Product name casing (item 8)

**Files:** Create `src/lib/productName.ts`, test `src/lib/productName.test.ts`. Modify
`src/data/products.ts` (one name), `src/hooks/useProducts.ts`.

**Interfaces (produces):** `normalizeProductName(name: string): string`. A name that is entirely
upper case becomes title case ("C • BLACK ACID WASH 01" → "C • Black Acid Wash 01"). Single
letters, numbers and symbols are kept. Mixed-case names are returned unchanged apart from trimming
and collapsing spaces.

- [x] Failing test written and seen to fail.
- [x] Implement. Apply to every product that comes from the API in `normalizeProducts`, so the
      live catalogue is covered as well as the saved list.
- [x] Tests pass.

### Task 2: New Drops and Best Sellers sources (item 7)

**Files:** Create `src/lib/productRows.ts`, tests `src/lib/productRows.test.ts` and
`src/components/ProductGrid.test.tsx`. Modify `src/data/products.ts` (type only),
`src/components/ProductGrid.tsx`, `src/app/(shop)/page.tsx`, `src/app/(shop)/product/[id]/page.tsx`.

**Interfaces (produces):**

- `Product.isBestSeller?: boolean` (no product sets it).
- `selectRowProducts(products: Product[], source: "new-drops" | "best-sellers" | "all"): Product[]`.
- `ProductGrid({ title, source = "all", hideWhenEmpty = false })`. With `hideWhenEmpty` the row
  renders nothing while loading and when the source is empty.

- [x] Failing tests written and seen to fail.
- [x] Implement. Homepage: New Drops uses `new-drops`; Best Sellers uses `best-sellers` with
      `hideWhenEmpty`.
- [x] Tests pass.

### Task 3: One H1 on the homepage (item 1)

**Files:** Modify `src/components/Hero.tsx`. Test `src/components/Hero.test.tsx`.

- [x] Failing test: the hero has exactly one h1; the outline copy behind it is `aria-hidden`.
- [x] The outline layer becomes a `motion.span` with `aria-hidden="true"`. Same classes.
- [x] Test passes.

### Task 4: Header labels (items 2 and 3)

**Files:** Modify `src/components/Header.tsx`. Test `src/components/Header.test.tsx`.

- [x] Failing test: a link named "Our Story" goes to `/about`; no link is named "Manifesto"; the
      account link's accessible name is "Account".
- [x] Nav label becomes "Our Story". The account link keeps `aria-label="Account"` and shows the
      word "Account" beside the icon from 1280px and in the phone menu (the cart link in the phone menu
      gets the word "Cart" to match).
- [x] Test passes. Browser: nav does not touch the logo at 1024, 1100, 1279 and 1280px.

### Task 5: Community Code strip and stats (items 4 and 6, E6)

**Files:** Create `src/data/community-alts.ts`, test `src/data/community-alts.test.ts`. Modify
`src/components/SocialProof.tsx`. Test `src/components/SocialProof.test.tsx`.

**Interfaces (produces):** `getCommunityAlt(src: string, position: number): string` (a written
description for each built-in image, "Codigo community photo N" for any other),
`uniqueImages(images: string[]): string[]`.

- [x] Failing tests written and seen to fail.
- [x] Strip: images are de-duplicated; each photo is a real button with the description as its
      name; the second copy that makes the loop is wrapped in `aria-hidden="true"` and its buttons are
      `tabIndex={-1}`; the lightbox controls get names.
- [x] Stats: value in the display face at the row title size, label in the 11px label style.
      "Worldwide Shipping" becomes "Nationwide Shipping". The stats no longer look clickable.
- [x] Tests pass.

### Task 6: Verify and commit

- [x] `npm run lint`, `npx tsc --noEmit`, `npx jest --ci`, `npx next build`.
- [x] Browser check of the homepage at 375, 768, 1280 and 1920.
- [x] Commit.

## Added while building

- The photo viewer that opens from the strip is now a named dialog. Its three buttons have names,
  focus moves to Close when it opens and back to the photo when it closes, Escape closes it and
  the arrow keys step through the photos. Without this a keyboard user could open a photo and not
  get out.
- The strip stops while a photo has keyboard focus, and the hover label reads "View Photo" (it
  said "View Post", but it opens the photo).
- With reduced motion switched on the strip stands still, so the row can now be scrolled by hand
  and the repeated copy is not shown.
- Old orders on the account page show product names in the same casing.

## What the browser check found (375, 768, 1280, 1920)

- Homepage: one h1 (was two), no sideways scroll, no text under 11px, no tap target under 44px.
- Header: "Store | Collections | Lookbook | Our Story". The gap between the nav and the logo is
  44px from 1024 to 1279 and 60px at 1280. The word "Account" shows from 1280px; below that the
  icon keeps the name "Account" for screen readers.
- Best Sellers row is not rendered. New Drops shows the four products flagged as new.
- Strip: 12 photos, 12 different files, 12 different descriptions. The copy is hidden from screen
  readers and the keyboard, and is exactly as wide as the first set, so the loop has no jump.
- Stats: side by side from 640px, stacked on phones because "Nationwide" at the heading size does
  not fit beside "1.2K+" on a 375px screen.
- /account signed out still redirects to /login.

## Decisions for the owner

- The casing rule turns a name typed fully in capitals into title case. A name that is meant to be
  all capitals (for example one that is only an abbreviation) would be changed too. The durable
  fix is to rename the product in the admin; the rule then has nothing to do.
- "1.2K+ customers" is shown as before. It has not been checked against real order numbers.
- Best sellers: set `isBestSeller: true` on a product and the row appears. Products that come
  from the database need a column for it before the admin can flag them.

## Images with text baked in (item 9, for the owner; no image was edited)

| Image                           | Used in                                             | Text in the image                                                   |
| ------------------------------- | --------------------------------------------------- | ------------------------------------------------------------------- |
| `/images/community/comm-8.jpg`  | Homepage, Culture Collective card                   | "Black Acid wash pro club inspired", "Available sizes S, M, L & XL" |
| `/images/community/comm-11.jpg` | Homepage, Culture Collective card; Our Story page   | "Black Corduroy Pro Club Inspired", "Available sizes S, M, L & XL"  |
| `/images/community/comm-12.jpg` | Homepage, Culture Collective card; Our Story page   | Product caption text                                                |
| `/landing-page-bg.jpg`          | Homepage, "Core Identity" collection card; Lookbook | Logo with "Street and Culture"                                      |

Text inside a picture cannot be read by screen readers or search engines, gets cropped at some
screen sizes and goes out of date when sizes change. Clean versions of these photos, with the
words moved into real text, would fix that.
