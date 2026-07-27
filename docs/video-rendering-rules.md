# Video Rendering Rules

Living reference for the visual design rules used by the Remotion templates
(`src/MultipleChoiceVideo.tsx`, `src/ShortAnswer/ShortAnswerVideo.tsx`) and
the automation strategy for handling content that doesn't fit those rules
cleanly (text overflow, animation/timestamp conflicts).

This doc has two kinds of content:
- **Current rules** — extracted from the code as it exists today. These are
  a starting baseline, not a signed-off design spec — update this section
  whenever the design team changes a value in the templates.
- **Edge-case playbook** — solutions for when content doesn't fit the
  current rules. Append to this section as new edge cases are identified
  (see "Open edge cases" below for ones still needing a solution).

## Current rules (as implemented)

### Colors

| Role | Value |
|---|---|
| Background | `#082752` (dark navy) |
| Text (default) | `white` |
| Option/answer box background | `#1E5489` |
| Option/answer box border (default) | `#3581C0` |
| Correct-answer accent (border, bubble, checkmark, headings) | `#45BB48` |

The correct-answer border/bubble color is not a hard switch — it's a
continuous lerp from `#3581C0` to `#45BB48` over 0.5s, driven by
`revealProgress` (`MultipleChoiceVideo.tsx`'s `lerpColor` helper).

### Typography

| Element | Font size | Weight |
|---|---|---|
| Question text | 48px | 700 |
| MCQ option text | 32px | normal |
| SAQ "Sample Answer" body | 28px | normal |
| SAQ "Marking Rubric" heading | 34px | normal (color `#45BB48`) |
| SAQ rubric list items | 26px | normal |

Font family: `InterVariable, sans-serif` throughout.

### Layout

- Canvas: 1920x1080, `padding: 60px` on the outer `AbsoluteFill`.
- MCQ options: vertical stack, `gap: 32px`, each option is a rounded box
  (`borderRadius: 16px`, `border: 4px solid`) with a 48x48 circular letter
  bubble (A/B/C/D) on the left and a checkmark on the right when revealed.
- SAQ: question → sample answer box → rubric list, each block fading in in
  sequence.
- Decorative elements (chili emoji, Edrolo logo) are pinned to fixed
  corners (top-right, bottom-right) and don't interact with the main
  content — they don't need to account for content length.

### Timing

- `fps = 50` (see `src/Root.tsx`).
- `SECTION_DELAY = fps * 1` — 1 second between major sections appearing.
- Fade-in duration: `fps * 0.2` (0.2s), via `interpolate`.
- Slide-up entrance: `spring({ damping: 12, stiffness: 120 })`.
- MCQ correct-answer reveal: driven by `correctRevealTimeSeconds`, which
  comes from ElevenLabs' per-character audio alignment (see the pipeline
  design spec) — this is **content-driven timing**, not a fixed offset, so
  it already adapts to narration length automatically.

## Automation strategy for content that doesn't fit

Question/option/sample-answer/rubric text length varies per question, but
the box sizes above were designed around specific example content. Two
layers, in order, before anything needs a human:

**Layer 1 — auto-fit (default, no human involved).** Templates should
measure rendered text and shrink font size / adjust line-height
automatically when content is longer than the box was designed for, rather
than letting it overflow. This keeps the pipeline fully automated for the
large majority of questions. Exact auto-fit thresholds/algorithm: TBD by
the design/production team — this doc will be updated with the concrete
rule once they land on one (see "Open edge cases" below).

**Layer 2 — per-question manual override (escape hatch, rare).** For the
cases auto-fit can't resolve cleanly (e.g. text length that would also
require re-timing an animation against the audio), the exported question
JSON can carry an optional `styleOverrides` field:

```json
{
  "id": "MC_142",
  "type": "multiple_choice",
  "question": "...",
  "options": [...],
  "styleOverrides": { "questionFontSize": 40 }
}
```

Templates read `styleOverrides` if present and fall back to the rules in
this doc otherwise. This means overriding a single stuck video is a JSON
edit + re-render (`npx remotion render {id}`), not a design/template code
change.

**No silent overrides.** Whenever a template actually uses an auto-fit
adjustment beyond some threshold, or a `styleOverrides` value is present,
the render script should log it (e.g. `MC_142: questionFontSize auto-fit to
38px` / `MC_142: using manual styleOverrides`) so nobody has to guess after
the fact which videos deviated from the default rules.

## Open edge cases

Cases identified so far that need a concrete rule (owner: production team —
append the actual rule here once decided, replacing the placeholder):

- **MCQ question or option text long enough to wrap past N lines**: exact
  line limit and the font-size floor for auto-fit (i.e. the point at which
  auto-fit should stop shrinking and something else — truncation? a smaller
  starting size for that template?) — not yet defined.
- **SAQ sample answer or rubric long enough to overflow vertically**: same
  question, vertically — auto-fit width doesn't help with height overflow the
  same way.
- **Auto-fit shrinking text so much it conflicts with the fixed-size letter
  bubble / checkmark / decorative elements** (visually cramped even though
  nothing overflows): needs a rule for when to fall back to
  `styleOverrides` instead of continuing to shrink.
- **Long narration + short on-screen text (or vice versa)**: the
  correct-answer reveal timestamp comes from the audio, not the text — if a
  question's audio is very long relative to its on-screen content, is there
  a minimum/maximum video length rule, or is content-driven timing always
  fine as-is?

Add new rows here as they come up; move each into "Current rules" once a
decision is made and implemented.
