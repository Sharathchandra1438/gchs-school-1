# Design Brief

## Direction

Gandhi Centenary High School institutional website — refined academic elegance with heritage dignity and premium positioning.

## Tone

Institutional confidence with warmth: deep blue authority balanced by gold accents and clean typography. Educational prestige without coldness.

## Differentiation

Glassmorphism hero and testimonial overlays + hand-tuned OKLCH palette (deep institutional blue + warm gold) create memorable, sophisticated presence distinct from generic school templates.

## Color Palette

| Token      | OKLCH          | Role                                    |
| ---------- | -------------- | --------------------------------------- |
| background | 0.98 0.008 250 | Cool off-white, heritage foundation     |
| foreground | 0.15 0.015 250 | Deep navy text, maximum readiness       |
| card       | 1.0 0.0 0      | Pure white surface                      |
| primary    | 0.35 0.18 245  | Deep institutional blue (#003B7A equiv) |
| accent     | 0.65 0.2 55    | Warm gold highlights (#D4AF37 equiv)    |
| muted      | 0.92 0.012 250 | Subtle gray, section backgrounds        |

## Typography

- Display: Lora — academic serif headings (h1–h3, hero, section leads), conveying institutional authority
- Body: General Sans — clean sans-serif for paragraphs, UI labels, navigation, ensuring modern accessibility
- Scale: hero `text-6xl md:text-7xl font-bold tracking-tight`, h2 `text-3xl md:text-4xl font-bold tracking-tight`, label `text-xs font-semibold uppercase tracking-widest`, body `text-base leading-relaxed`

## Elevation & Depth

Soft, refined shadow hierarchy: subtle shadow-card (2–4px lift) on all cards, elevated shadow (8–12px) on modals, pure glassmorphism on hero/testimonial overlays (blur 8–12px + semi-transparent white). No harsh shadows; all depths serve visual hierarchy.

## Structural Zones

| Zone      | Background  | Border              | Notes                                                 |
| --------- | ----------- | ------------------- | ----------------------------------------------------- |
| Header    | bg-card     | border-b border     | Sticky, subtle blue bottom border, clean nav layout   |
| Hero      | glass-dark  | none                | Deep blue glassmorphism overlay, centered tagline     |
| Content   | bg-background | none              | Alternates bg-background, bg-muted/20 for sections   |
| Cards     | bg-card     | border border       | 12px radius, shadow-card on default, shadow-elevated on hover |
| Footer    | bg-primary  | border-t border     | Deep blue bg with white text, social icons, links     |

## Spacing & Rhythm

Section gaps 64–80px (8rem–10rem) on desktop, 48px on mobile. Card content padding 24–32px. Micro-spacing within cards (8–16px gaps). List items 20px vertical gap. Breathing room creates premium feel without density loss.

## Component Patterns

- Buttons: primary `bg-primary text-white`, accent `bg-accent text-foreground`, secondary `border border-primary text-primary`; all with rounded-lg (12px), hover shadow-elevated + translate-y[-2px]
- Cards: rounded-lg (12px), bg-card, shadow-card, hover:shadow-elevated transition-smooth, border border-border/50
- Badges: rounded-full, bg-accent/10 text-accent, font-semibold text-xs
- Inputs: rounded-md (6px), border border-input, focus:ring-2 ring-primary, placeholder gray-400

## Motion

- Entrance: fade-in-up (0.6s ease-out) on page load and scroll-triggered on cards (staggered 100ms intervals)
- Hover: smooth color shift (0.3s), card lift (+2px translate-y), button glow effect (shadow expansion)
- Decorative: none; all animations serve functional purposes

## Constraints

- No raw hex colors or arbitrary Tailwind color classes; use semantic tokens only
- No generic purple/blue gradients; palette strictly adheres to deep blue + gold + cream
- No bouncy or playful animations; motion is smooth, professional, refined
- Glassmorphism used sparingly (hero, testimonials) to avoid visual chaos

## Signature Detail

Gold accent underline on hover for primary text links + animated underline slide-in effect creates distinctive, memorable interaction while maintaining premium aesthetic.
