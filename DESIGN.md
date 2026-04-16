# Design Brief

## Direction
Campus Connect — Modern, institutional communication platform. Light, spacious, welcoming; designed to build trust while remaining contemporary and accessible.

## Tone
Refined minimalism with institutional credibility. Every surface intentional; no decoration without purpose. Cool-light foundation with warm-humanistic typography.

## Differentiation
Deep university blue primary conveys institutional trust; fresh teal accent balances authority with approachability. Space Grotesk + Figtree pairing creates geometric modernity with warm humanity.

## Color Palette

| Token      | OKLCH            | Role                           |
| ---------- | ---------------- | ------------------------------ |
| background | 0.98 0.008 230   | Cool off-white, spacious       |
| foreground | 0.18 0.015 230   | Deep cool text, high contrast  |
| card       | 1.0 0.004 230    | Pure white, elevated surfaces  |
| primary    | 0.42 0.14 240    | Deep ocean blue, institutional |
| accent     | 0.6 0.15 170     | Fresh teal, modern accent      |
| muted      | 0.94 0.01 230    | Subtle background separation   |

## Typography

- Display: Space Grotesk — geometric, modern, strong headings and CTAs
- Body: Figtree — warm, humanistic, excellent readability across devices
- Scale: hero `text-5xl font-bold tracking-tight`, h2 `text-3xl font-bold`, label `text-sm font-semibold uppercase`, body `text-base`

## Elevation & Depth

Cards elevated with subtle shadows (`shadow-elevated`); layered depth via background alternation. Header includes light border; content sections alternate between `bg-background` and `bg-muted/30` for rhythm.

## Structural Zones

| Zone    | Background          | Border             | Notes                                   |
| ------- | ------------------- | ------------------ | --------------------------------------- |
| Header  | `bg-card`           | `border-b border-border` | Navigation, logo; subtle elevation     |
| Content | `bg-background`     | —                  | Primary content area; spacious          |
| Cards   | `bg-card`           | —                  | Elevated with `shadow-elevated`        |
| Lists   | Alternating bg      | —                  | Odd rows `bg-background`, even `bg-muted/30` |
| Footer  | `bg-muted/20`       | `border-t border-border` | Copyright, secondary info              |

## Spacing & Rhythm

Spacious gutters (16–24px) between major sections; micro-spacing via Tailwind defaults. Content cards group related items with 12px padding. Lists use 8px row padding for tight, scannable density within spacious overall layout.

## Component Patterns

- Buttons: Primary (bg-primary, white text), Secondary (bg-muted, text-foreground), hover opacity transition
- Cards: Rounded-lg, bg-card, shadow-elevated, hover:shadow-lg on interactive
- Badges: Rounded-full, bg-primary/10, text-primary; accent variants available
- Forms: Input bg-muted/50 with border-border, focus:ring-primary

## Motion

- Entrance: Subtle fade-in (opacity 0→1, 300ms) for page load
- Hover: All interactive elements transition-smooth (300ms); button shadow lift on hover
- Decorative: Minimal; only micro-interactions on CTA elements

## Constraints

- No gradient backgrounds; depth via layers and shadows only
- No generic blue (#3B82F6); use institutional deep blue primary
- Space Grotesk and Figtree are required; no system font fallback override
- Maximum 2-color accent; primary + teal only
- Shadows always subtle; no glow or neon effects

## Signature Detail

Fresh teal accent paired with deep institutional blue creates modern trust — the teal prevents the design from feeling corporate-cold while the deep blue prevents it from feeling frivolous.
