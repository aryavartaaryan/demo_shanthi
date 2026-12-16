# Shanthi Akula — Immersive Transformation Experience

A premium, editorial, long-form homepage for **Shanthi Akula** — Hypnotherapist · Past Life Regression Therapist · Life Mastery Coach · Narcissistic Abuse Recovery Expert.

Built with **React 18 + Vite + Framer Motion**, custom CSS design system, self-hosted fonts (Cormorant Garamond + Manrope) and optimised local WebP imagery.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
src/
  App.jsx                     # composes all sections, modals, booking
  data/content.js             # ALL copy, programmes, testimonials, links (single source of truth)
  lib/motion.js               # shared motion language: easings, durations, view presets
  hooks/useActiveSection.js   # nav active-state tracking
  hooks/useMedia.js           # responsive motion art-direction
  components/
    layout/    Navigation · MegaMenu · MobileMenu · Footer
    sections/  Hero · Philosophy · MeetShanthi · Programmes · Interlude · Approach · Testimonials · ClarityCall
    modals/    ProgrammeModal · StoryModal
    ui/        Reveal · WordsReveal · ScrollWords · ParallaxImg · Preloader · FloatingCta · Icons
  styles/index.css            # design tokens + full design system
public/
  images/photos/              # Shanthi's authentic photographs (cropped + optimised WebP)
  images/nature/              # nature photography (optimised WebP)
  fonts/                      # self-hosted Cormorant Garamond + Manrope (woff2)
```

## Design System

| Token | Value | Use |
|---|---|---|
| Warm Ivory | `#F8F5EF` | primary background |
| Soft Sand | `#E9DFD1` | section gradients, surfaces |
| Champagne | `#C7AA80` | accents, italic serif highlights |
| Muted Gold | `#92754F` | eyebrows, numerals, links |
| Deep Espresso | `#39332D` | body text, footer |
| Forest Green | `#394A3F` | CTA, dark sections base |

Typography: **Cormorant Garamond** (editorial serif headlines, italic accents) · **Manrope** (body, labels, buttons).

## Page Flow

Preloader → Floating Nav (+ mega menu / mobile menu) → **Hero** → **Philosophy** (Statement + pillars) → **Meet Shanthi** → **Programmes** (5 cards, Inner Child Healing as 2× featured) → **Interlude** (deep-water quote) → **Approach** (accordion) → **Testimonials** (real, published client words + video placeholder) → **Clarity Call** → **Footer**, with a scroll progress bar, floating clarity-call CTA and programme / story modals.

## Motion Language

All movement flows from one shared vocabulary in `src/lib/motion.js` (Framer Motion):

- **`EASE`** `[0.22, 0.61, 0.36, 1]` — the everyday glide (entrances, settles, menus).
- **`EASE_LUXE`** `[0.76, 0, 0.24, 1]` — the curtain (clip reveals, slow image zooms).
- Durations are capped so nothing that gates interaction runs long; only atmosphere (hero backdrop, curtains) takes longer than ~1s.
- Transform/opacity first (`will-change` on moving layers); scroll-linked effects are spring-smoothed.

Applied across the page:
**Hero** (choreographed entrance gated to the preloader, scroll + pointer parallax layers) · **masked word-by-word headlines** (`WordsReveal`) · **scroll-triggered reveals** (`Reveal` — fade/rise/scale/clip-curtain) · **scroll-linked word brightening** (`ScrollWords`) · **gentle landscape parallax** (`ParallaxImg`, percentage-based drift + slow zoom) · **programme cards** (lift, image zoom, light-sheen sweep, underline draw, sibling dimming via `:has`) · **navigation** (shared-layout active dot via `layoutId`, curtain mega menu with cascading items) · **testimonial carousel** (directional crossfade, rolling counter, sliding tab pill, dwell line showing time to next quote) · **CTAs** (luxe sheen sweep, arrow nudges) · **modals & mobile menu** (quiet rise + fade).

**Reduced motion:** `prefers-reduced-motion` is honoured everywhere — a global `<MotionConfig reducedMotion="user">`, per-component `useReducedMotion()` fallbacks that render content statically, and CSS `@media` rules that disable decorative loops (hero glow, badge spin, scroll cue, pulse).

## Content & Data Notes

- **Real content only.** Shanthi's story, philosophy quote, roles, four therapeutic approaches and the three testimonials are reproduced from her existing public website (`transformwithshanthi.vercel.app`). Testimonials are attributed and marked as real, shared with permission.
- **No invented facts.** Programme copy deliberately avoids durations, prices, certifications, outcome claims or guarantees. Programme descriptions are editorial framing, not clinical promises.
- **Placeholders are labelled** — the video-stories tile is explicitly marked "Placeholder · Video stories coming soon"; the footer notes that phone/address are not yet published.
- **Wired links:** Book CTAs → Shanthi's Calendly discovery call; email → `adpsanthi.akula@gmail.com`; Instagram → `@shanthi_akula_`.
- **Programme exploration** opens an in-page modal (no backend needed). When dedicated programme pages exist, point cards to them via `src/data/content.js`.

## Updating content

Everything editable — copy, programmes, testimonials, links — lives in `src/data/content.js`.
Replace or add photographs in `public/images/photos/` and reference them in the components.
