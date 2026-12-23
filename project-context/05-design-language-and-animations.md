x # Healzenic — Design Language & Animation System

This document defines the visual language, typography, color system, component patterns, and motion choreography for **Healzenic**, directly inspired by the two reference designs: **calm editorial minimalism, tactile white surfaces on warm/cool off-white canvases, serif-italic accents, organic biological imagery, and crisp micro-interactions**.

---

## 1. Design Philosophy
- **Editorial Calm over "Fitness App Clutter":** No neon greens, no aggressive gym-bro dark themes, and no noisy dashboards. Healzenic should feel like a modern **longevity research journal** paired with an effortless daily tool.
- **High-Contrast Clarity:** Deep charcoal ink on soft off-white canvases, with pure white elevated cards for scannable daily checklists and Open Library research.
- **Biological & Organic Visuals:** Card imagery should use abstract cellular, botanical, light-and-shadow, or macro-organic textures (never cheesy stock gym photos).

---

## 2. Color Palette

| Token | Hex | Usage |
| :--- | :--- | :--- |
| **Canvas (Warm Alabaster)** | `#F7F6F2` | Primary page background (Open Library, Landing, Recommendations). |
| **Canvas (Cool Mist)** | `#F4F4F5` | Secondary subtle section backgrounds. |
| **Surface (Pure White)** | `#FFFFFF` | Cards, checklist containers, modals, top nav pills. |
| **Ink Primary** | `#111111` | Headings, primary body text, active states. |
| **Ink Secondary** | `#52525B` | Summaries, descriptions, form labels. |
| **Ink Muted** | `#A1A1AA` | Metadata labels (`Date:`, `5 min read`), placeholders. |
| **Hairline Border** | `#E4E4E7` / `rgba(0,0,0,0.06)` | Section dividers, card outlines, input borders. |
| **Primary CTA Dark** | `#18181B` | Primary dark pill buttons (e.g., `Start Check-in ↳`). |
| **Accent Signal (Crimson)** | `#D92D20` | Highlighted action buttons (e.g., `View All ↗` in Open Library), streak/alert badges. |
| **Soft Sage (Positive)** | `#16A34A` *(muted tint `#DCFCE7`)* | Checklist completion, positive month-over-month improvements. |

---

## 3. Typography System

### Font Pairing
1. **Primary Sans (Display & UI):** `Geist` or `Plus Jakarta Sans` / `Inter`
   - Used for headings, navigation, checklists, numbers, and body copy.
   - **Display Headings:** Tight letter-spacing (`-0.03em`), line-height `1.08`–`1.15`, weight `500`–`600`.
2. **Editorial Accent (Italic Serif):** `Instrument Serif` or `Newsreader` (Italic)
   - Used sparingly for **1–2 emphasis words** in hero/section titles (e.g., *"Daily habits to help you age **slower**."*), brand signature, and Open Library author/citation notes.
3. **Data / Metadata Mono:** `Geist Mono` or `JetBrains Mono`
   - Used for dates, macro numbers (`142g Protein`), BMI/WHtR values, and month/year comparison deltas.

### Type Scale
- **Hero Title:** `clamp(2.25rem, 4.5vw, 3.75rem)` — tight tracking `-0.03em`
- **Section Heading (`Research`, `Today's Checklist`):** `2.25rem` (`36px`) — weight `500`, `-0.025em`
- **Card Title:** `1.25rem`–`1.5rem` (`20px–24px`) — weight `600`, `-0.02em`
- **Body / Summary:** `0.9375rem` (`15px`) — line-height `1.6`
- **Micro Labels / Pills:** `0.75rem` (`12px`) — medium weight

---

## 4. Layout, Surfaces & Component Patterns

### Navigation Bar
- Minimalist, sticky or floating top bar with backdrop blur (`backdrop-blur-md bg-[#F7F6F2]/80`).
- **Left:** Brand wordmark (`Healzenic` with subtle serif italic or crisp geometric mark).
- **Center:** Centered pill or clean text links (`Checklist`, `Recommendations`, `Progress`, `Open Library`).
- **Right:** Dark charcoal pill CTA (`Start Check-in ↳`) or clean `Menu ⌄` pill on mobile.

### Card Architecture (Inspired by Both References)
- **Corner Radius:** `16px` (`rounded-2xl`) for cards, `9999px` (`rounded-full`) for category pills and nav buttons, `10px` (`rounded-xl`) for action buttons (`View All ↗`, `Explore ↗`).
- **Elevation:** Subtle `1px solid rgba(0,0,0,0.06)` border + ultra-soft shadow `0 4px 20px -2px rgba(0,0,0,0.04)`.
- **Featured Horizontal Split Card:**
  - Left 45%: Soft-edged visual that **fades smoothly into white** (`mask-image` / linear gradient overlay) on the right edge.
  - Right 55%: Category pill at top, bold title, 2–3 line description, metadata + serif signature at bottom.
- **Standard Vertical / Carousel Cards (Open Library & Recommendations):**
  - Top 45%: Rounded image container with a floating translucent pill tag (`Nutrition`, `Longevity`, `Sleep`) in the top-left or top-right.
  - Bottom 55%: Crisp white area with title, concise summary, and a **structured footer** (`Updated: Dec 2026` on bottom-left + outlined `Explore ↗` micro-button on bottom-right).
- **Split-Icon Action Buttons (Reference 2 `View All | ↗`):**
  - Primary crimson or dark button with a subtle vertical `1px` inner divider separating the label from the diagonal arrow `↗` or `↳`.

---

## 5. Animation & Motion Language

**Library:** `framer-motion` (`motion/react`) — lightweight, declarative, and ideal for Next.js + Vercel.

### Core Motion Curve
Use a custom editorial **ease-out-quint** curve across the entire app so motion feels weighted, smooth, and never bouncy or cartoonish:
```ts
export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const;
```

### Standard Animation Patterns

| Interaction | Behavior | Timing |
| :--- | :--- | :--- |
| **Page / Section Entrance** | Fade in + subtle upward slide (`opacity: 0 → 1`, `y: 16 → 0`). | `0.5s`, `EDITORIAL_EASE` |
| **Staggered Grids & Checklists** | Cards and checklist items enter sequentially (`staggerChildren: 0.06s`). | `0.45s` per item |
| **Card Hover** | Card lifts slightly (`y: -4px`), shadow deepens softly, and inner image zooms gently (`scale: 1.03`) inside `overflow-hidden`. | `0.3s`, `EDITORIAL_EASE` |
| **Arrow Micro-Interaction (`↗` / `↳`)** | On button/card hover, `↗` nudges diagonally (`x: 2px, y: -2px`) and `↳` nudges right (`x: 2px`). | `0.2s`, `EDITORIAL_EASE` |
| **Checklist Toggle** | Spring-damped check icon (`stiffness: 400, damping: 25`) + smooth width transition on the daily completion progress bar. | `0.25s` spring |
| **Tab / Filter Switching** | Shared `layoutId` sliding pill indicator for Diet filters (`Non-Veg` / `Veg` / `Vegan`) and Comparison toggles (`This Month` vs `Last Month`). | `0.35s`, `EDITORIAL_EASE` |
| **Carousel / Horizontal Scroll** | Smooth spring-based scroll snap controlled by the `<` and `>` circular buttons in the Open Library section. | `0.4s`, `EDITORIAL_EASE` |
| **Number & Macro Counters** | Subtle count-up animation when macro targets (Protein/Carbs) or Month-over-Month deltas load. | `0.6s`, `easeOut` |

### Accessibility Rule
- Always wrap root motion providers in `<MotionConfig reducedMotion="user">` so users with `prefers-reduced-motion` get instant, non-animated state transitions.
