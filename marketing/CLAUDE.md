# Wooders marketing: how we work

Read this before making any marketing content. It is the source of truth for how
we do it, and it changes as we learn.

## Standing rule: feedback updates this file

When the owner gives useful feedback about marketing, in the same turn:

1. Change the rule it affects below, or add one. Replace old rules, don't stack contradictions.
2. Fix any prompt in `prompts/` that breaks the new rule.
3. Add one dated line to the feedback log at the bottom.
4. Tell the owner what changed.

One-off requests ("make this one darker") change that prompt only, not the rules.

## Folder

| Path | What goes in it |
|---|---|
| `products.md` | Real products, prices, what they look like, photo links |
| `prompts/images.md` | Image prompts for Flow |
| `prompts/videos.md` | Video prompts for Flow |
| `drafts/` | Everything downloaded from Flow. Not in git |
| `approved/images/` | Images the owner approved. In git |
| `approved/videos/` | Videos the owner approved. Not in git (too large), so back them up elsewhere |
| `content-log.md` | What was made, from which prompt, where it was posted, how it did |

Add folders when we need them, and update this table.

**File names:** `<prompt id>_<product>_<ratio>_v<number>`, for example
`IMG-01_mountain-key-holder_4x5_v2.jpg`. The prompt id links a file to its prompt.

## Workflow

1. Pick a prompt, or write one with the next free id.
2. Open the product's photo link in `products.md` and save the photo.
3. In [Google Flow](https://flow.google.com), add that photo to the prompt as an ingredient, then paste the prompt.
4. Save results to `drafts/`.
5. Run the checks below. The owner approves.
6. Move the winner to `approved/` and add a line to `content-log.md`.
7. If you changed the prompt to get there, save the version that worked.

## Flow settings

Checked against Google's help page on 2026-12-26. Models change, so
[check again](https://support.google.com/flow/answer/16352836) if a name is missing.

- **Images:** Nano Banana 3. It takes up to 14 reference images.
- **Videos:** Omni Flash 1.2. Test at 360p, which costs a third of the credits of 720p, then make the final at higher quality.
- **Cheaper video:** Veo 3.1 Lite. With ingredients it only makes 8-second clips.
- Write prompts in English. Check the credit cost before generating.

| Use | Ratio |
|---|---|
| Instagram feed | 4:5 |
| Reels, TikTok, Stories | 9:16 |
| Website banner | 16:9 |

If Flow does not offer a ratio, use the nearest one and crop.

## Look

- Warm natural light from the upper left, soft shadows, visible wood grain.
- Plain walls, few props, and the product as the clear subject.
- Real, lived-in Rwandan homes. No safari, village or tourist clichés.
- No text, prices or logos added inside generated images: Flow can misspell them. Add them afterwards in an editor, using `public/images/logo.png`. Engraving or clock numbers that are part of the product stay.
- For the website, choose darker images with calm edges. The site dims photos and fades them into a dark background (see `DESIGN.md`).

## Honesty rules

- **The product must match the real one:** same shape, parts, number of hooks and shelves, colour. If Flow changes it, reject the image.
- **Always start from a real photo.** No photo means no generated image of that product.
- **Product pages use real photos.** Generated images are for social posts, banners and backgrounds.
- **Don't fake the workshop.** Show making, tools and craftspeople only with real footage from a phone.
- **No invented customers, reviews, results or discounts.** Use approved testimonials, and ask the customer before putting their words in a post.
- Don't name craftspeople until the studio supplies names.
- Don't name a wood type unless the studio confirms it.
- **Label realistic AI content** with the platform's AI label when posting. TikTok requires it; we do the same on Instagram.

## Words

- English. Warm, clear, confident. Specific details over "luxury" and "premium".
- Prices in RWF, checked against the live site on the day of posting.
- One call to action per post, normally WhatsApp. Customers can't check out on the website, so never say "buy online".
- Delivery: Rwanda-wide, standard 2 to 5 business days. Check `PRODUCT.md` before promising anything else.

## Checks before approval

- [ ] Compared side by side with the real photo: shape, parts and colour match
- [ ] Hooks, clock numbers, hands, shadows and reflections look right
- [ ] No garbled text, stray logos or other brands
- [ ] Still clear at phone size
- [ ] Video: the first 3 seconds show the product, and it makes sense with sound off
- [ ] Price and delivery claims are current
- [ ] AI label planned

## Feedback log

- 2026-12-26: Use Google Flow for images and videos, for social media and the website.
- 2026-12-26: Useful feedback must update these instructions every time.
