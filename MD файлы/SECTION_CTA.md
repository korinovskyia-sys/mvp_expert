# SECTION: CTA — Workshop Registration (Final)

## Purpose
Final conversion block. Drives registration for the free evergreen workshop. Placed directly after **Section 06 (Audience Filter / Community Curation)**.

## Visual concept
Three-part composition: founder photo (left) → registration form (center) → students photo grid (right), connected by a visual narrative — dashed arrows and a center caption reading "YOUR COURSE KEEPS WORKING — EVEN WHILE YOU SLEEP." No dark vignette/overlay treatment on the section background itself (that earlier direction was abandoned) — instead each side visual is individually masked/faded at its own edges so it blends into the page without a hard rectangular frame.

## Layout & responsive behavior
Built as a single CSS-only responsive component with **three distinct compositions**, each fully rewritten per breakpoint (not just reflowed):

- **Desktop (>1180px):** absolute-positioned scene (`.cta__scene`, `min-height:1000px`). Speaker photo bottom-left, masked with a radial-gradient fade (no hard edges, `object-fit:contain`). Students grid top-right as an 8-cell CSS grid (2 cols × 4 rows), each cell showing a cropped slice of the group photo via `background-position`, individually rounded corners on the outer cells only. Form centered, floating above both. Dashed gold flow-arrows connect captions to the form on both sides. Center caption sits below the form.
- **Tablet (641–1180px):** dedicated grid-based composition (not a scaled-down desktop) — speaker image top-left with side caption + vertical dashed connector, form full-width below, center message, students strip below that (horizontal aspect image swaps in for the grid mosaic at this width via `.students-horizontal`).
- **Mobile (≤640px):** two-column grid — speaker image + caption side-by-side at top (image bleeds off the left edge, `aspect-ratio:1/1`, masked fade), form below, students caption + horizontal strip image at the bottom. Flow arrows and center-message are hidden at this width (`display:none`).

## Content

**Eyebrow:** `ONE EVENING. A REAL ANSWER FROM THE MARKET.` — JetBrains Mono, gold, flanked by short rules.

**H1:** `START VALIDATING` (white) / `YOUR FIRST REAL DATA.` (gold gradient span) — Inter Tight 900, uppercase.

**Subhead:** `Register for the free workshop and get a real answer from the market — before you spend months building a product no one asked for.`

**Card:**
- Live meta line: pulsing dot + `NEXT SESSION STARTS IN MM:SS` — countdown to the next quarter-hour mark (:00/:15/:30/:45), client-side JS placeholder; **must sync with the real webinar automation platform's schedule in production.**
- Sub-line: `Free. No sales pitch. A working system you can use tonight.`
- Fields: Name, Email
- Button: `Register for the workshop`
- Disclaimer: `No spam · One workshop · Unsubscribe anytime`

**Side captions (JetBrains Mono, gold-2, uppercase):**
- Left: `THE ONE WHO / CREATED THE COURSE.`
- Right: `THE ONES WHO / BOUGHT IT AND / ARE LEARNING.`
- Center (desktop/tablet only): `YOUR COURSE KEEPS WORKING / — EVEN WHILE YOU SLEEP.`

## Design tokens used in this section
`--bg:#09090a; --paper:#f3efe8; --muted:#918e86; --gold:#cda768; --gold2:#e1c083; --line:rgba(243,239,232,.12); --card:#111113;`
Confirm these resolve consistently with `DESIGN_SYSTEM.md` — the CTA section defines its own local token names (`--gold` vs the site-wide `--gold-1`, etc.); reconcile naming during integration so there's one source of truth, not two parallel token sets.

## Explicitly removed
- No fixed workshop date or platform name (evergreen funnel).
- No dark full-bleed vignette over the section background — replaced by per-image edge masking.

## Reference file
`block_cta_v5.html` — complete, production-ready reference including all three responsive compositions and the live countdown JS. Match structure, masks, and breakpoint behavior exactly; this file is the source of truth for this section's HTML/CSS.
