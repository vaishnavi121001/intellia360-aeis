# Intellia360 Primary 2 — Child-Friendly Palette

Chosen for 7–8 year old learners. The brand violet stays as the anchor; a
secondary set of warm, saturated accents carries the mission / phase chrome
inside the learning modules so each phase feels distinct and low-anxiety.

## Why these colours

- **Trust + brand anchor.** The deep royal violet (`#6a3cf0`) keeps the
  Intellia360 identity. Children associate it with the nav, Pip the Owl and
  the mission shell.
- **Phase cues without stress.** Each learning phase gets its own hue so
  children can tell where they are without reading. We avoid pure red for
  the "wrong" state (uses coral red 500 rather than warning red 700) to keep
  the feel supportive.
- **Accessibility.** Every accent passes AA contrast for white bold text at
  14px+, and non-colour cues (icon + text) always accompany colour on
  correct/incorrect states.
- **Illustration pair.** Flat SVG illustrations use the same accent as the
  phase they live in, with soft cream/lavender backgrounds (`#fbfaff`
  `#fff7ed`) so cards feel warm, not clinical.

## Primary palette (brand)

| Token       | Hex        | Use                                            |
|-------------|------------|------------------------------------------------|
| `--c-ink`   | `#1b1238`  | Headings and body on light backgrounds         |
| `--c-muted` | `#5d5878`  | Secondary body and hints                       |
| `--c-deep`  | `#2a0f63`  | Hero gradient end                              |
| `--c-royal` | `#6a3cf0`  | Primary brand violet; nav, links, Pip owl      |
| `--c-lavender`      | `#c9b8ff`  | Soft accent, hover                     |
| `--c-lavender-soft` | `#ece6ff`  | Chips, pill backgrounds                |
| `--c-mist`  | `#f6f4fc`  | Section backgrounds                            |
| `--c-line`  | `#e7e3f3`  | Borders, dividers                              |

## Phase palette (five learning phases)

Each phase has an accent for its chip, header band and primary CTA.

| Phase      | Accent name  | Hex       | Icon suggestion |
|------------|--------------|-----------|-----------------|
| Discover   | Sky          | `#0ea5e9` | compass / eye   |
| Understand | Violet       | `#6a3cf0` | book / lightbulb |
| Try        | Teal         | `#0f766e` | sparkles / hand |
| Play       | Sunflower    | `#f59e0b` | gamepad / basket |
| Challenge  | Coral        | `#ef4444` | trophy / target |

When a child answers correctly we use **mint `#10b981`**; when they need
another try, **coral 500 `#fb7185`** (softer than pure red, paired with the
word "Try again" — never "Wrong").

## Category palette (Nouns pilot — four categories)

| Category | Accent    | Hex        | Picture background  |
|----------|-----------|------------|---------------------|
| People   | Sunset    | `#f97316`  | `#fff7ed`           |
| Places   | Leaf      | `#16a34a`  | `#f0fdf4`           |
| Animals  | Sky       | `#0ea5e9`  | `#f0f9ff`           |
| Things   | Grape     | `#a855f7`  | `#faf5ff`           |

These four map directly onto the four baskets in the Noun Sorting Garden.

## Where to apply

- **Grammar app → Missions / Nouns pilot** (reference implementation)
- **Reading / Writing / Listening / Speaking apps** — reuse the phase colours
  for their own mission tabs when their 5-phase experiences are built.
- **Catalogue UI (Next.js)** — already uses the brand palette; phase colours
  only appear inside the standalone apps.

## Do / don't

- ✅ Pair colour with icon + text for every success / retry message
- ✅ Keep big, rounded, high-contrast primary buttons
- ✅ Soft gradients on header bands (two hues 15° apart, not many colours)
- ❌ No pure red as a generic "wrong" cue — use coral and phrase it as "try again"
- ❌ No fluorescent colours or rainbow stripes in text
- ❌ No background animations that can't be disabled (respect `prefers-reduced-motion`)
