# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

**Primary: Kigali homeowners and renters** furnishing their own space. They browse mostly on a phone, on variable network quality, and decide on look, price and delivery confidence. When a design decision cannot serve everyone at once, this audience wins.

Confirmed secondary audiences, all real and none to be designed away:

- **Businesses and hospitality** — offices, hotels, restaurants, churches and schools ordering in volume or commissioning bespoke fit-outs. Higher ticket, longer conversation before purchase.
- **Diaspora buyers abroad** — Rwandans overseas buying for family or for a home in Rwanda. They cannot inspect the work in person, so pricing clarity and proof of quality carry the trust.
- **Interior designers and contractors** — trade buyers specifying pieces for client projects. They need materials, dimensions, lead times and confidence in repeat supply.

## Product Purpose

Wooders is a woodworking studio in Kigali, Rwanda, making handcrafted wooden furniture and décor for homes and businesses. The site is the studio's storefront and credibility surface: it presents the catalogue, establishes that the work is real and well made, and moves an interested visitor into a purchase conversation.

Success is a buyer who arrives unsure, gains enough confidence in the craft, the price and the delivery to act, and reaches the studio through a channel where the order can be completed.

## Positioning

Premium Rwandan craftsmanship with modern purchase confidence. The differentiator is the pairing: locally handcrafted work made in Rwanda, sold with the transparency, responsiveness and delivery communication that buyers otherwise only get from imported retail. Neither an import catalogue nor an informal workshop can truthfully claim both halves.

Committed message stack (from `Upgrades.md`, confirmed binding):

- Crafted in Rwanda
- Built for legacy
- Guided purchase support on WhatsApp

## Operating Context

- **Purchase happens on WhatsApp today.** Product pages hand off to `wa.me/250780609878` with a pre-filled message naming the product and category. This is the real conversion channel, and the site's job is to earn that message.
- **On-site checkout is committed direction, not yet the customer path.** The order backend exists (order numbers, status pipeline, tracking endpoint) and should be treated as real product direction that future work builds toward.
- **Mobile-first, on variable network quality.** Image weight, eager loading and blocking time are product concerns, not just engineering ones.
- **Delivery is Rwanda-wide**, standard 2–5 business days; time and cost vary by location and order size. Urgent orders go through WhatsApp.
- Studio contact: `woodersrwanda@gmail.com`, +250 780 609 878, Kigali, Rwanda. Instagram: [@wooders_rw](https://www.instagram.com/wooders_rw).
- Customers can submit their own testimonials, including from a printed QR code, which implies in-person moments (delivery, workshop visits) are part of the funnel.

## Capabilities and Constraints

**Built and live**

- Catalogue of products and categories published from Contentful (name, slug, description, price, image, category; hero content is also CMS-managed).
- Home surface: hero, featured collection grid, studio story, testimonials carousel, testimonial submission modal, product lightbox with navigation between products.
- Collection browse, product detail pages at `/products/[id]`, delivery information page.
- WhatsApp handoff helpers for product-specific orders and general inquiries; a persistent floating WhatsApp entry point.
- Testimonials: public submission with photo, admin approval workflow (`pending` / approved / rejected), approved items rendered server-side.
- Orders API with generated order numbers, a `pending → processing → shipped → delivered → cancelled` status pipeline, and lookup by order number.
- Admin authentication (JWT) and transactional email through Brevo.

**Technical constraints**

- Next.js 15 App Router, React 18, TypeScript, Tailwind, Radix/shadcn primitives, Framer Motion, TanStack Query. Content in Contentful; testimonials, orders and admin accounts in MongoDB via Mongoose. Deployed on Netlify. Home data revalidates every 6 hours.
- The site renders in a single light theme; `forcedTheme="light"` is set at the root even though a theme toggle component exists in the codebase. Dark mode is not a shipped capability.
- **English only.** No translation work is planned, and this is a confirmed decision rather than a deferral.
- **Prices are public, in RWF**, shown on product cards and detail pages.

**Explicitly undecided / not yet real**

- No customer-facing order or checkout UI exists yet; only the backend does. Nothing should imply a customer can complete a purchase on the site today.
- Admin order and header components exist in the codebase with no route mounted.
- The wishlist is in-memory for the session only; it does not persist across visits and is not an account feature.
- Named-artisan attribution is an aspiration in `Upgrades.md`, not confirmed content. Do not attribute work to named individuals until the studio supplies names.

## Brand Commitments

- Name: **Wooders** (full form *Wooders Rwanda*). Logo at `public/images/logo.png`.
- Voice: warm, clear, confident; specific over vague luxury language; consistent across the site, WhatsApp and order updates.
- Brand promise: handcrafted quality, transparent process, reliable delivery communication.
- `Upgrades.md` is confirmed binding for positioning, voice and product principles. `Rwanda_Product_Ideas_Growth_Playbook.md` is exploratory: its market figures, category ideas and revenue claims are not Wooders commitments and must not be presented as facts about the business.

## Evidence on Hand

- **Real customer testimonials**, submitted by customers and approved by an admin, stored in MongoDB and rendered on the home page. These are genuine and should be used rather than invented.
- **Real product photography and catalogue data** in Contentful, plus local imagery in `public/images`.
- **A live Instagram presence** at [@wooders_rw](https://www.instagram.com/wooders_rw).
- **Real contact and delivery facts**: Kigali base, Rwanda-wide delivery, 2–5 business day standard, the phone number and email above.

**Absences future work must not fabricate:** no confirmed client list, case studies, press coverage, awards, years-in-business figure, production volume, materials sourcing story, artisan names, or customer counts. The market statistics in the growth playbook describe Rwanda, not Wooders, and must never be restated as Wooders' own numbers.

## Product Principles

1. **The WhatsApp conversation is the conversion.** Every surface is measured by whether it produces a message with enough context for the studio to answer well, until on-site ordering is genuinely live.
2. **Design for a phone on a weak connection.** Mobile browsing under variable network quality is the default case, not the degraded one; media weight and interaction cost are product decisions.
3. **Make confidence visible at the moment of decision.** Price, delivery expectation, and proof that the work is real belong where the buyer decides, not only on a separate page.
4. **Local authenticity stated specifically.** "Made in Rwanda" is a fact about how the work is produced and should be expressed through concrete detail, never as generic luxury language.
5. **Serve the Kigali homeowner first, without shutting out the others.** Bespoke, trade and diaspora buyers all need a real path, but they do not get to complicate the retail browse.

## Accessibility & Inclusion

- WCAG AA contrast minimum is a confirmed requirement (`Upgrades.md`).
- Touch and desktop must both be first-class: hover-dependent behavior needs a stable equivalent on touch devices.
