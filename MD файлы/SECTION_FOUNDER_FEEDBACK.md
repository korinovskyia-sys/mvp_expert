# Section: Founder Feedback

## Purpose
Key product differentiator for MVP Expert. Establishes that feedback on a
participant's launch comes personally from the founder — not a community,
not AI, not generic support. Also carries the founder's credibility stats,
which were moved here from the Hero section (they had no supporting context
there).

## Position in page
Insert **after the Author/Founder section**, before the Bonus section.
(If the Author section still exists separately, flag for review — there is
content overlap: both show a founder photo + the same three stats. Either
merge them into one section, or keep this section focused only on the
Founder Feedback offer and let Author carry the "who I am" bio. Do not
duplicate the stats row in both sections.)

Also remove the `founder-bar` stats block from the Hero section
(`.founder-bar` — the "6 / 2 / 160+" row under the trusted-bar) since it now
lives here with proper context.

## Visual reference
`block_founder_feedback_v5.html` — use as the exact visual/structural
reference. Dark theme, matches `DESIGN_SYSTEM.md` tokens (`--h-bg`,
`--h-text`, `--h-accent`, Inter Tight / Inter / JetBrains Mono).

## Assets needed
- Founder photo → save as `assets/founder-photo.jpg`
  (studio headshot, light background, portrait crop — already selected by
  Alex; ask him for the final file if not already in the repo).

## Content (final copy — do not alter)

**Eyebrow:** `Founder Feedback`

**Photo tag (overlay, bottom-left of photo):**
- Name: `Alex Korinovskyi`
- Role: `Founder, MVP Expert`

**About label (above headline):**
`Alex Korinovskyi — Founder`

**Headline:**
`Get Founder Feedback on your actual launch.`
(“Founder Feedback” rendered in gold gradient, matching `.sff-accent` /
the site's established gold-gradient text treatment used on other headlines.)

**Body copy:**
`Send your product and your questions. Get back a personal review — your offer assessed, your questions answered, your next steps defined.`
(The bolded fragment — “your offer assessed, your questions answered, your
next steps defined” — should render in full-strength text color, not muted,
per `.sff-body b`.)

**Stats row (3 items, horizontal, divider between each):**
| Number | Label |
|---|---|
| `6` | Years building ed-products |
| `2` | Active online schools |
| `160+` | Team members |

**Caption (differentiator line, left gold border):**
`Not a forum thread. Not an AI template. A working founder, reviewing your actual launch.`

**CTA button:**
`Register for the free workshop →` → links to `#register`

## Layout notes
- Two-column grid: photo left (`0.85fr`), text right (`1.15fr`), gap 48px.
- Photo: `border-radius: 20px`, min-height 420px, `object-fit: cover`.
- Mobile (`max-width: 900px`): stacks to single column, photo min-height
  drops to 320px, stats row wraps.
- No red/green "other products vs us" comparison cards in this version —
  that pattern is already used in the "Knowledge is an Asset" section
  (Section 02) and repeating it here reads as redundant. The differentiation
  is carried by the caption line instead.

## Why this structure (context for future edits)
Earlier drafts of this section included a full "Other products vs MVP
Expert" two-card comparison and 4 "Not X" sub-cards. Both were cut in this
version to keep the section to one clear idea (get feedback from a real
founder) instead of re-explaining the same contrast three different ways.
If asked to "make it feel more substantial," resist re-adding the
comparison cards — prefer tightening copy or improving the visual instead.
