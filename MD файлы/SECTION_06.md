# SECTION 06 — Community / Audience Filter

## Purpose
Reframes the classic "who this is for" audience filter as a founder-curated
community of practicing experts. No binary "fits you / doesn't fit you"
checklist — instead: a full-bleed photo hero establishing the circle,
three archetype cards proving the range of people already in it, and a
closing CTA into the free workshop.

## Structure (single visual block, not two stacked sections)

1. **Hero (full-bleed, breaks the site's normal max-width container)**
   - Background: group photo, full viewport width, no border-radius
   - Dark gradient overlay (left-to-right + bottom) for text legibility
   - Left, over the photo: eyebrow, H1, divider rule, 2-line intro
   - Right, over the photo: small ornament copy ("REAL CONNECTIONS. REAL
     GROWTH."), cursive signature line ("Experts Build Experts"), vertical
     label ("EXPERTS COMMUNITY"), asterisk mark
   - No CTA button in the hero itself

2. **Transition heading** — single line, centered, full width, sits tight
   between the hero photo and the cards (no large gap — reads as one
   continuous block, not two separate sections)

3. **Three cards** (equal width, order matters — see below)
   - Each card: photo occupies the right ~60–65% of the card, cropped/faded
     into the card's dark background via a soft left-edge mask (not a hard
     rectangle, not a diagonal cut) — right edge of the photo is always
     fully visible/unmasked
   - Text sits on the left ~55–60%, directly on the card's plain dark
     background — **no gradient backdrop, no darkening plate behind the
     text**. Text may extend slightly toward the photo's faded zone if a
     line runs long.
   - Card anatomy: small eyebrow (archetype label) → bold 2-line headline →
     2–3 short proof lines separated by thin hairline rules

4. **Closing**
   - One-line closing statement (bold/accent color)
   - CTA button directly beneath it, styled to match the site's primary
     button (solid gold gradient fill, JetBrains Mono uppercase label,
     rounded-rect — not a pill, arrow on the right)

## Copy — EN (final, for the live site)

**Eyebrow:** PROFESSIONAL CIRCLE

**H1:**
Only practicing
experts
**gather here.** *(accent = gold gradient)*

**Intro:**
We deliberately build a circle of people who've already made it in their field.
The real value comes from talking to people who speak your professional language.

**Transition heading:** IN THIS CIRCLE, YOU'LL FIND:

**Card 1 — Business Owner**
Headline: Earned Expertise
- You know where the real profit is — and where it leaks.
- Which mistakes kill beginners.
- This is experience that's earned, not learned.

**Card 2 — Practicing Specialist**
Headline: Practitioner, Not Theorist
- 5+ years in your niche.
- You're already earning $10k+ a month from your expertise.
- You have real clients and real results.

**Card 3 — Team Lead**
Headline: Player-Coach
- You've managed projects, people, or companies.
- Teaching is a 2-5x on your existing income — not a replacement for your main work.

**Closing statement:**
You already have the expertise. We'll help you turn it into a product.

**CTA button:**
Register for the workshop and build your product in one evening →

## Design tokens used (from DESIGN_SYSTEM.md)
- Background: `#0A0A0B` / Text: `#F3EFE8` / Gold: `#C8A46B` → `#E4C48B`
- Headlines: Inter Tight 900, uppercase
- Body: Inter 400/500
- Labels/eyebrows: JetBrains Mono
- Card radius: 24px (hero itself is edge-to-edge, no radius — intentional
  break from the site's usual contained-card pattern)

## Image assets
- `community-hero.jpg` — hero background, full-bleed
- `specialist.jpg`, `business-owner.jpg`, `team-lead.jpg` — card photos
- All photos are cropped with a CSS mask (soft linear fade on the left
  edge only), not hard rectangles

## Notes for implementation
- The hero intentionally breaks the site's normal `max-width: 1440px`
  container (full 100vw bleed) — this is deliberate, do not constrain it
  to match other sections.
- Do not add a dark backdrop/gradient plate behind card text — the photo
  mask alone should provide enough contrast.
- CTA button link is a placeholder (`href="#"`) — wire up to the real
  workshop registration anchor/form when integrating.
