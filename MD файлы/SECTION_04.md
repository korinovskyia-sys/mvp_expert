# SECTION 04 — Workshop Agenda

## Context
This is block 04 of the MVP Expert landing page. It sits after the mindset-shift block and before the founder-credibility block. Its job is to make the workshop itself feel worth attending by showing the exact 5-step path taught live, before any pitch happens.

Reference implementation: `section_04_webinar_program.html` (attached). Build against the site's existing `DESIGN_SYSTEM.md` tokens — do not introduce new colors, radii, or fonts. If any value below conflicts with `DESIGN_SYSTEM.md`, `DESIGN_SYSTEM.md` wins.

## Section structure
1. Eyebrow label: `04 — WORKSHOP AGENDA`
2. Two-column header row: headline (left, ~60% width) + quote card (right, ~40% width)
3. Five-column step row, each column: number → visual placeholder (3:4 aspect ratio) → title → 3 icon+text points → thin gold underline
4. Bottom CTA bar: target icon + supporting line (left) + CTA button + caption (right)

## Copy (final, do not alter wording)

**Eyebrow:** `04 — WORKSHOP AGENDA`

**Headline:** A concrete sequence from idea to *your first demand signal.* (italicized/highlighted portion in gold gradient, same treatment as "YOU CREATE." in the hero)

**Quote card:**
> We prove, as fast as possible, that people actually want your product. Only then do we start building the full educational product.
>
> **Validate before you create.**

**Step 01 — Unpack your expertise**
- It starts with an AI interview.
- AI asks the right questions, helps you find your strengths and put your value into words.
- The result is a clear document you can actually build from.

**Step 02 — Create several offers**
- At least 4–5 offer variations.
- You test one offer hypothesis, and the market says it's not interested.
- So you need 3–4 backup offers, so a single rejection doesn't stop you.

**Step 03 — Record ad creatives**
- No studio. No film crew. No editor.
- Just your phone is enough.
- I'll show you how to turn a plain video into a polished ad with AI.

**Step 04 — Launch your first ad**
- No need to learn complex ad platforms.
- Post the creative on your existing Instagram or Facebook and boost it.
- The goal is your first real demand data.

**Step 05 — Land the traffic**
- Your first traffic needs somewhere to go.
- Test it against: a free product, a paid mini-product, a workshop, a consultation, or another simple MVP funnel.
- We'll focus on running a free workshop.

**CTA bar:**
- Supporting line: The core idea behind MVP Expert — **validate demand first**, create second. (bold portion in gold)
- Button: `Register for the free workshop →`
- Caption below button: `Limited seats available`

## Component notes

- **Step visuals**: real images now in place, stored in `/images`, at a fixed 3:4 aspect ratio on desktop/tablet using `aspect-ratio: 3/4` (not a fixed pixel height — must scale with column width), switching to 16:9 on mobile (≤720px). `object-fit: cover` and `overflow: hidden` handle the crop. Steps 01, 03, 04 and 05 use `<picture>` for art direction: a tighter portrait crop on desktop, a wider/less-cropped original on mobile, so the 16:9 mobile box doesn't over-zoom into a tall source image.
  - Step 01 → desktop `images/step-01-unpack-expertise.png` (tight 3:4 crop) / mobile `images/step-01-unpack-expertise-full.png` (full square original)
  - Step 02 → `images/step-02-create-offers.png` (single square image, same on all breakpoints — no separate mobile crop exists yet, crop is moderate so left as-is)
  - Step 03 → desktop `images/step-03-record-creatives-portrait34.png` / mobile `images/step-03-record-creatives-horizontal.png`
  - Step 04 → desktop `images/step-04-launch-ad-portrait34.png` / mobile `images/step-04-launch-ad.png` (square original)
  - Step 05 → desktop `images/step-05-land-traffic-portrait34.png` / mobile `images/step-05-land-traffic.png` (near-native 16:9 original)
  - Older spare crops (`-square.png`, `-base.png`, `-vertical.png` for step 03) remain in `/images`, unused.
- **Icons**: inline SVG, 20×20, stroke-based, colored with the gold accent token, `stroke-width: 1.5`. No external icon font dependency.
- **Numbers** (01–05): JetBrains Mono, bold, gold, large (38px desktop) — this is a numbered sequence because the steps are literally ordered, so the numbering is meaningful, not decorative.
- **Underline**: 40px × 2px gold bar under each column, purely a rhythm/closure device — no functional meaning, can be removed if it reads as clutter once real visuals are in.
- **CTA button**: same gold-gradient treatment as the primary CTA used elsewhere on the page (reuse existing button component/class if one already exists site-wide — do not create a second gold-gradient button style).

## Responsive behavior
- **Desktop (>1100px)**: 5 columns in a row, header row stays two-column (headline + quote side by side)
- **Tablet (720–1100px)**: steps wrap to 3 columns, header row stacks to single column (headline full width, quote card below)
- **Mobile (<720px)**: steps stack to 1 column, visual placeholder switches to 16:9 aspect ratio (3:4 gets too tall in a single column), CTA bar stacks vertically with full-width button

## What NOT to change
- Do not alter any other section, its JS, or shared layout wrappers.
- Do not introduce a new button/card component if an equivalent already exists — extend/reuse.
- Preserve existing scroll animations / intersection-observer reveal patterns already used elsewhere on the page, if any — apply the same reveal treatment to this section's columns for consistency, don't invent a new animation style.

## Acceptance check
- [ ] Copy matches word-for-word above (English, "workshop" not "webinar" anywhere)
- [ ] 5 columns → 3 → 1 breakpoints behave as specified
- [ ] Step visual cards are 3:4 on desktop/tablet, 16:9 on mobile
- [ ] No new colors/fonts/radii outside `DESIGN_SYSTEM.md`
- [ ] CTA button reuses the site's existing primary button style
