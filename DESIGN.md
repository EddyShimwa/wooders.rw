---
name: Wooders Rwanda
description: An unlit gallery at night, where every wooden piece is an artifact under a single warm raking light.
colors:
  void: "hsl(24 22% 5%)"
  void-raised: "hsl(24 18% 8%)"
  void-plinth: "hsl(24 16% 11%)"
  nebula: "hsl(34 70% 58%)"
  nebula-deep: "hsl(26 55% 42%)"
  nebula-dim: "hsl(28 30% 28%)"
  ink: "hsl(0 0% 100%)"
  ink-soft: "hsl(32 18% 76%)"
  ink-faint: "hsl(28 12% 58%)"
  border: "hsl(28 20% 18%)"
  surface-secondary: "hsl(24 16% 15%)"
  surface-muted: "hsl(24 16% 13%)"
  destructive: "hsl(2 76% 58%)"
  rule: "hsl(34 50% 58% / 0.22)"
  rule-strong: "hsl(34 70% 60% / 0.45)"
typography:
  display:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(2.6rem, 6vw, 5.2rem)"
    fontWeight: 600
    lineHeight: 0.92
    letterSpacing: "-0.045em"
    fontVariation: "'wdth' 112"
  headline:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "clamp(1.875rem, 4vw, 3rem)"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.04em"
    fontVariation: "'wdth' 112"
  title:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.01em"
  body:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
    letterSpacing: "normal"
  label:
    fontFamily: "Archivo, ui-sans-serif, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: "-0.01em"
  instrument:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.625rem"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "normal"
    fontFeature: "'tnum' 1"
rounded:
  none: "0"
  sm: "calc(0.25rem - 4px)"
  md: "calc(0.25rem - 2px)"
  lg: "0.25rem"
  full: "9999px"
spacing:
  gutter: "1.5rem"
  gutter-lg: "2.5rem"
  card-meta: "0.75rem"
  panel: "1.75rem"
  panel-lg: "2.5rem"
  act: "7rem"
  act-lg: "10rem"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.void}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 2rem"
    height: "3rem"
  button-primary-hover:
    backgroundColor: "{colors.nebula}"
    textColor: "{colors.void}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0 1.75rem"
    height: "3rem"
  button-ghost-hover:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  button-icon:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    size: "2.5rem"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
    padding: "0.25rem 0"
  nav-link-active:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
  card-specimen:
    backgroundColor: "{colors.void-raised}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0"
  card-vitrine:
    backgroundColor: "{colors.void-plinth}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "1.75rem"
  chip-instrument:
    backgroundColor: "transparent"
    textColor: "{colors.ink-faint}"
    typography: "{typography.instrument}"
    rounded: "{rounded.none}"
    padding: "0"
  slot-empty:
    backgroundColor: "transparent"
    textColor: "{colors.ink-faint}"
    typography: "{typography.instrument}"
    rounded: "{rounded.none}"
    padding: "1rem"
---

# Design System: Wooders Rwanda

## Overview

**Creative North Star: "The Unlit Gallery"**

The site is an unlit gallery at night. The ground is walnut-shifted near-black and never pure black; there is no horizon, no floor line, no room. Each wooden piece hangs in that dark as an artifact under a single warm raking light from the upper left, doubled into a soft reflection so it stands on something rather than floating. The whole palette is drawn from the wood itself.

Everything that is not a photograph is instrument light. Teak light is not decoration and never a mood gradient: it is the colour of the rules, the rim on a lit edge, the focus ring, the scroll readout, the act index, the price. Type is stark white Archivo, driven wide on its width axis at display size, with Martian Mono reserved for figures. This world deliberately refuses the warm-cream craft storefront the furniture category defaults to, by keeping the ground dark and the teak strictly instrumental — the accent is instrumentation, not atmosphere.

Density is low and confident. Sections breathe at 7–10rem of vertical air, corners are effectively square (4px), and there is no ornament anywhere: no grain overlay, no carved-wood shadow, no glow for its own sake. The build's one structural signature is the five-act scroll stage — Arrival, Collection, Studio, Proof, Contact — which on a capable desktop pins the opening viewport and lets pieces assemble out of depth, and on a phone becomes an ordinary vertical document in the same world.

**Key Characteristics:**
- Walnut-shifted near-black ground, layered in three steps, never pure black
- One accent hue used only as instrument light, never as fill or gradient blob
- Two type families only: Archivo everywhere, Martian Mono for measurement
- All warmth is photographic; UI chrome carries no warm pixel
- Square-cornered, hairline-ruled, shadow-only-where-real depth
- Motion tiers down by device capability rather than being removed

## Colors

A warm, wood-derived palette with exactly one accent: the ground is three steps of walnut near-black and the light is one teak tone. No blue anywhere in the UI chrome.

### Primary
- **Teak Light** (`{colors.nebula}`): The instrument light. Hairline rules under headings, the warm rim along a specimen's lit edge, focus rings, caret, selection, the active act marker and its 32px tick, star ratings, studio-fact icons at 70% opacity, the hover state of the primary button, and prices set in mono. It appears as line, rim and figure — never as an area fill behind content.
- **Nebula Deep** (`{colors.nebula-deep}`): The darker step of the accent, held for pressed and low-emphasis instrument states.
- **Nebula Dim** (`{colors.nebula-dim}`): The desaturated step, used for browser chrome the site does not draw — scrollbar thumb colour and the CSS `scrollbar-color` thumb.

### Neutral
- **Void** (`{colors.void}`): The ground of the entire site and the `html` background, so nothing ever flashes white. Also the text colour on the white primary button.
- **Void Raised** (`{colors.void-raised}`): The frame a photograph sits in — the specimen card's image well before the image loads, the mobile nav drawer, and skeleton placeholders.
- **Void Plinth** (`{colors.void-plinth}`): The highest ground step, reserved for popovers and the vitrine's tonal family.
- **Ink** (`{colors.ink}`): Pure white. Display and headline type, active nav items, product names, and the fill of the primary button.
- **Ink Soft** (`{colors.ink-soft}`): Body copy, testimonials, footer links, secondary buttons. Tinted from the ground's hue (32°) so it reads warm, never gray.
- **Ink Faint** (`{colors.ink-faint}`): Captions, categories, copyright, piece counts, empty-slot labels.
- **Border** (`{colors.border}`): Every hairline in the interface — card meta rules, the header's scrolled edge, list dividers, icon-button outlines, dashed empty-slot frames at 70% opacity.

### Named Rules

**The Photographic Warmth Rule.** Every warm pixel on this site comes from photography. No brown, tan, amber or cream appears in UI chrome — not in a border, not in a hover, not in a badge, not in an illustration. The only sanctioned exception is the brand logo at `/images/logo.png`, which carries its gold mark unaltered because it is a fixed identity asset.

**The Instrument Light Rule.** Teak light is applied as line, rim, ring or figure. It is never an area fill behind content and never a gradient blob. The two soft radial blooms in the fixed backdrop are the light *source* at 10–16% opacity behind everything, not an accent surface.

**The Never-Pure-Black Rule.** No `#000` and no neutral gray. Ground steps carry 16–22% saturation at 24°; secondary text carries 12–18% at 28–32°. A value with zero saturation does not belong in this palette.

## Typography

**Display Font:** Archivo (variable, `wdth` axis, with `ui-sans-serif` fallback)
**Body Font:** Archivo (same family, default width)
**Label/Mono Font:** Martian Mono (weights 300/400/500, with `ui-monospace` fallback)

**Character:** Archivo at `wdth` 112 is broad, flat-sided and architectural — it reads as signage in a gallery rather than as a brand wordmark. Martian Mono is narrow, cold and mechanical, and appears only where something is being counted. The contrast between the two is a contrast of *function*, not of flavour.

### Hierarchy
- **Display** (600, 2.6rem → 5.2rem, line-height 0.92, tracking -0.045em, `wdth` 112): The act headline. Held left, off-axis, at roughly two-thirds viewport height in Act I. Applied through the `.font-display` utility, never by size alone.
- **Headline** (600, 1.875rem → 3rem, tracking -0.04em, balanced wrap): Act titles in Acts II–V. Same display utility at a smaller step.
- **Title** (600, 1rem): Studio-fact terms and panel sub-headings.
- **Body** (400, 1rem → 1.125rem, leading-relaxed): All prose, capped at 54–60ch (`max-w-[54ch]` through `max-w-[60ch]`) so a line never runs the full gutter.
- **Label** (500, 0.8125rem, tracking -0.01em): Nav items, buttons, inline links. Sentence case.
- **Instrument** (400, 0.625–0.75rem, tabular): Prices, the padded piece count, act names in the rail, slot numbers, the phone number, the copyright year.

### Named Rules

**The Two Families Rule.** Archivo and Martian Mono, and nothing else. This cap is binding and inherited from `Upgrades.md`. Cormorant and every serif are retired from this world; a third family is a system change, not a styling choice.

**The Mono Is Measurement Rule.** Martian Mono is reserved for figures that are literally being measured or counted: RWF prices, piece and slot counts, the act index, the phone number, the year. It is never a "technical" costume for a heading, a button, a tagline or a body paragraph. If the text is not a measurement, it is Archivo.

**The Sentence-in-Itself Rule.** A display line carries its own qualification inside the sentence. There is no eyebrow, kicker or all-caps label above any heading anywhere in this world.

**The Tabular Figures Rule.** Any element carrying a figure gets tabular numerals — via `.tabular`, `.font-instrument`, `<time>`, or `[data-figure]`. Columns of prices align, always.

## Layout

A centered container (max 1440px at 2xl) with a 1.5rem gutter, widened to 2.5rem at large breakpoints (`px-6 lg:px-10`). Content sits on a 12-column grid at desktop that collapses to 6 columns on small screens; asymmetric splits (7/5, 5/6 with a column-7 start) are the norm and a perfectly symmetric two-up is rare.

Vertical rhythm is act-scale: sections run `py-28` (7rem) on mobile and `py-40` (10rem) at large, with 3.5rem between an act's heading block and its content. Internal spacing steps are tight by comparison — 0.75rem between a card's image and its meta line, 1.75rem inside a vitrine panel on mobile, up to 5rem at large.

The featured grid deliberately mismatches scales. A fixed 12-entry plan assigns each slot its own column span and aspect ratio (16/11, 4/5, 3/4, 1/1, 5/4, 16/10, 4/3), so the grid snaps to whole column units while the pieces inside it refuse to agree on size. Slots repeat the plan modulo its length, so any catalogue length stays composed.

Responsive behaviour is a capability tier, not a breakpoint list. Desktop, four or more logical cores, and no reduced-motion preference gets the pinned five-act stage plus the animated star canvas. Phones, low-core devices, and reduced-motion get the same palette and the same composition as an ordinary scrolling document with a single static painted star field. The instrument rail only appears above 1620px. Nothing is ever scroll-hijacked on a phone.

### Named Rules

**The Whole-Unit Grid Rule.** Pieces may disagree on aspect ratio; they may never disagree with the column grid. Every span is a whole number of the 6/12 columns.

**The Tiering Gate Rule.** Motion is gated on `!isMobile && !reduceMotion && hardwareConcurrency >= 4`. The fallback is never a degraded page — it is the same world with the stage flattened.

## Elevation & Depth

Depth is real and comes from two places: tonal layering of the three ground steps, and a single warm light source in the upper left that casts downward-offset, heavily blurred shadows. Photographs additionally recede into the ground through a radial edge falloff, so nothing ever ends in a hard bright edge against the void.

### Shadow Vocabulary
- **Lift 1** (`box-shadow: 0 2px 6px -1px hsl(20 30% 2% / 0.7)`): A specimen card at rest. Just enough to separate the frame from the ground.
- **Lift 2** (`box-shadow: 0 18px 40px -12px hsl(20 30% 2% / 0.85)`): Card on hover, the vitrine panel, the floating WhatsApp entry point.
- **Lift 3** (`box-shadow: 0 40px 90px -24px hsl(20 30% 2% / 0.9)`): The single hero specimen only. One element per viewport earns this.

### Named Rules

**The Real Offset Rule.** Every shadow in this system carries both a Y offset and a blur radius. A zero-offset shadow is a halo, not light, and has no place in a world with a named light source.

**The Warm Shadow Rule.** Shadows are tinted `hsl(20 30% 2%)` — darker and warmer than the ground itself — never neutral black at an opacity.

**The Falloff Rule.** Bright lifestyle photography does not sit *on* the void; it emerges *from* it. Every product image carries `brightness(0.82–0.86) contrast(1.05–1.06) saturate(0.94–0.95)` plus a radial overlay fading to `hsl(24 22% 5% / 0.9–0.92)` at the corners. On hover the card returns to full brightness — the piece lights up, the frame does not.

## Shapes

Corners are effectively square: the radius token is 0.25rem and is applied only where a shadcn primitive asks for it. Every hand-built surface in this world — cards, buttons, panels, drawers, icon buttons, the vitrine — is a hard rectangle. The only true circles are avatar placeholders and the backdrop's light blooms.

Structure is drawn with hairlines, not with boxes. A 1px `{colors.border}` rule separates a card's image from its name and price, divides the studio spec rail, edges the scrolled header, and outlines icon buttons. The signature line is the **nebula rule**: a 1px horizontal gradient running from `hsl(34 70% 60% / 0.55)` at the left to transparent by 55%, sitting under each act's heading block. It reads as a measuring edge, not as a divider.

Unfilled state is drawn, not apologised for: an absent photograph or an empty catalogue renders as a dashed 1px frame at 70% border opacity with a mono label pinned to its lower-left corner.

## Components

### Buttons
- **Shape:** Hard rectangle (0 radius), 3rem tall (2.75rem for compact placements).
- **Primary:** Pure white fill, void text, 2rem horizontal padding, 13px semibold with tight tracking. On hover the fill becomes teak over 500ms — the button turns into instrument light.
- **Ghost / Secondary:** Transparent with a 1px border hairline and soft-ink text. On hover the border becomes nebula and the text goes pure white.
- **Icon:** 2.5rem square, 1px border, transparent. Hover shifts the border to nebula. Icons are line SVGs at 14–16px.
- **Focus:** Global 2px nebula outline at 3px offset with a 2px radius — never removed, never replaced per-component.
- **Motion:** Colour transitions at 500ms; arrow glyphs translate 2px up and right on `ease-settle`.

### Cards / Containers
- **Specimen card:** The image well is a hard rectangle on void-raised carrying lift-1, rising to lift-2 on hover over 700ms. The photograph scales to 1.04 and returns to full brightness over 1000ms; a nebula rim (a 20% br-gradient in `mix-blend-screen` plus a 30% inset ring) fades in over the same beat. Below the well, a 1px border rule separates a 12px meta line — name left in white 14px, price right in mono 11px soft ink — with the category in 12px faint ink under it. The name turns nebula on hover.
- **Wishlist control:** 2.25rem square, bordered, `bg-void/70` with backdrop blur, pinned 12px from the card's top-right. Hidden until hover on desktop, permanently visible on touch, and revealed by keyboard focus.
- **Vitrine panel:** `.vitrine` — `hsl(24 18% 9% / 0.82)` behind a 20px blur at 1.1 saturation, a 1px nebula border at 16% opacity, and lift-2. Used for the contact panel and testimonial figures.

### Navigation
- **Header:** Fixed, 4rem tall (5rem at large), transparent with a transparent bottom border at the top of the home page; past 24px of scroll it becomes `bg-void/80` with an `xl` backdrop blur and a visible border. The logo is the only warm element permitted.
- **Nav items:** 13px medium, soft ink, pure white when active. The active indicator is a 1px nebula underline that grows from 0 to full width on `ease-settle`.
- **Mobile drawer:** Slides in from the right to 82% width (max 24rem) on void-raised with a left border, over an 80%-opacity blurred void scrim. Items are 18px, divided by border hairlines; the WhatsApp action is pinned to the bottom.
- **Instrument rail:** Fixed to the right edge, vertically centred, visible only above 1620px. Five rows, one per act; the active row shows its name in 10px mono nebula beside a 2rem nebula tick, while inactive rows collapse to a 0.75rem faint tick with the label at zero opacity. Below a border rule, the live piece count renders as a zero-padded mono figure.

### The Five-Act Stage
Scroll position drives a five-act sequence — Arrival, Collection, Studio, Proof, Contact — rather than moving the viewport between unrelated blocks. On the capable tier, Act I occupies 190vh of real scroll height with a sticky full-viewport frame: the type block translates to -55% and fades out by 72% progress while the specimen translates to -22% and scales to 1.12. In Act II each piece assembles from its own distance (`z` from -420px minus 30px per index, `y` from 70px, opacity from 0) on a spring-damped scroll value, staggered by index modulo 4. Off the capable tier all of this becomes `whileInView` fades of 0.7s with a 60ms stagger. An IntersectionObserver with -45%/-45% root margins owns the act index independently of the transforms.

### The Lit Specimen
The hero artifact: a 4/5 frame on void-raised carrying lift-3, its photograph graded down and radially faded into the ground, wearing a nebula gradient in screen blend plus a 25% inset ring. On the capable tier it tracks the pointer on two axes through a 1200px perspective — ±7° on X, ±10° on Y, spring-damped at stiffness 110 / damping 18 — and settles back to zero on pointer leave. Directly beneath it, `.specimen-reflection` repeats the image flipped on Y, masked to 42% opacity fading to transparent by 62%, blurred 2px, desaturated to 0.7 and dimmed to 0.55. Its meta line names the piece in white and prices it in mono nebula.

### Empty States
- **No photograph:** a dashed frame with "Photograph pending" in 10px mono faint ink, lower-left.
- **No catalogue:** six dashed slots following the same mismatched scale plan, labelled `Slot 01`–`Slot 06` in mono, followed by a plain-language line and a primary button into WhatsApp.
- **No testimonials:** a dashed panel with a white 16px line and a soft-ink explanation, no illustration.
- **Loading testimonials:** three 14rem pulse blocks on void-raised with a border.

### Browser Surfaces
The parts the build does not draw still carry the world: selection is nebula at 85% with void text; the caret in every input is nebula; the scrollbar is 10px with a `hsl(28 20% 20%)` thumb on a void track, 3px void border for inset, fully rounded, going nebula-dim on hover; `color-scheme` and `accent-color` are set at the root; links carry a 1px underline at 0.25em offset; and the document theme colour is the void itself so mobile browser chrome matches.

## Do's and Don'ts

### Do:
- **Do** let all warmth come from photography; keep every UI surface on the void/nebula/ink axis.
- **Do** apply teak light as line, rim, ring or figure — hairline rules, focus rings, active ticks, prices.
- **Do** use `.font-display` for display and act headings so the `wdth` 112 width axis is actually driven; a font-size change alone is not the display voice.
- **Do** reserve Martian Mono for measurements: prices, counts, act index, phone number, year.
- **Do** keep `.vitrine` glass over the void only, with its opaque `0.82` floor intact so white type holds AA.
- **Do** grade photography down (brightness ~0.82–0.86, contrast ~1.05) and fade its edges radially into the ground.
- **Do** give every shadow a real Y offset and blur, tinted `hsl(20 30% 2%)`.
- **Do** transition state on `ease-settle` (`cubic-bezier(0.16, 1, 0.3, 1)`) at 500–1000ms; fast departure, long settle.
- **Do** ship a hover-free equivalent for every hover behaviour — wishlist controls stay visible on touch and respond to keyboard focus.
- **Do** tier motion on capability and let the fallback be the same world flattened, never a lesser one.
- **Do** draw absent content as an unfilled dashed slot with a mono label.

### Don't:
- **Don't** place an eyebrow, kicker or all-caps label above any heading. This is absolute in this world; the display line carries its own qualification.
- **Don't** introduce gradient text anywhere.
- **Don't** put brown, tan, amber or cream into UI chrome. The brand logo is the single sanctioned warm asset.
- **Don't** use the stock light-gray image placeholder; it glares against the void.
- **Don't** let `.vitrine` glass sit over a photograph, and don't lower its background opacity.
- **Don't** fill an area with teak light or paint a nebula gradient blob as decoration.
- **Don't** add a third type family, and don't set body copy, headings or buttons in mono for a "technical" look.
- **Don't** ship a zero-offset shadow, a neutral-black shadow, or a pure `#000` / zero-saturation gray.
- **Don't** scroll-hijack or pin the stage on phones, low-core devices, or under reduced-motion.
- **Don't** remove or restyle the global focus ring per component.

<!--
Scope boundary, recorded as fact, not as system:
`/collection`, `/products/[id]`, `/delivery`, ProductLightbox, TestimonialModal, WishlistModal and
TestimonialForm still carry the previous wood-toned, serif, heavily-rounded world and are NOT part of
this system yet. Their `wood-*` colour classes no longer resolve to anything in tailwind.config.ts.
`components/Hero.tsx` is dead code from that world and is not imported anywhere.
None of the above is documented above as a rule; this system describes the shipped home surface,
its shared chrome, and the token layer.
-->
