# Nouns Grade 2 pilot — image prompts & locations

A checklist of every illustration the Nouns pilot references. The pilot
ships with sensible emoji fallbacks today (so it is fully usable), but
replacing them with real illustrations will make the experience feel
professional and age-appropriate.

**House style (applies to every prompt):** soft watercolour children's-book
illustration, warm friendly characters age 6–9, diverse, clean uncluttered
backgrounds in pale cream or soft lavender, bold cheerful colours that pair
with deep purple `#6a3cf0`, no text inside the image, safe and gentle.

Where a prompt below says **[house style]**, paste the paragraph above at
the start.

---

## 1. Discovery scene (already shipped)

### `park-scene.jpg` — **REPLACEMENT recommended**

- **File:** `modules/grammar/public/assets/park-scene.jpg` (exists; reused)
- **Alt:** A sunny park with a child, a dog, trees, a bench, a duck and a kite.
- **Why replace:** the current asset works but a wider image with distinct,
  well-separated objects will make hotspot targeting easier on mobile.
- **Target ratio:** 16 : 10 (landscape).
- **Prompt:** [house style] A wide sunny park scene for a Grade 2 learner. A
  smiling child in a blue top standing on a grass path, waving. A friendly
  golden puppy sitting on the path next to the child. A big leafy tree on
  the left side with room around it. A wooden park bench in the lower-left
  third. A duck on a small blue pond in the lower right. A bright yellow kite
  flying high in the upper centre of the sky. Blue sky, a few soft clouds,
  a hint of Singapore skyline silhouette in the distance. Keep objects
  well-separated so each has its own tappable area.
- **Hotspot layout the illustration should support** (percentage-based):

  | Noun   | x %  | y %  | w %  | h %  |
  |--------|------|------|------|------|
  | Kite   | 46   | 10   | 14   | 16   |
  | Child  | 32   | 55   | 14   | 30   |
  | Dog    | 60   | 68   | 14   | 18   |
  | Tree   | 72   | 20   | 18   | 45   |
  | Bench  | 10   | 70   | 16   | 16   |
  | Duck   | 22   | 82   | 12   | 12   |

If the hotspot positions in `src/data/nounLearningData.js` do not match the
replacement illustration, update the `x / y / width / height` values there
to match.

---

## 2. Category illustrations (Phase 2)

Each of the four noun families (People / Places / Animals / Things)
currently uses one emoji for the category icon and one per example. Replace
the per-example icons with 1 : 1 flat-art SVG or PNG for a more polished
feel. Save all under `modules/grammar/public/assets/nouns/`.

> The data entry each image fills is in `src/data/nounLearningData.js`
> under `NOUN_CATEGORIES[*].examples[*]`. Add an `imageSrc` field next to
> `emoji` and update `CategoryCard.jsx` to prefer `imageSrc` when present.

### People (sunset `#f97316`, background `#fff7ed`)

| Slug                       | Alt                          | Path |
|----------------------------|------------------------------|------|
| `nouns/people-teacher`     | A smiling primary teacher.   | `modules/grammar/public/assets/nouns/people-teacher.png` |
| `nouns/people-doctor`      | A friendly doctor with a stethoscope. | `modules/grammar/public/assets/nouns/people-doctor.png` |
| `nouns/people-girl`        | A cheerful girl with pigtails. | `modules/grammar/public/assets/nouns/people-girl.png` |
| `nouns/people-boy`         | A smiling boy with short dark hair. | `modules/grammar/public/assets/nouns/people-boy.png` |

Prompt pattern: [house style] A single friendly {person} centred on a pale
cream `#fff7ed` background. Flat-art flashcard look, 1 : 1 ratio, no text.

### Places (leaf `#16a34a`, background `#f0fdf4`)

| Slug                      | Alt                          | Path |
|---------------------------|------------------------------|------|
| `nouns/places-school`     | A cheerful primary school building with a clock. | `modules/grammar/public/assets/nouns/places-school.png` |
| `nouns/places-park`       | A park with a bench and a tree. | `modules/grammar/public/assets/nouns/places-park.png` |
| `nouns/places-library`    | A cosy library interior with shelves of books. | `modules/grammar/public/assets/nouns/places-library.png` |
| `nouns/places-beach`      | A sunny beach with a palm tree and sand. | `modules/grammar/public/assets/nouns/places-beach.png` |

Prompt pattern: [house style] A single friendly {place}, viewed from
outside / from one angle, on a pale mint `#f0fdf4` background. Flat
flashcard look, 1 : 1 ratio, no text.

### Animals (sky `#0ea5e9`, background `#f0f9ff`)

| Slug                       | Alt                       | Path |
|----------------------------|---------------------------|------|
| `nouns/animals-dog`        | A friendly brown puppy.   | `modules/grammar/public/assets/nouns/animals-dog.png` |
| `nouns/animals-cat`        | A tabby cat sitting.      | `modules/grammar/public/assets/nouns/animals-cat.png` |
| `nouns/animals-rabbit`     | A soft grey rabbit.       | `modules/grammar/public/assets/nouns/animals-rabbit.png` |
| `nouns/animals-elephant`   | A cheerful elephant calf. | `modules/grammar/public/assets/nouns/animals-elephant.png` |

Prompt pattern: [house style] A single friendly {animal}, sitting or
standing in profile, on a pale sky `#f0f9ff` background. Flat flashcard
look, 1 : 1 ratio, no text.

### Things (grape `#a855f7`, background `#faf5ff`)

| Slug                       | Alt                         | Path |
|----------------------------|-----------------------------|------|
| `nouns/things-book`        | An open storybook with colourful pages. | `modules/grammar/public/assets/nouns/things-book.png` |
| `nouns/things-pencil`      | A yellow pencil with a pink eraser. | `modules/grammar/public/assets/nouns/things-pencil.png` |
| `nouns/things-chair`       | A small wooden chair.       | `modules/grammar/public/assets/nouns/things-chair.png` |
| `nouns/things-ball`        | A colourful ball.           | `modules/grammar/public/assets/nouns/things-ball.png` |

Prompt pattern: [house style] A single friendly {thing} centred on a pale
lilac `#faf5ff` background. Flat flashcard look, 1 : 1 ratio, no text.

---

## 3. Sorting Garden picture cards (Phase 4)

The 12 picture-cards used in the Noun Sorting Garden overlap heavily with
the category examples above. To keep storage lean, **reuse the same files**
and reference them from `src/data/nounGameData.js` → `NOUN_SORTING_CARDS[*]`.

| Card ID      | Reuses                        |
|--------------|-------------------------------|
| `c-teacher`  | `nouns/people-teacher`        |
| `c-doctor`   | `nouns/people-doctor`         |
| `c-girl`     | `nouns/people-girl`           |
| `c-school`   | `nouns/places-school`         |
| `c-park`     | `nouns/places-park`           |
| `c-library`  | `nouns/places-library`        |
| `c-rabbit`   | `nouns/animals-rabbit`        |
| `c-dog`      | `nouns/animals-dog`           |
| `c-elephant` | `nouns/animals-elephant`      |
| `c-pencil`   | `nouns/things-pencil`         |
| `c-ball`     | `nouns/things-ball`           |
| `c-chair`    | `nouns/things-chair`          |

When the real images exist, add an `imageSrc` field to each card entry in
`NOUN_SORTING_CARDS` and update `PictureWordCard.jsx` to prefer `imageSrc`
over the emoji fallback.

---

## 4. Sorting basket illustrations (optional)

Today each of the 4 baskets uses an emoji icon. Original basket
illustrations would look lovely but aren't required.

| Slug                      | Alt                         | Path |
|---------------------------|-----------------------------|------|
| `nouns/basket-people`     | A bright orange basket for People. | `modules/grammar/public/assets/nouns/basket-people.png` |
| `nouns/basket-places`     | A bright green basket for Places.  | `modules/grammar/public/assets/nouns/basket-places.png` |
| `nouns/basket-animals`    | A bright blue basket for Animals.  | `modules/grammar/public/assets/nouns/basket-animals.png` |
| `nouns/basket-things`     | A bright purple basket for Things. | `modules/grammar/public/assets/nouns/basket-things.png` |

Prompt pattern: [house style] A big friendly woven basket in {colour}, with
a small label stand on the front (no text). 1 : 1 flat illustration, on a
transparent background if possible.

---

## Checklist (1 = planned, 0 = optional)

| #  | Slug                        | Priority | Done |
|---:|-----------------------------|:---:|:---:|
|  1 | park-scene (replace)        |  1  | ☐ |
|  2 | people-teacher              |  1  | ☐ |
|  3 | people-doctor               |  1  | ☐ |
|  4 | people-girl                 |  1  | ☐ |
|  5 | people-boy                  |  1  | ☐ |
|  6 | places-school               |  1  | ☐ |
|  7 | places-park                 |  1  | ☐ |
|  8 | places-library              |  1  | ☐ |
|  9 | places-beach                |  1  | ☐ |
| 10 | animals-dog                 |  1  | ☐ |
| 11 | animals-cat                 |  1  | ☐ |
| 12 | animals-rabbit              |  1  | ☐ |
| 13 | animals-elephant            |  1  | ☐ |
| 14 | things-book                 |  1  | ☐ |
| 15 | things-pencil               |  1  | ☐ |
| 16 | things-chair                |  1  | ☐ |
| 17 | things-ball                 |  1  | ☐ |
| 18 | basket-people               |  0  | ☐ |
| 19 | basket-places               |  0  | ☐ |
| 20 | basket-animals              |  0  | ☐ |
| 21 | basket-things               |  0  | ☐ |

Total images to generate for a full polish: **17 required + 4 optional =
21 PNGs** (plus one replacement JPG for the park scene).

All images are consumed through a single data file
(`src/data/nounLearningData.js` → `NOUN_CATEGORIES` and `DISCOVER_SCENE`;
`src/data/nounGameData.js` → `NOUN_SORTING_CARDS`), so content editors
can swap emoji for image references without touching components.
