---
version: 1
slug: "app-page-tsx"
primary_target: "app/page.tsx"
related_targets: ["components/HomeClient.tsx","components/Header.tsx","components/Footer.tsx","components/ProductCard.tsx","components/WhatsAppFloat.tsx"]
---

Scope: the home surface (`app/page.tsx` / `HomeClient`) plus the shared chrome it renders inside — Header, Footer, WhatsAppFloat, ProductCard, and the token layer. Visitor mode: **Persuade**.

Audience: a Kigali homeowner on a mid-range phone and mobile data, arriving from Instagram or a shared link, deciding whether this studio is real and whether the work is good. Secondary: hospitality/B2B procurement, diaspora buyers, trade specifiers.

Action: open a WhatsApp conversation about a specific piece (the existing pre-filled payload carries product + category). Secondary action: browse into `/collection`.

Proof: Contentful photography, approved MongoDB testimonials, public RWF prices, Kigali base, Rwanda-wide 2–5 day delivery. PRODUCT.md's no-fabricate list binds.

Constraints: English only. WCAG AA on every pair, glass included. Mobile is tiered down, never scroll-hijacked. No video background — procedural canvas only, paused offscreen. `forcedTheme="light"` is removed.

Out of scope this pass: `/collection`, `/products/[id]`, `/delivery`, ProductLightbox, TestimonialModal, WishlistModal, admin.

## Direction contract

THESIS: The obsidian is not outer space, it is an unlit gallery at night, and each wooden piece is an artifact under a single raking light in a void with no horizon. Refuses the warm-cream craft storefront this category always ships, and equally refuses the neon Blade-Runner pastiche the palette invites.

OWN-WORLD: Blue-shifted near-black ground, never pure black. Electric nebula blue as instrument light only — rim-lights, hairline rules, focus rings, labels, scroll readout — applied to every structural element, never as a gradient blob (raise: Mondo total-ink commitment). Stark white Archivo, wide on its width axis at display, with Martian Mono for specimen labels; two families, per the binding Upgrades.md cap. Cormorant is retired. No brown, tan or cream in any UI chrome: every warm pixel comes from photography. Grain overlay and carved-wood shadows are deleted.

STORY: The visitor arrives somewhere expensive and quiet, understands within one viewport that these are handmade Rwandan wooden objects, watches pieces resolve out of the dark with prices and names attached, reads real customer proof, and leaves through WhatsApp asking about one specific piece.

FIRST VIEWPORT: Void, off-axis, no eyebrow anywhere on the surface. Display line held left at roughly two-thirds height, white, wide-tracked, carrying the Rwandan fact inside the sentence itself rather than in a label above it. One wooden specimen floats right of centre at large scale, lit from upper-left with a cold blue rim, doubling into a soft reflection on the floor beneath it (raise: cityscape reflection). A nebula-blue hairline rule runs the full width beneath the type block. Primary action sits bottom-left of that block, white on void. A thin instrument rail at the right edge carries the act position and the live piece count as mono figures — mono is reserved for measurement only: prices, counts, distances, act index.

FORM: Single fixed stage, real scroll height, scroll position driving a five-act timeline rather than moving the viewport between blocks — Arrival, Collection, Studio, Proof, Contact. Featured pieces assemble from depth at deliberately mismatched scales into a grid that snaps to whole units, where an absent catalogue reads as unfilled slots awaiting their pieces (raises: Tropicália wrong-scale, Azulejo whole-unit grid). Signature interaction: a specimen tracks the pointer on two axes, settles under its rim-light, and its mono label resolves — name, category, RWF. Direction is brief-pinned and beats the roll; grounded assignment was index 5, seed key ffdf90d4.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

- The hero asset `/images/wooders_hero.png` is a warm, brightly lit wood photograph that will fight the void. Preference is to drop the photographic hero in Act I entirely in favour of the void plus one lit specimen; the fallback is a dark grade applied in code.
- Contentful env absent yields an empty catalogue; the unfilled-slot empty state covers it.
