# Design Brief: Research Publisher Details

## Overview
Professional academic publication management system with clean card-based interface, strong hierarchy, and purposeful interactions. Designed for institutional research tracking with emphasis on data clarity and trustworthiness.

## Design Direction
**Tone**: Professional, refined, trustworthy — befitting academic institutions  
**Aesthetic**: Clean card-based with subtle elevation, minimal decoration, focus on content hierarchy  
**Differentiation**: Strong blue accent system, publication type iconography, smooth interaction feedback

## Color Palette

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Primary | `0.54 0.12 250` (Professional Blue) | `0.72 0.1 250` | CTAs, active states, primary navigation |
| Secondary | `0.72 0.09 200` (Teal) | `0.68 0.12 180` | Interactive highlights, badges |
| Accent | `0.6 0.16 180` (Cyan) | `0.68 0.14 180` | Emphasis, hover states, focus rings |
| Foreground | `0.2 0 0` (Dark) | `0.95 0 0` (White) | Text, primary content |
| Background | `0.98 0 0` (Off-white) | `0.12 0 0` (Deep Dark) | Page background |
| Card | `1.0 0 0` (White) | `0.16 0.01 250` (Dark Blue) | Content containers |
| Muted | `0.92 0 0` (Light Grey) | `0.25 0 0` (Dark Grey) | Secondary text, disabled states |
| Destructive | `0.58 0.18 25` (Red) | `0.68 0.16 25` | Delete actions, error states |
| Border | `0.94 0 0` (Light Grey) | `0.25 0.01 250` | Borders, dividers |

## Typography

| Layer | Font | Size | Weight | Usage |
|-------|------|------|--------|-------|
| Display | Figtree | 32px–48px | 700 | Page titles, dashboard headlines |
| Body | DM Sans | 14px–16px | 400–600 | Form labels, content, data |
| Mono | Geist Mono | 12px–14px | 400 | Code, IDs, technical details |

## Structural Zones

| Zone | Treatment | Details |
|------|-----------|---------|
| Header/Nav | `bg-card shadow-sm border-b` | Professional blue accent, white background (light) or dark blue (dark) |
| Main Content | `bg-background` | Off-white (light) or deep dark (dark); scrollable |
| Cards | `bg-card rounded-lg shadow-md` | Elevated containers with hover shadow lift |
| Footer | `bg-muted/20 border-t` | Subtle background, neutral text |

## Component Patterns

- **Buttons**: Primary (solid blue), Secondary (teal), Destructive (red) with scale-down on active
- **Cards**: Border-radius 8px, shadow-md with transition to shadow-lg on hover
- **Form Inputs**: Border + ring focus state, placeholder muted text
- **Badges**: Accent color with 10% opacity background
- **Icons**: Publication type icons (Journal, Conference, Book) in primary or accent color

## Motion & Interaction

| Animation | Timing | Use |
|-----------|--------|-----|
| transition-smooth | 0.3s cubic-bezier(0.4,0,0.2,1) | All interactive elements |
| fade-in | 0.3s ease-out | Content entry |
| slide-up | 0.3s ease-out | Form submission feedback |
| pulse-subtle | 2s infinite | Loading states |

## Constraints & Anti-patterns

- No gradients on primary surfaces; use opacity for depth
- No decorative blur or glassmorphism
- Card shadows: professional grey, not colored glows
- Form fields: clean borders, no rounded pill shapes
- No rainbow palettes; blue primary + teal/cyan accents only

## Responsive Breakpoints

- **Mobile**: Cards stack, full-width inputs, bottom navigation
- **Tablet** (md): 2-column layouts, sidebar optional
- **Desktop** (lg): 3+ column grids, persistent sidebar navigation

## Signature Details

1. **Publication Type Icons**: Distinctive iconography (📄 Journal, 🎤 Conference, 📖 Book, 📕 Book Chapter)
2. **Smooth Card Elevation**: Shadow transitions on hover create tactile feedback
3. **Blue Accent Consistency**: Primary blue used throughout hierarchy, reinforcing academic professionalism
4. **Form Clarity**: Clear label hierarchy, input fields with focus ring on blue accent color

## Accessibility

- Contrast: AA+ on all text (foreground on background ≥0.7 lightness delta)
- Focus states: 2px ring on blue accent color
- Motion: Respects prefers-reduced-motion; pulse animations optional
- Touch targets: Minimum 44px height for buttons and interactive elements
