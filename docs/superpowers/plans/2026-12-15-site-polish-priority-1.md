# Site Polish, Priority 1 (Mobile Shopping Blockers) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A shopper on a phone can see the header, add to cart, and browse two products per row, with nothing covered by the chat bubble.

**Architecture:** Styling changes in the existing components, plus one small pure function for the header's transparent/solid decision. One custom Tailwind variant (`hover-desktop`) carries the rule "hover-only effects apply on wide screens with a real mouse; everything else is always visible". One new `ProductList` component owns the product grid rule.

**Tech Stack:** Next.js 16.2.1 (App Router), React 19, Tailwind 4.2.2 (CSS-first config in `src/app/globals.css`), Jest 30 + Testing Library, lucide-react.

**Spec:** `docs/superpowers/specs/2026-12-15-site-polish-design.md` (Priority 1, extras E1, E2, E3, E5).

**Scope note:** Priorities 2 to 5 each get their own plan when their turn comes. The owner reviews screenshots after Priority 1 and after Priority 2.

## Global Constraints

- Keep the visual identity: black/white palette, heavy italic uppercase headings.
- Do not change product data values, prices, routes or checkout logic.
- Tailwind classes and shared tokens/components, no one-off CSS.
- No em dashes in any copy.
- Smallest text 11px. Tap targets at least 44x44px (`min-h-11 min-w-11`).
- Read `node_modules/next/dist/docs/` before using a Next API (repo `AGENTS.md`).
- Prettier: double quotes, semicolons, no trailing commas, width 100.
- One commit for the whole priority, on branch `site-polish`. No push.

## Review Focus

1. Touch tablets at 768px and wider: Tailwind 4 only applies `hover:` on devices that can hover, so a plain `md:opacity-0 md:group-hover:opacity-100` would hide the card buttons forever on an iPad. Expected: buttons visible. Pinned by the `hover-desktop` variant (Task 2) and the browser check in Task 5.
2. Phones narrower than 375px (320 to 360px): the logo must not touch the header icons and card buttons must not overflow the card. Checked at 320px in Task 5.
3. A visitor who already switched dark mode on: `localStorage.theme = "dark"` must have no effect after the toggle is removed. Covered by removing the reader code and the `html.dark` CSS in Task 1.
4. Keyboard users on desktop: the hover-only card buttons must appear on focus. Pinned by `group-focus-within` in Task 2.
5. Product routes other than `/`: `/product/1`, `/cart`, `/checkout` must all get the solid header. Pinned by the `getHeaderMode` tests in Task 1.

---

### Task 1: Header (visible everywhere, 44px targets, no dark toggle, no logo overlap)

**Files:**

- Create: `src/lib/headerMode.ts`
- Test: `src/lib/headerMode.test.ts`
- Modify: `src/components/Header.tsx`
- Modify: `src/app/globals.css` (delete the `html.dark` block)

**Interfaces:**

- Produces: `getHeaderMode(input: { pathname: string; isScrolled: boolean; isMobileMenuOpen: boolean }): "transparent" | "solid"`

- [x] **Step 1: Write the failing test** in `src/lib/headerMode.test.ts`

```ts
import { getHeaderMode } from "./headerMode";

const base = { isScrolled: false, isMobileMenuOpen: false };

describe("getHeaderMode", () => {
  it("is transparent only at the top of the homepage", () => {
    expect(getHeaderMode({ ...base, pathname: "/" })).toBe("transparent");
  });
  it("is solid on the homepage once scrolled or when the menu is open", () => {
    expect(getHeaderMode({ ...base, pathname: "/", isScrolled: true })).toBe("solid");
    expect(getHeaderMode({ ...base, pathname: "/", isMobileMenuOpen: true })).toBe("solid");
  });
  it.each(["/store", "/product/1", "/cart", "/checkout", "/about", "/account"])(
    "is solid at the top of %s",
    (pathname) => {
      expect(getHeaderMode({ ...base, pathname })).toBe("solid");
    }
  );
});
```

- [x] **Step 2: Run** `npx jest src/lib/headerMode.test.ts`. Expected: FAIL, cannot find module `./headerMode`.
- [x] **Step 3: Implement `getHeaderMode`** in `src/lib/headerMode.ts`.
- [x] **Step 4: Run** `npx jest src/lib/headerMode.test.ts`. Expected: 8 tests pass.
- [x] **Step 5: Rework `Header.tsx`:**
  - Use `usePathname()` and `getHeaderMode`. `"solid"` keeps today's scrolled classes (`bg-white/90 backdrop-blur-md py-3 text-black border-b border-gray-100`). Priority 3 turns it black.
  - Delete the dark mode toggle, its state, and the `localStorage.theme` reader. Keep `isMounted`.
  - Menu button, search button, cart link, account link: `inline-flex h-11 w-11 items-center justify-center`. Icon sizes unchanged. Icon cluster gap becomes `gap-0 md:gap-2`.
  - Each gets an `aria-label`: "Open menu" / "Close menu" (plus `aria-expanded`), "Search", "Cart, N items", "Account". Mobile-menu account and cart links get the same labels and 44px boxes.
  - Cart count: a badge on the bag icon below `md` (shown only when the count is above 0, `text-[11px]`), and the existing "(N)" text at `md` and up, raised from 10px to 11px.
  - Logo: `text-2xl sm:text-3xl md:text-4xl`.
- [x] **Step 6: Delete** the `html.dark { ... }` block from `src/app/globals.css`.

### Task 2: Product cards and the shared product grid

**Files:**

- Modify: `src/app/globals.css` (add the variant)
- Create: `src/components/ProductList.tsx`
- Modify: `src/components/ProductCard.tsx`, `src/components/ProductGrid.tsx`, `src/app/(shop)/store/page.tsx`, `src/components/SearchOverlay.tsx`

**Interfaces:**

- Produces: CSS variant `hover-desktop` = `@media (min-width: 48rem) and (hover: hover) and (pointer: fine)`.
- Produces: `ProductList({ products }: { products: Product[] })` and `PRODUCT_GRID_CLASSES` (string) exported from `src/components/ProductList.tsx`.

- [x] **Step 1: Add to `globals.css`** after the `@theme` block:
      `@custom-variant hover-desktop (@media (min-width: 48rem) and (hover: hover) and (pointer: fine));`
- [x] **Step 2: Create `ProductList.tsx`.** `PRODUCT_GRID_CLASSES = "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-3 gap-y-8 md:gap-x-6 md:gap-y-12"` (owner's revision after the Priority 1 review: four per row was cramped at 768px). The component renders one `ProductCard` per product inside that grid.
- [x] **Step 3: Use it** in `ProductGrid.tsx` (grid and the loading skeleton), `store/page.tsx` and `SearchOverlay.tsx`, replacing their own grid classes.
- [x] **Step 4: Rework `ProductCard.tsx`:**
  - Wrap the image link and the action row in one `relative` div. The action row is a sibling of the link, not a child (buttons inside a link are invalid HTML).
  - Action row: in normal flow under the image by default (`mt-2 flex gap-1.5`). With `hover-desktop:` it becomes the overlay: `absolute inset-x-0 bottom-0 mt-0 p-2 lg:p-4 opacity-0`, and `hover-desktop:group-hover:opacity-100 hover-desktop:group-focus-within:opacity-100`.
  - "+ Cart" and "Buy Now": `min-h-11`, `text-[11px]`, `tracking-wider`, icon above label, `aria-label` "Add NAME to cart" / "Buy NAME now".
  - Quick View button: `hidden lg:flex`, `min-h-11 min-w-11`, `aria-label` "Quick view NAME".
  - Text block: name above price below `md` (`flex-col gap-0.5`), side by side from `md`. Category label and "New Drop" badge 11px. Badge inset `top-2 left-2 md:top-4 md:left-4`.
  - Image `sizes`: `(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw`.
  - Handlers are unchanged.

### Task 3: Hover-only image effects and the QR card

**Files:**

- Modify: `src/components/CollectionShowcase.tsx`, `src/components/CultureSection.tsx`, `src/components/SocialConnect.tsx`

- [x] **Step 1: `CollectionShowcase.tsx`:** the image is full colour by default. Grayscale-until-hover and the dark hover overlay apply only under `hover-desktop:`. The layout is untouched.
- [x] **Step 2: `CultureSection.tsx`:** same change for its two images (same bug: grey forever on touch screens).
- [x] **Step 3: `SocialConnect.tsx`:** the two-column layout starts at `md` instead of `lg`. The QR column is `hidden md:flex`. Text is centred below `md`, left from `md`. The "Follow Codigo" button gets `min-h-11` and `text-[11px]`. Drop the `order-*` classes.

### Task 4: Chat bubble, footer spacing, hero sound button, pinch-zoom

**Files:**

- Modify: `src/components/ChatSupport.tsx`, `src/components/Footer.tsx`, `src/components/Hero.tsx`, `src/app/layout.tsx`

- [x] **Step 1: `ChatSupport.tsx`:** wrapper `bottom-[calc(1rem+env(safe-area-inset-bottom,0px))] right-4 md:bottom-6 md:right-6`. Bubble `h-12 w-12 md:h-14 md:w-14`, `aria-label="Open chat"`. Chat window width `w-[calc(100vw-2rem)] max-w-[320px] md:w-[360px] md:max-w-none`.
- [x] **Step 2: `Footer.tsx`:** `pt-16 pb-28 md:pb-16` so the last row clears the bubble on phones. No content changes (those are Priority 3).
- [x] **Step 3: `Hero.tsx`:** the sound button moves to `bottom-10 left-4 md:left-8` (clear of the chat bubble) with `h-11 w-11`. Nothing else in the hero changes (Priority 2 rebuilds it).
- [x] **Step 4: `layout.tsx`:** remove `maximumScale: 1` from the `viewport` export.

### Task 5: Verify, capture screenshots, commit

- [x] **Step 1:** `npm run lint`, `npx tsc --noEmit`, `npx jest --ci`, `npx next build`. Expected: all exit 0.
- [x] **Step 2: Browser check** on the dev server at 320, 375, 768, 1280 and 1920px, on `/` and `/store`:
  - no horizontal overflow (`scrollWidth <= innerWidth`);
  - every visible header control is at least 44x44px and none overlaps the logo;
  - card "+ Cart" / "Buy Now" computed opacity is 1 below 768px, height at least 44px, font at least 11px;
  - with touch emulation at 820px wide, card buttons are visible;
  - header text is readable at the top of `/store`;
  - the viewport meta has no `maximum-scale`.
- [x] **Step 3:** Capture after screenshots at 375, 768, 1280 and 1920px next to the before set.
- [x] **Step 4: Commit**

```bash
git add -A
git commit -m "fix(mobile): priority 1 shopping blockers"
```
