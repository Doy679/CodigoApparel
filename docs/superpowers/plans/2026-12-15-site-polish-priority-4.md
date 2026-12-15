# Site Polish Priority 4: Consistency Across The Whole Site

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this
> plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Every inner page (Store, Collections, Lookbook, About, product detail, cart, checkout,
account, login, register, 404) uses the same page shell, page title, buttons, form fields, empty
states and type tokens as the homepage.

**Architecture:** Five small shared pieces in `src/components/ui/` (Page, PageHeader, BackLink,
Field, EmptyState) built on the Priority 3 pieces (Section, Container, SectionHeading, Button).
Pages are rewritten to compose them. Account, login and register move into the `(shop)` route
group so they get the header and footer; URLs do not change. The account page's markup moves to a
pure `AccountView` component so it can be tested and previewed without a database.

**Tech Stack:** Next.js 16 App Router, React 19, Tailwind 4, Jest + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-15-site-polish-design.md` (Priority 4).

## Global Constraints

- Keep the visual identity: black and white, heavy italic uppercase headings, streetwear feel.
- Do not change product data values, prices, routes or checkout logic. Checkout gets class-name
  changes only. No change to any handler, state, validation or request.
- Tailwind classes and shared tokens/components, no one-off values.
- No em dashes in copy.
- Admin pages are not touched.
- Smallest text is 11px (`text-2xs`), labels and badges only. Body copy and text links are 14px or
  more. Button and form labels are 12px uppercase (`text-xs`). Form field text is 16px.
- Every link and button is at least 44px in both directions.
- Keep distinctive touches: the outlined second line of the Lookbook title, the alternating
  image/text rows on Collections and Lookbook, the greyscale hover on About images.
- One commit for the priority on `site-polish`. No push.

## Tokens added

| Token              | Value                                                                    | Used for                                                              |
| ------------------ | ------------------------------------------------------------------------ | --------------------------------------------------------------------- |
| `PAGE_SPACING`     | `pt-24 pb-16 md:pt-32 md:pb-24`                                          | Space under the fixed header and above the footer on every inner page |
| Page title         | `SectionHeading as="h1" size="section"`                                  | Every wide page                                                       |
| Page title, narrow | `SectionHeading as="h1" size="row"`                                      | Login, register, 404                                                  |
| `FIELD_LABEL`      | `text-xs font-black uppercase tracking-widest`                           | Every form label                                                      |
| `FIELD_INPUT`      | `min-h-12 w-full border border-neutral-300 bg-white px-4 py-3 text-base` | Every text input, select and textarea                                 |
| Narrow column      | `max-w-md`                                                               | Login and register forms only                                         |

## Label mismatches (listed before any copy changes)

| #   | Where                         | Today                                                                                                                                     | Problem                                                               | Action                                    |
| --- | ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------- | ----------------------------------------- |
| 1   | Header nav, phone menu        | "Manifesto" for `/about`                                                                                                                  | Hero and Culture section say "Our Story"                              | Priority 5 item 3 (approved): "Our Story" |
| 2   | Store back link               | "Back to selection" → `/`                                                                                                                 | Three different labels for "go to the homepage"                       | Changed to "Back to home"                 |
| 3   | Collections back link         | "Back to origin" → `/`                                                                                                                    | Same                                                                  | Changed to "Back to home"                 |
| 4   | About back link               | "Back to Home" → `/`                                                                                                                      | Same (casing only)                                                    | Changed to "Back to home"                 |
| 5   | Login back link               | "Back to Store" → `/`                                                                                                                     | Label says store, link goes to the homepage                           | Changed to "Back to home"                 |
| 6   | Product back button           | "Back to selection" (browser back)                                                                                                        | Does not say where it goes                                            | Changed to "Back"                         |
| 7   | Cart back link                | "Continue Shopping" → `/store`                                                                                                            | Label matches the destination                                         | Kept                                      |
| 8   | Register back link            | "Back to Login" → `/login`                                                                                                                | Label matches the destination                                         | Kept as "Back to login"                   |
| 9   | Account page title            | "The Code"                                                                                                                                | Header and footer will call this page "Account"                       | Owner decision. Not changed               |
| 10  | Login page title              | "Decode In"                                                                                                                               | The button says "Login", the register link says "Join the Collective" | Owner decision. Not changed               |
| 11  | Store buttons across the site | "Shop the Drop", "Explore the Vault", "View All Products", "Shop Collection", "Explore the Collection", "All Products" all go to `/store` | Six names for one destination. Reads as brand voice                   | Owner decision. Not changed               |
| 12  | Footer                        | "New Arrivals" and "Best Sellers" both go to `/store`                                                                                     | The store has no such filters                                         | Owner decision. Not changed               |
| 13  | Collections cards             | "Explore Drop" → `/store`; the image goes to `/store?collection=id`, which the store ignores                                              | Both land on the full store                                           | Owner decision. Not changed               |
| 14  | Lookbook rows                 | "Explore Collection" → `/collections`                                                                                                     | Label matches the destination                                         | Kept                                      |
| 15  | Cart summary                  | "Total Selection", "Checkout Selected"                                                                                                    | Checkout says "Total"                                                 | Owner decision. Not changed               |

Lookbook and the account page had no back link; both now have "Back to home" so the title sits
at the same height on every page.

Only rows 2 to 6 and 8 are applied here (back links, where the label was wrong or differed for the
same destination). Everything that reads as brand voice is left for the owner.

## Review Focus

1. An empty cart, an empty order history and a store filter with no products all show the same
   empty state, with a way forward where one exists.
2. A form field with an error is announced to screen readers and the label is tied to its input.
3. A URL that matches nothing shows the 404 page with the site header and footer.
4. `/account` when signed out still redirects to `/login` after the move into `(shop)`.
5. Long product names and long order lines wrap instead of overflowing at 375px.

---

### Task 1: Page shell, page header, back link

**Files:**

- Create: `src/components/ui/Page.tsx`, `src/components/ui/PageHeader.tsx`,
  `src/components/ui/BackLink.tsx`
- Test: `src/components/ui/PageHeader.test.tsx`

**Interfaces (produces):**

- `Page({ width?: "wide" | "narrow", tone?: "white" | "muted", className?, children })`,
  `PAGE_SPACING`, `PageLoading()`.
- `PageHeader({ title, intro?, back?: { href?: string; label: string }, size?, children? })`. A
  `back` without `href` renders a button that calls `router.back()`. `children` render at the right
  of the title row.
- `BackLink({ href?, label })`.

- [x] Write `PageHeader.test.tsx`: renders exactly one h1 with the title; intro text shown; back
      link has the href and the label; back without href renders a button; no back link when omitted;
      children are rendered.
- [x] Run it, confirm it fails (modules missing).
- [x] Implement the three files.
- [x] Run it, confirm it passes.

### Task 2: Field and EmptyState

**Files:**

- Create: `src/components/ui/Field.tsx`, `src/components/ui/EmptyState.tsx`
- Test: `src/components/ui/Field.test.tsx`, `src/components/ui/EmptyState.test.tsx`

**Interfaces (produces):**

- `Field({ label, id?, error?, hint?, ...inputProps })`, `FIELD_LABEL`, `FIELD_INPUT`,
  `FormMessage({ tone: "error" | "warning", children })` (error tone has `role="alert"`).
- `EmptyState({ title, message?, action?: { href: string; label: string } })`.

- [x] Write the tests: label is tied to the input (`getByLabelText`); an error sets `aria-invalid`
      and `aria-describedby` and is shown; input props pass through (`type`, `required`, `value`);
      EmptyState shows the title, the message and a link with the href only when an action is given.
- [x] Run, confirm they fail.
- [x] Implement.
- [x] Run, confirm they pass.

### Task 3: 404 page and the move into the shop layout

**Files:**

- Create: `src/app/not-found.tsx`, `src/components/NotFoundContent.tsx`
- Test: `src/components/NotFoundContent.test.tsx`
- Move: `src/app/account/page.tsx` → `src/app/(shop)/account/page.tsx`,
  `src/app/login/page.tsx` → `src/app/(shop)/login/page.tsx`,
  `src/app/register/page.tsx` → `src/app/(shop)/register/page.tsx`

- [x] Test: NotFoundContent has one h1, and links to `/store` and `/`.
- [x] Implement. `not-found.tsx` wraps the content in the same header and footer as the shop
      layout, because the root 404 renders outside the `(shop)` group.
- [x] `git mv` the three pages. Confirm `/account` signed out still redirects to `/login`.

### Task 4: Account view

**Files:**

- Create: `src/components/AccountView.tsx`
- Test: `src/components/AccountView.test.tsx`
- Modify: `src/app/(shop)/account/page.tsx` (data loading stays, markup moves)

**Interfaces (produces):**

- `AccountView({ name, email, credits, isAdmin, orders, signOutAction })` where `orders` is
  `{ id, status, total, createdAt, items: { id, name, size, quantity, price }[] }[]`.

- [x] Test: shows the name, the email and the credits; an empty order list shows the empty state
      with a link to `/store`; an order shows its short id, status, each line and total; the dashboard
      link appears only for admins.
- [x] Run, confirm it fails. Implement. Run, confirm it passes.

### Task 5: Rewrite the pages on the shared pieces

**Files (modify):** `store`, `collections`, `lookbook`, `about`, `product/[id]`, `cart`, `login`,
`register` pages, `src/components/BackButton.tsx`.

- [x] Each page: `Page` + `PageHeader`, shared `Button`, `Field`, `EmptyState`; sizes from the
      token table; no `text-[Npx]`.
- [x] Store filter buttons: 44px tall, `aria-pressed`.
- [x] Cart: quantity, remove and checkbox controls get 44px hit areas and accessible names.

### Task 6: Sweep the remaining components and checkout (class names only)

**Files (modify):** `checkout/page.tsx`, `SearchOverlay`, `QuickViewModal`, `SizeGuideModal`,
`ChatSupport`, `DeliveryAnimation`, `ui/CustomCursor`, and the unused `CartDrawer`,
`LimitedDropCountdown`, `NewsletterSection`.

- [x] Replace every `text-[6px]` to `text-[11px]` with `text-2xs`, then raise buttons, links and
      sentences to `text-xs` / `text-sm` by hand.
- [x] `git diff` on `checkout/page.tsx` must show `className` changes only.

### Task 7: Verify and commit

- [x] `npm run lint`, `npx tsc --noEmit`, `npx jest --ci`, `npx next build`.
- [x] Browser check of every page at 375, 768, 1280 and 1920: no horizontal overflow, no text
      under 11px, no tap target under 44px, one h1.
- [x] After screenshots. Commit.

## What the browser check found and what was done

- Collections title ran off the screen at 375 and 768 (it was sized 48px / 96px). It now uses the
  shared page title size.
- Collection and lookbook row titles were wider than their column at 768. Rows are now half and
  half on tablets and 3/5 + 2/5 from 1024px. Headings also break a too-long word instead of
  running off the page.
- Quick view: "Add to Cart" wrapped inside its button. The two buttons are now stacked.
- Checkout: the Confirm Order button is still `type="submit"` inside the form; an empty submit is
  blocked by the browser and focus moves to First Name. A real order was not placed (no database
  locally).

## Extra recommendations (not applied, for the owner)

- Delete the unused components `BrandCarousel`, `CartDrawer`, `LimitedDropCountdown`,
  `NewsletterSection`.
- Cart rows on phones: use a small thumbnail beside the details instead of a full-width image.
- Store: make `?collection=` filter the grid, or point Collections cards at a real filtered view.
- Checkout fields show their name only as placeholder text, which disappears when typing. They
  now have names for screen readers; visible labels above each field would be better.
- Product page "You might also like" includes the product being viewed.
- The site header sits inside `<main>`, so screen readers do not get a banner landmark.
