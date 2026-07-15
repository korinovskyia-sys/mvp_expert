# SECTION 02 — Knowledge is an Asset

## Purpose
Second block of the MVP Expert landing page, directly after the Hero. Shifts the
reader's mindset from "I monetize my time" to "I monetize my knowledge." Reads
as ONE cohesive visual unit (not stacked disconnected pieces) — a two-column
top row (headline/body + comparison cards), followed by a single unified panel
containing the proof stats and closing quote.

No implication of a free/zero-cost approach anywhere in this block — the
product uses paid advertising deliberately. No dollar-figure income promises —
this block sells risk reduction and clarity, not a payout.

Reference implementation attached: `section_02_knowledge_is_an_asset.html`
(open directly in browser). Build from this file — it is production-ready
HTML/CSS, not just a visual reference.

---

## Layout structure (top to bottom)

### 1. Eyebrow
`02 — Knowledge is an asset` — JetBrains Mono, 12px, uppercase, muted, with a
40×2px gold rule underneath.

### 2. Top row — two columns (0.85fr / 1.15fr, gap 40px, vertically centered)

**Left column — headline + body copy**
> Every day you're paid for what you know — but only **while you work.**

- "while you work." is the only gold-highlighted phrase (color, not gradient
  text — `var(--gold-light)`). Rest of headline is primary text color.
- Single `<h2>`, not a separate headline + subheadline block — this was an
  earlier iteration and made the block feel stretched. Keep it one element.

> Whether you're a salaried expert earning **$10k+** a month, a founder with a
> working system, or a specialist with years of practice — you're already paid
> for knowing more than most. There's one problem: right now, that only works
> while you're physically working.

- `$10k+` in gold accent (`var(--gold-light)`), open-ended (no upper bound —
  deliberately not a range like "$10k–50k"). Read as gross monthly income,
  standard convention for this kind of copy — no need to clarify "gross"
  in the copy itself.
- No audience-segment cards or labels — three reader types live inside the
  sentence so readers self-identify.

**Right column — comparison cards ("Right now" vs "Expert path")**

Two cards side by side with a small circular "VS" divider positioned at their
shared boundary (absolutely centered, sits on top of both borders).

*Card 1 — "Right now"* (plain card, `.compare-card.now`)
- Label: `RIGHT NOW` — muted, small
- `1,920` — large numeral (JetBrains Mono, ~36px) — **this is hours per YEAR**
  (160 hrs/mo × 12), deliberately NOT displayed as "160" to avoid colliding
  with the "160+ team members" stat already shown in the Hero section
- `HOURS` unit label below the number
- `=` sign (JetBrains Mono, muted)
- `ONE YEAR OF INCOME` — makes the equation explicit: your time literally
  equals your income, nothing more
- Divider line
- `Stop working` — text-decoration: line-through (this is the trap — you
  can't do the crossed-out thing)
- `Income stops.` — plain text below, the consequence

*Card 2 — "Expert path"* (`.compare-card.expert` — the emphasized card)
- Gold border (1.5px, `var(--gold)`), soft gold gradient fill, soft outer glow
- **This card must be visually bigger than Card 1** — more vertical padding
  (36px vs 24px), not just a different border color. It should read as the
  "correct answer" at a glance, before any text is even read.
- Label: `EXPERT PATH` — gold, bold, uppercase
- `1 EDUCATION SYSTEM` — number (28px) + label (14px bold) on one baseline
  — NOT "1 digital asset" (avoid that phrasing — the product is expertise
    packaged as a system, not a generic "digital asset")
- `=` sign
- `EXTRA INCOME` — gold, 19px, bold (this is the one gold "result" line in
  the whole block — the visual payoff)
- `ON TOP OF YOUR CURRENT WORK` — small uppercase caption
- Checklist (3 items, checkmark bullets in gold):
  - Sells around the clock — even while you work
  - No cap on how many times it sells
  - Adds to your income, doesn't replace it
- No icon/illustration inside this card (an earlier draft had a growth-chart
  icon — removed; the gold treatment alone is enough signal, an extra icon
  was redundant clutter)

### 3. Lower panel — ONE unified card (`.lower-panel`)

This is a single bordered/filled container holding BOTH the proof stats and
the closing quote, separated only by a thin internal divider — not two
separate blocks with margin between them. This is what makes the section read
as cohesive rather than three stacked, disconnected pieces.

**Proof eyebrow** (centered): `THE EXPERT PATH STARTS HERE`
- Gold, small, uppercase. This deliberately echoes "Expert path" from the
  card above — it's a narrative continuation ("here's how that path starts"),
  not a generic "what you get" label. Do NOT use a label like "Proof, not
  promises" — it reads disconnected from the rest of the block.
- Note for context: these 3 numbers (5 hypotheses / 5 creatives / 0 lessons)
  are the FIRST mention of them on the page. They reappear with more detail
  later in Section 04 (Workshop Agenda). Keep this instance short — it's a
  teaser/proof-of-path, not the full breakdown.

**Proof row** — 3 columns, each a horizontal card (icon LEFT of the text
block, not stacked above it — this keeps the row compact):
- Circular icon (40px, thin gold outline, 18px SVG icon centered inside):
  - Card 1: target/bullseye icon (concentric circles + center dot)
  - Card 2: megaphone icon
  - Card 3: camera/record icon
- Text block to the right of each icon: number (22px gold) → label (13px,
  primary) → caption (11px, muted)

| Icon | Number | Label | Caption |
|---|---|---|---|
| target | 5 | offer hypotheses | not one guess, five to test |
| megaphone | 5 | ad creatives | precise targeting, real traffic |
| camera | 0 | lessons recorded | nothing built until demand is proven |

- Columns separated by a 1px vertical border between them (not individual
  card backgrounds — they sit directly on the panel's shared background)

**Divider** — 1px horizontal line, full width, 28px margin above/below

**Closing quote** — horizontal row, NOT stacked:
- Quote mark (") sits to the LEFT, JetBrains-adjacent serif (Georgia), ~38px,
  gold, 60% opacity, `flex-shrink: 0`
- Content block to the right of the quote mark:
  > **Salary is not an asset. Expertise is.**
  > The knowledge you're already paid for can be packaged into a digital
  > product once — and generate income independent of hours worked.
- "Expertise is." highlighted gold within the title line

---

## Design tokens
- Background: `#0A0A0B`
- Card / panel fill: `#111113`
- Borders: `#232323` (default), `#2A2A2A` (soft, e.g. VS circle border)
- Primary text: `#F3EFE8`
- Secondary text: `#C9C5BA`
- Muted text: `#9A9689`
- Dim text: `#6B6860`
- Gold: `#C8A46B` / gold-light `#E4C48B`
- Headline / body: Inter Tight (400/500/700/900)
- Numerals, labels, eyebrows: JetBrains Mono
- Card radius: 16px (cards, panel), 50% (icon circles, VS circle)
- Max content width: 1160px, centered, 32px side padding (72px top/bottom on
  desktop)

## Responsive behavior (breakpoints already implemented in the reference file)
- **≤860px**: top row collapses to single column (text above comparison
  cards). Comparison cards stack vertically, VS circle becomes a static
  element between them instead of absolutely positioned. Proof row collapses
  to single column with horizontal dividers instead of vertical.
- **≤560px**: tighter section padding (56px), smaller headline (24px), tighter
  lower-panel padding.

## Explicit exclusions (do not reintroduce)
- No dollar-amount promises anywhere except the audience line ($10k+) — no
  "$500–2k" style income claims
- No audience-segment badge/tag cards — audience lives inside the paragraph
- No "0 platforms" or zero-ad-spend framing — this product uses paid ads
  deliberately
- No icon/illustration inside the "Expert path" card
- No separate subheadline block under the H1 — keep it one element
- Don't split the proof stats and closing quote into two separate
  bordered/backgrounded blocks — they must share one panel
