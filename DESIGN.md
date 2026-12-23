# DESIGN.md

## Aesthetic Direction
**Calm Editorial Study Tool** — Inspired by refined reading and knowledge tools (Readwise Reader, Notion, Linear). Flat, crisp hairline surfaces, neutral dominance (90%+), one scholarly slate-blue accent (≤10%), zero rainbow decoration, zero gradients on UI chrome.

## Color Strategy (Restrained · OKLCH)
- **Light Mode:**
  - Page canvas: `oklch(0.964 0.004 250)`
  - Reading surface: `oklch(0.992 0.002 250)`
  - Sidebar layer: `oklch(0.976 0.004 250)`
  - Subtle surface / well: `oklch(0.946 0.005 250)`
  - Headings (`--text-main`): `oklch(0.20 0.012 255)`
  - Body prose (`--text-body`): `oklch(0.31 0.010 255)`
  - Muted metadata (`--text-muted`): `oklch(0.49 0.010 255)`
  - Primary accent (`--brand-600`): `oklch(0.45 0.095 255)`
- **Dark Mode (low-glare matte charcoal):**
  - Page canvas: `oklch(0.165 0.008 255)`
  - Reading surface: `oklch(0.205 0.009 255)`
  - Sidebar layer: `oklch(0.185 0.008 255)`
  - Subtle surface / well: `oklch(0.245 0.010 255)`
  - Headings (`--text-main`): `oklch(0.92 0.005 255)`
  - Body prose (`--text-body`): `oklch(0.82 0.006 255)`
  - Muted metadata (`--text-muted`): `oklch(0.66 0.008 255)`
  - Primary accent (`--brand-500`): `oklch(0.73 0.085 250)`
- **Semantic Colors (functional only — quizzes, completion, destructive actions):**
  - Success (muted sage): `oklch(0.46 0.085 155)` (light) / `oklch(0.74 0.085 155)` (dark)
  - Danger (muted crimson): `oklch(0.50 0.13 18)` (light) / `oklch(0.73 0.115 18)` (dark)
  - Caution / Hint (muted ochre): `oklch(0.50 0.09 70)` (light) / `oklch(0.78 0.085 75)` (dark)

## Typography
- **UI & Lessons:** `Inter`, system-ui sans-serif. Weights: `400` body, `500` controls/tabs, `600` headings/labels, `700` reserved strictly for primary titles. Never `800` on labels or pills.
- **Long-form Book Reader:** `Source Serif 4` (default for chapters) with inline toggle to `Inter` (Sans), line-height `1.78`, `max-width: 66ch`, `text-wrap: pretty` on prose and `text-wrap: balance` on headings.
- **Numeric alignment:** `font-variant-numeric: tabular-nums` on all progress percentages, ratios, and simulator metrics.

## Surfaces & Borders
- Crisp `1px solid var(--border)` hairlines; no thick `2px` card borders, no colored side-stripe `border-left` accents, no dashed decorative callout boxes.
- Border radii restrained to `8px` (`--radius-sm`), `10px` (`--radius-md`), `14px` (`--radius-lg`).
- Shadows reserved for floating overlays (modals, toasts), never paired heavily with `1px` bordered cards.

## Motion & Micro-interactions (Emil Kowalski Principles)
- Custom curves: `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`, `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`.
- Explicit transition properties only (never `transition: all`), durations `140ms–200ms` for UI controls.
- Tactile `:active:not(:disabled)` press feedback (`transform: scale(0.97)`) on buttons and interactive controls.
- Hover effects gated behind `@media (hover: hover) and (pointer: fine)` for clean tablet/stylus usage.
- Modals and toasts enter from `scale(0.96)` + `opacity: 0` (never `scale(0)`).
- Full `@media (prefers-reduced-motion: reduce)` support.
