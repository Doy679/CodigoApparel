# Site Polish, Priority 2 (Hero Video) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** The hero clip plays on phones and desktop without being stretched, and the hero always shows a sharp image when the clip cannot play.

**Architecture:** One always-mounted `<video>` inside a new `HeroMedia` component. A pure function decides the playback policy from the visitor's settings; a hook (`useHeroVideo`) owns muting, `play()` with a catch, the fade-in on `playing`, and pause/resume for off-screen and hidden-tab. Layout is CSS only: the clip fills portrait screens and sits in the centre third of landscape screens, with a sharp product photo either side, so it is never scaled past its 720x1280 size on a normal desktop.

**Tech Stack:** Next.js 16.2.1, React 19, Tailwind 4.2.2 (`portrait:` / `landscape:` variants), Jest 30 + Testing Library (jsdom), ffmpeg 6.1.1 (temporary, outside the project).

**Spec:** `docs/superpowers/specs/2026-12-15-site-polish-design.md` (Priority 2, decision 4).

## Root cause being fixed

`Hero.tsx` mounted the `<video>` only after a 1.2s timer, and only when the window was at least 768px wide at load, reduced motion was off and data saver was off. So phones never got the clip, and desktops lost it whenever one of those conditions failed at load. There was no `play()` call, no retry and no fallback state. The poster was a 470x412px image stretched full screen, and the 720x1280 portrait clip was stretched about 1.8x across landscape screens.

## Global Constraints

- Keep the visual identity. No em dashes in copy. Smallest text 11px. Tap targets 44x44px.
- Do not move the clip off `/public` (spec item 8: report and recommend only).
- The `<video>` has `autoPlay`, `muted`, `loop`, `playsInline`, `preload="metadata"` and a `poster`.
- The `<video>` is rendered unconditionally, with no `key`, so it mounts once.
- Read `node_modules/next/dist/docs/` before using a Next API.
- One commit for the whole priority, on `site-polish`. No push.

## Assets (already produced with ffmpeg, in `public/`)

| File                      | What                                                                                   | Size    |
| ------------------------- | -------------------------------------------------------------------------------------- | ------- |
| `hero-poster.jpg`         | Frame at 4.5s (black corduroy, CODIGO patch centred), 720x1280                         | 62 KB   |
| `hero-clip.mp4`           | H.264 High 3.1 + AAC-LC, 720x1280, 483 kb/s, faststart. First source, every screen     | 1.89 MB |
| `hero-clip.webm`          | VP9 + Opus, 720x1280, about 450 kb/s. Fallback source                                  | 1.78 MB |
| `landing-video-final.mp4` | Original (H.264 + HE-AAC, 1238 kb/s). Kept as the master, no longer loaded by the page | 4.86 MB |

Decision during the build: one light pair of files for every screen instead of the original on desktop. The clip is shown at 720px wide or less on desktop, where the lighter encode is not visibly different (SSIM 0.965 against the original), and one pair means fewer ways to fail. MP4 is listed first because every phone decodes H.264 in hardware; the WebM is only 6% smaller.

## Review Focus

1. iOS Low Power Mode: `play()` rejects with `NotAllowedError`. Expected: poster stays, a small play button appears, nothing throws. Pinned by the "blocked" test in Task 2.
2. `play()` interrupted by our own `pause()` (tab hidden mid-start) rejects with `AbortError`. Expected: not treated as blocked, no play button. Pinned in Task 2.
3. The clip already playing before React hydrates (browser honoured `autoplay`). Expected: the hook still reports "playing". Pinned in Task 2.
4. Browsers without `IntersectionObserver` or `navigator.connection`. Expected: the clip still plays. Pinned in Task 2.
5. Reduced motion: no playback at all and no play button. Pinned in Tasks 1 and 2.

---

### Task 1: Playback policy

**Files:**

- Create: `src/lib/heroVideoPolicy.ts`
- Test: `src/lib/heroVideoPolicy.test.ts`

**Interfaces:**

- Produces: `type HeroVideoPolicy = "autoplay" | "tap-to-play" | "poster-only"`
- Produces: `getHeroVideoPolicy(env: { prefersReducedMotion: boolean; saveData: boolean; effectiveType?: string }): HeroVideoPolicy`
- Produces: `readHeroVideoEnv(): { prefersReducedMotion: boolean; saveData: boolean; effectiveType?: string }` (reads `matchMedia` and `navigator.connection`, safe when either is missing)

- [x] **Step 1: Failing test.** Cases: default is `"autoplay"`; reduced motion is `"poster-only"` (and wins over data saver); `saveData: true` is `"tap-to-play"`; `effectiveType` of `"slow-2g"` or `"2g"` is `"tap-to-play"`; `"3g"` and `"4g"` are `"autoplay"`.
- [x] **Step 2:** `npx jest src/lib/heroVideoPolicy.test.ts`. Expected: FAIL, module not found.
- [x] **Step 3:** Implement both functions.
- [x] **Step 4:** Run again. Expected: PASS.

### Task 2: `useHeroVideo` hook

**Files:**

- Create: `src/hooks/useHeroVideo.ts`
- Test: `src/hooks/useHeroVideo.test.tsx`

**Interfaces:**

- Consumes: `getHeroVideoPolicy`, `readHeroVideoEnv` from Task 1.
- Produces: `type HeroVideoStatus = "poster" | "playing" | "blocked"`
- Produces: `useHeroVideo(videoRef: RefObject<HTMLVideoElement | null>): { status: HeroVideoStatus; isMuted: boolean; play: () => void; toggleMuted: () => void }`

Behaviour:

- On mount: set `video.muted = true` and `video.defaultMuted = true`. Policy `"poster-only"`: `pause()`, status stays `"poster"`. Policy `"tap-to-play"`: `pause()`, status `"blocked"`. Policy `"autoplay"`: call `play()`.
- `play()` promise resolves or the `playing` event fires: status `"playing"`. Rejects with `AbortError`: ignore. Rejects with `NotSupportedError` (no playable source): status `"poster"`. Rejects otherwise: status `"blocked"`.
- If the video is already playing at mount (`!paused && currentTime > 0`): status `"playing"`.
- `visibilitychange` to hidden, or the video leaving the viewport: `pause()`. Back to visible and in view: `play()` again, but only when playback is wanted (policy `"autoplay"`, or the visitor pressed play).
- Video `error` event: status `"poster"`.
- `play` (returned): for the play button. Marks playback as wanted and calls `play()`.
- `toggleMuted`: flips `video.muted` and `isMuted`.

- [x] **Step 1: Failing tests** using a harness component that renders `<video ref>` and prints `status`. Mock `HTMLMediaElement.prototype.play` / `pause`, `IntersectionObserver`, `matchMedia`, `navigator.connection`, `document.visibilityState`. Tests:
  1. mutes and calls `play()` on mount; status becomes `"playing"` when the promise resolves;
  2. `play()` rejecting with `NotAllowedError` gives `"blocked"` and no unhandled rejection;
  3. `play()` rejecting with `AbortError` leaves `"poster"`;
  4. reduced motion: `play()` never called, status `"poster"`;
  5. data saver: `play()` not called on mount, status `"blocked"`; calling `play` then plays;
  6. tab hidden pauses; tab visible plays again;
  7. leaving the viewport pauses; re-entering plays again;
  8. already playing at mount gives `"playing"`;
  9. works when `IntersectionObserver` is undefined;
  10. `toggleMuted` flips `video.muted`.
- [x] **Step 2:** `npx jest src/hooks/useHeroVideo.test.tsx`. Expected: FAIL, module not found.
- [x] **Step 3:** Implement the hook.
- [x] **Step 4:** Run again. Expected: 10 tests pass.

### Task 3: `HeroMedia` and the hero layout

**Files:**

- Create: `src/components/HeroMedia.tsx`
- Modify: `src/components/Hero.tsx`

**Interfaces:**

- Consumes: `useHeroVideo` from Task 2.
- Produces: `HeroMedia()` (client component, no props). Renders the background layers and the play / sound button.

- [x] **Step 1: `HeroMedia.tsx`.** Layers inside `absolute inset-0`:
  - Landscape only (`hidden landscape:block`): left third `/images/products/C-CBR-03.jpg`, right third `/images/products/C-AW-01.jpg`, both `object-cover`, `alt=""`, `sizes="34vw"`.
  - Clip container: `absolute inset-0 landscape:left-1/3 landscape:right-1/3`. Inside: `<Image src="/hero-poster.jpg" fill priority unoptimized>` (same URL as the video `poster`, so it is fetched once), then the `<video>` with `opacity-0` until status is `"playing"`, then `opacity-100` with `transition-opacity duration-700`.
  - Sources, in order: `/hero-clip.mp4` (`video/mp4`), `/hero-clip.webm` (`video/webm`). Both carry `media="(prefers-reduced-motion: no-preference)"`, so reduced-motion visitors download nothing.
  - Scrim `bg-black/60` plus the existing bottom gradient, for text contrast over the white-shirt frames.
  - Button, bottom left (`bottom-10 left-4 md:left-8`, 44x44px): status `"playing"` shows the sound toggle; status `"blocked"` shows a play button (`aria-label="Play video"`); status `"poster"` shows nothing.
- [x] **Step 2: `Hero.tsx`.** Remove the delayed-mount logic and the old media markup; render `<HeroMedia />`. Portrait screens: text block anchored low (`portrait:items-end`, `portrait:pb-16`, tighter `space-y-4` and `pt-4`) so the patch shows above the headline; scroll indicator hidden. Landscape screens: centred as today. Headline, copy and buttons are unchanged (the two-H1 fix is Priority 5).

### Task 4: Verify, capture, commit

- [x] **Step 1:** `npm run lint`, `npx tsc --noEmit`, `npx jest --ci`, `npx next build`. Expected: all exit 0.
- [x] **Step 2: Browser checks** on the dev server:
  - 375x812, 768x1024, 1280x800, 1920x1080: reload 5 times each, 2 of them with cache disabled. Each time the video is `paused === false` with `currentTime` advancing within 5s, or the poster is visible.
  - `currentSrc` is `hero-clip.mp4` at every width.
  - Rendered video width is at most 720 CSS px at 1280 and 1920 (not stretched).
  - Emulated reduced motion: no media request, poster visible, no button.
  - `play()` forced to reject: poster visible and the play button appears; clicking it plays.
  - Tab hidden then visible, and scrolled away then back: paused then playing.
  - Headline contrast: readable over poster and over a bright frame (around 20s, white shirt).
- [x] **Step 3:** After screenshots at 375, 768, 1280 and 1920px next to the before set.
- [x] **Step 4: Commit**

```bash
git add -A
git commit -m "fix(hero): priority 2 hero video"
```
