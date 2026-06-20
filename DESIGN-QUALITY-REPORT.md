# DESIGN-QUALITY-REPORT — مندي ومطبخ ليالي الجنوب (أبها)

## Design Read
*Reading this as: ultra-premium Aseeri southern-Saudi mandi/haashi restaurant landing page for family diners in Abha, with a warm heritage-luxury language, leaning toward native HTML/CSS/JS + El Messiri/Reem Kufi display + Tajawal body + قط عسيري (Al-Qatt Al-Asiri) geometric accents + restrained cinematic motion.*
Dials: **DESIGN_VARIANCE 7 · MOTION_INTENSITY 7 · VISUAL_DENSITY 3** (premium consumer, motion-claimed-motion-shown, airy).

## Skills invoked & how applied
| Skill | Application |
|---|---|
| `ui-ux-pro-max` (+ `search.py "saudi aseeri heritage mandi restaurant traditional luxury" --design-system`) | Returned **Trust & Authority + Feature** pattern (Hero → Features → CTA, CTA above fold) and a restaurant typography mood. I adopted the IA + accessibility checklist; **overrode** the default red/Playfair palette toward the brief's mandated Aseeri heritage system (terracotta + Aseer green + saffron gold + cream, El Messiri/Reem Kufi + Tajawal). Accent contrast verified ≥4.5:1. |
| `design-taste-frontend` | Declared the Design Read + dials first. Anti-default discipline: **avoided** the banned premium-consumer beige+brass+espresso family by anchoring on terracotta/clay + mountain green; one accent locked (clay) for CTAs; one radius system; zero em-dashes; section-layout variety (hero, trust bar, dish grid, split story, asymmetric gallery, two-col reserve, two-col location, centered final). Real curated photos used everywhere; no div-fake screenshots. |
| `emil-design-eng` | Custom easing `cubic-bezier(.16,1,.3,1)`; entrances ease-out; buttons `scale(.98)` on `:active`; press feedback <160ms; reveal transforms only (opacity/translate); springy stagger 60–120ms; reduced-motion resolves everything to final state; popover/lightbox scale-in (no `scale(0)`). |
| `high-end-visual-design` | Double-bezel feel on story media (inner gold frame), nested CTA sheen, generous `py` (clamp up to 128px), squircle radii, custom cubic-beziers only, scroll-entry on every section, GPU-only transforms, blur limited to fixed header/overlays. |

## Curation (images)
**Kept (6):** lj-3 (مضغوط+side), lj-4 (mandi chicken — hero-grade), lj-6 (حنيذ garnished), lj-7 (mظبي family spread — HERO + OG), lj-9 (sliced mandi on saffron rice), lj-10 (lamb haunch).
**Excluded (5):** lj-1 & lj-5 (exterior storefront signage), lj-2 (menu/price board), lj-8 (raw/bony trays — unappetizing), lj-11 (other-section signage). Every `<img>` references a kept file.

## Signature motion (cuisine-specific — مندي/حاشي/مضغوط)
- **Abundant warm STEAM** rising from the rice platter (layered blurred particles, drift + scale).
- **Warm oven/ember glow** breathing behind the hero.
- **Drifting embers** floating upward.
- **قط عسيري geometric band** draws on via `stroke-dashoffset` in 4 colored zigzag courses (gold base + clay/green/blue Aseeri courses) — distinct southern angle, **not** generic sadu.
- Animated SVG monogram (Aseeri hexagon motif) on the preloader + header.

## Ambient life
Pointer + scroll **parallax** on hero layers (capped ≤12px, disabled on touch & reduced-motion), breathing glow, slow ember/steam particle layers. ≤3 moving groups per viewport.

## Scroll-choreography & micro-interactions
Staggered directional springy reveals (IntersectionObserver + safety fallback); **count-up** on the 4.4 rating and 2,684 reviews; **magnetic** primary/gold buttons + sheen; dish cards lift + image parallax-zoom on hover; animated nav underlines; lightbox scale-in.

## Neutral Saudi copy
All CTAs gender-neutral: **احجز / اطلب / تواصل** — no احجزي/اطلبي/لكِ. Natural, no robotic phrasing, no hype promises.

## Full-screen mobile menu
`100vw / 100dvh` solid gradient overlay, visible **X**, staggered link reveal, body scroll lock, Esc + link-click close, `aria-modal`.

## Accessibility
Contrast ≥4.5:1 (clay/gold on dark, ink on cream verified); semantic `header/nav/main/section/footer`; h1→h2→h3 no skips; Arabic alt on every image; aria-labels on icon buttons & FABs; `:focus-visible` 3px ring; SVG icons only (no emoji as structural icons); `prefers-reduced-motion` disables steam/embers/glow/parallax and forces reveals/qatt-band to final state; form errors below fields + focus to first invalid; toast `aria-live="polite"`.

## Performance
Vanilla only; fonts via preconnect + `display=swap`; hero `fetchpriority="high"`, all other images `loading="lazy"` + `decoding="async"` + width/height (no CLS); transforms/opacity/filter only; blur restricted to fixed header & overlays; no horizontal scroll at 390px.

## SEO / head
Arabic title + description; OG (absolute image, `og:locale ar_SA`, `og:type restaurant`) + Twitter card; JSON-LD `Restaurant` with `aggregateRating 4.4/2684`, `servesCuisine "Middle Eastern"`, address(أبها/عسير), telephone, openingHours, priceRange; theme-color; favicon.svg.

## Taste test (§9)
Feels expensive & authentically southern-Saudi; convinces in 3s (heritage hero + real rating); not a free template; spacing/photos/buttons/motion cohesive. **Pass.**
