# Design Brief

## Direction
PayFlow — premium fintech minimalism for bank-to-bank payments with commission tracking and task-based onboarding rewards.

## Tone
Refined, contemporary, and trustworthy without corporate stiffness — confident SaaS aesthetic that communicates stability and efficiency.

## Differentiation
Warm golden accents highlight earning moments (commissions, rewards) against a cool blue foundation, creating visual feedback that celebrates payment success and task completion.

## Color Palette

| Token      | OKLCH          | Role                                     |
| ---------- | -------------- | ---------------------------------------- |
| background | 0.98 0.008 230 | Light, crisp off-white with cool undertone |
| foreground | 0.18 0.015 230 | Deep cool blue-grey for text              |
| card       | 1.0 0.004 230  | Pure white for content sections           |
| primary    | 0.42 0.14 240  | Ocean blue — trust, payment, core actions |
| accent     | 0.68 0.16 80   | Warm gold — commissions, rewards, success |
| muted      | 0.94 0.01 230  | Light background for secondary content    |

## Typography
- Display: Space Grotesk — modern, geometric headings with contemporary SaaS confidence
- Body: DM Sans — clean, humanist body text with strong readability at all sizes
- Scale: Hero `text-5xl font-bold`, h2 `text-3xl font-bold`, label `text-sm font-semibold`, body `text-base`

## Elevation & Depth
Minimal shadow hierarchy: `shadow-subtle` (0 2px 4px) for cards, `shadow-elevated` (0 4px 12px) for modals and overlays; borders define zones more than depth.

## Structural Zones

| Zone    | Background         | Border                | Notes                                     |
| ------- | ------------------ | --------------------- | ----------------------------------------- |
| Header  | bg-card / border-b | border-border         | Navigation, branding, user profile area   |
| Content | Alternating bg-background / bg-muted/30 | —    | Card sections with `shadow-subtle`        |
| Footer  | bg-muted/40 border-t | border-border         | Secondary actions, links, legal           |

## Spacing & Rhythm
Gap between sections is `gap-6`, content padding is `p-4 md:p-6`, micro-spacing (`gap-2`, `gap-3`) for inline elements; rhythm balances density with breathing room.

## Component Patterns
- Buttons: Primary (bg-primary) with `rounded-md`, secondary (bg-secondary) for low-emphasis actions
- Cards: bg-card with `rounded-md border border-border shadow-subtle` for consistent elevation
- Badges: bg-accent/20 text-accent with `rounded-sm` for reward/commission highlights

## Motion
- Entrance: Fade in over 200ms on page load (components use `animation-fade-in`)
- Hover: Button scales 1.02 with `transition-smooth` on CTA buttons, card borders transition to primary on hover
- Decorative: Progress bars animate `width` with `transition-smooth` on task completion

## Constraints
- No full-page gradients or decorative blur orbs — trust is built through clarity
- Radii capped at 8px (0.5rem) — contemporary but professional
- Accent color used sparingly — only on commission highlights and success states, not on all CTAs
- All colors use OKLCH tokens — no hex literals or arbitrary Tailwind values

## Signature Detail
Golden accent peek on hover states of payment cards — subtle shine that connects earning moments to brand confidence without being garish.
