# Site Polish, Priority 3 (Design System and Homepage) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** One set of type, spacing, heading, button, header and footer rules, used by every homepage section, without flattening the site's look.

**Architecture:** Tokens live in `src/app/globals.css` (`@theme`). Four small shared components (`Section`, `Container`, `SectionHeading`, `Button`) carry the rules; homepage sections are rewired to use them. Footer link groups and social links come from one config file so dead links cannot be rendered.

**Tech Stack:** Next.js 16.2.1 (`next/font/google`), React 19, Tailwind 4.2.2, Jest 30 + Testing Library.

**Spec:** `docs/superpowers/specs/2026-12-15-site-polish-design.md` (Priority 3, plus E4, E7, the Cash on Delivery decision, and Priority 5 items 5 and 10 because they are the same footer component).

## Global Constraints

- Keep the visual identity: black/white, heavy italic uppercase headings, streetwear feel.
- Keep the centred, staggered Culture Collective layout, the two-tone titles, the outlined marquee text and the big background words.
- No em dashes in copy. No product data, price, route or checkout changes.
- Tailwind classes and shared tokens, not one-off values.
- Smallest text is 11px (`text-2xs`), for eyebrow labels and badges only. Body copy and text links are at least 14px (`text-sm`).
- Tap targets at least 44x44px.

## Tokens (the design system)

| Token               | Value                                            | Use                                                        |
| ------------------- | ------------------------------------------------ | ---------------------------------------------------------- |
| `font-display`      | Archivo (italic, variable weight)                | Heavy italic uppercase headings, logo, marquee             |
| `font-body`         | Inter (variable)                                 | Everything else. Also the default `font-sans`              |
| `text-2xs`          | 11px / 16px line                                 | Eyebrow labels and badges only                             |
| Section title       | `text-4xl md:text-6xl`                           | Feature sections                                           |
| Row title           | `text-3xl md:text-5xl`                           | Product rows                                               |
| Section spacing     | `py-16 md:py-24`                                 | Every section                                              |
| Container           | `container mx-auto px-4 md:px-8`                 | Every section                                              |
| Label text          | `text-xs` (12px) uppercase, heavy, wide tracking | Buttons and header nav                                     |
| Text link           | `text-sm` (14px) uppercase, heavy, underlined    | "View all products", "Our story"                           |
| Dark surface        | `bg-black`, `bg-neutral-950`                     | Replaces the one-off `#0a0a0a`                             |
| Second heading tone | `text-neutral-500`                               | The grey word in two-tone titles (3:1 on both backgrounds) |

Alignment rule: product rows and editorial sections are left aligned on every breakpoint. The Culture Collective and the stats row are centred on every breakpoint.

## Review Focus

1. A footer group whose links are all unavailable must not render an empty heading. Pinned in Task 2.
2. A social link with an empty URL must not render at all. Pinned in Task 2.
3. `Button` with `href` must render a real link (so it works without JavaScript and can be opened in a new tab); without `href` a real `<button type="button">`. Pinned in Task 1.
4. The footer accordion must expose `aria-expanded` and keep links reachable on desktop regardless of the mobile open state. Pinned in Task 4.
5. Header in solid mode on a white page: text must be white on black, including the cart badge. Checked in the browser in Task 5.

---

### Task 1: Shared components

**Files:**

- Create: `src/components/ui/Section.tsx`, `src/components/ui/SectionHeading.tsx`
- Rewrite: `src/components/ui/Button.tsx` (currently unused)
- Test: `src/components/ui/Button.test.tsx`, `src/components/ui/SectionHeading.test.tsx`

**Interfaces:**

- `Section({ tone?: "white" | "muted" | "black" | "ink"; className?; id?; children })` renders `<section>` with `py-16 md:py-24`.
- `Container({ className?; children })` renders the shared container `<div>`.
- `SectionHeading({ title: ReactNode; eyebrow?: string; size?: "section" | "row"; align?: "left" | "center"; as?: "h1" | "h2"; underline?: boolean; className? })`.
- `Button({ variant?: "primary" | "secondary" | "link"; tone?: "dark" | "light"; href?; ...rest })`. `tone="dark"` is for light backgrounds (black button), `tone="light"` for dark backgrounds (white button).
- `buttonClasses({ variant, tone })` exported for the rare element that cannot be a `Button`.

- [x] **Step 1: Failing tests.** Button: renders `<a href>` when `href` is set; renders `<button type="button">` otherwise; primary dark has `bg-black text-white`; secondary light has `border-white`; passes `onClick`; `min-h-12` on primary and secondary. SectionHeading: renders the title in an `h2` by default and `h1` with `as="h1"`; eyebrow only when given; underline bar present by default and absent with `underline={false}`; `align="center"` adds `text-center`.
- [x] **Step 2:** Run. Expected: FAIL (modules missing / old API).
- [x] **Step 3:** Implement.
- [x] **Step 4:** Run. Expected: PASS.

### Task 2: Footer and social config

**Files:**

- Create: `src/data/site-links.ts`, `src/data/site-links.test.ts`

**Interfaces:**

- `FOOTER_LINK_GROUPS: { title: string; links: { label: string; href: string; available: boolean }[] }[]`. The four support links are `available: false` with a TODO (E4).
- `SOCIAL_LINKS: { id: "facebook" | "instagram" | "tiktok" | "email"; label: string; href: string }[]`. Facebook has the real page URL already used by the Join The Collective section. The rest are `""` with a TODO.
- `getVisibleFooterGroups(groups)` drops unavailable links, then drops empty groups.
- `getActiveSocialLinks(links)` drops links with an empty or `#` URL.

- [x] **Step 1: Failing tests** for both functions (cases in Review Focus 1 and 2, plus "keeps order").
- [x] **Step 2:** Run. Expected: FAIL.
- [x] **Step 3:** Implement.
- [x] **Step 4:** Run. Expected: PASS.

### Task 3: Fonts and tokens

**Files:**

- Modify: `src/app/layout.tsx`, `src/app/globals.css`

- [x] **Step 1:** Load `Archivo` (italic, `axes: ["wdth"]`, `variable: "--font-archivo"`) and `Inter` (`variable: "--font-inter"`) with `next/font/google`, `display: "swap"`. Put both variables on `<html>`.
- [x] **Step 2:** In `@theme inline`: `--font-display`, `--font-body`, `--font-sans` (Inter), `--text-2xs` with its line height. Body uses `font-body`.
- [x] **Step 3:** Add `font-display` to every heavy italic heading (elements that have both `font-black` and `italic`) in shop components and pages, by script, then review the diff.

### Task 4: Footer

**Files:**

- Rewrite: `src/components/Footer.tsx`
- Create: `src/components/FooterLinkGroup.tsx`, `src/components/Footer.test.tsx`

- [x] **Step 1: Failing tests.** No link to `/contact`, `/shipping`, `/size-chart`, `/faq`; no link with `href="#"`; no email input; text "Cash on Delivery" present; "Visa", "Mastercard", "Amex", "Apple Pay" absent; each visible group has a toggle button with `aria-expanded="false"` that becomes `"true"` on click.
- [x] **Step 2:** Run. Expected: FAIL.
- [x] **Step 3:** Implement. One link style for every group (`text-sm font-medium text-neutral-600`). Newsletter form removed with a TODO comment (E7). Payments: one `Banknote` icon plus "Cash on Delivery".
- [x] **Step 4:** Run. Expected: PASS.

### Task 5: Header

**Files:**

- Modify: `src/components/Header.tsx`

- [x] **Step 1:** Solid mode becomes `bg-black text-white` on every breakpoint. Mobile menu panel becomes black with white links. Cart badge is white on black in both modes. Nav labels `text-xs`. Logo and menu links get `font-display`.

### Task 6: Homepage sections

**Files:**

- Modify: `src/components/Hero.tsx`, `CollectionShowcase.tsx`, `ProductGrid.tsx`, `CultureSection.tsx`, `SocialConnect.tsx`, `SocialProof.tsx`, `TextMarquee.tsx`, `ProductCard.tsx`

- [x] **Step 1:** Each section uses `Section`, `Container`, `SectionHeading` and `Button`. Remove section-level one-off paddings, max-widths and text sizes under the minimums. Keep the Culture Collective stagger (`md:mt-12`, `md:mt-24`) and centred heading.
- [x] **Step 2:** Alignment: Community Code and Join The Collective are left aligned on mobile too.

### Task 7: Verify and commit

- [x] **Step 1:** `npm run lint`, `npx tsc --noEmit`, `npx jest --ci`, `npx next build`. Expected: all exit 0.
- [x] **Step 2:** Browser at 375, 768, 1280, 1920 on `/`: no horizontal overflow; no homepage text under 11px; header and footer controls at least 44px; fonts actually applied (computed `font-family`).
- [x] **Step 3:** Screenshots before and after.
- [x] **Step 4: Commit**

```bash
git add -A
git commit -m "feat(design): priority 3 design system and homepage"
```
