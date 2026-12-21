/**
 * Central registry of every illustration the practice modules reference.
 * Each entry has a slug (used as the filename and the prop in <ModuleImage/>),
 * a short alt string (accessibility + placeholder caption), the recommended
 * aspect ratio, and the full text-to-image prompt.
 *
 * Images live in `public/learn/images/{slug}.png`. When a file is missing
 * (not yet generated), <ModuleImage/> falls back to a labelled placeholder
 * so content is still usable during development.
 *
 * All prompts share a consistent house style so the modules feel like one
 * set of books. The house style is:
 *   • soft watercolour / children's-book illustration
 *   • warm, friendly, diverse characters, ages 6–9
 *   • clean uncluttered background (pale cream or soft gradient)
 *   • bold, cheerful colours that pair well with Intellia360's deep-purple brand
 *   • no words or captions inside the image
 *   • safe for young learners, no scary or sad imagery
 */

export interface ImagePrompt {
  /** Filename without extension — place file at public/learn/images/{slug}.png */
  slug: string;
  /** Short alt text (also shown on the placeholder card). */
  alt: string;
  /** Recommended aspect ratio (e.g. "4:3", "1:1", "16:9"). */
  ratio: "1:1" | "4:3" | "3:2" | "16:9" | "3:4";
  /** Full text-to-image prompt. */
  prompt: string;
}

const HOUSE_STYLE =
  "Soft watercolour children's-book illustration, warm friendly characters, diverse, ages 6-9, clean uncluttered background (pale cream or soft gradient), bold cheerful colours that pair with deep purple #6a3cf0 and lavender, no text or captions inside the image, safe for young learners.";

export const imagePrompts: ImagePrompt[] = [
  // ---------- Reading Comprehension ----------
  {
    slug: "reading/park-saturday",
    alt: "Maya and her younger brother at the park. She flies a kite; he rides a red bicycle.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A sunny park on a Saturday morning. A cheerful 8-year-old girl named Maya holds a bright blue-and-yellow diamond kite high in the sky with a long tail. Her 5-year-old little brother rides a shiny red bicycle beside her. Green grass, a few leafy trees, blue sky with soft white clouds. Both children are smiling. Keep composition simple and legible.`,
  },
  {
    slug: "reading/baker-morning",
    alt: "A smiling baker in her shop at sunrise, holding a tray of fresh bread.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} Early morning scene inside a cosy neighbourhood bakery. A warm-hearted woman baker in an apron and chef hat holds a wooden tray of freshly-baked golden bread loaves. Window behind her shows soft dawn light (6 o'clock). A wooden counter with pastries. Warm, inviting. No words on the shop signs.`,
  },
  {
    slug: "reading/tom-to-school",
    alt: "A boy walks to school with a backpack; shoes and an open front door are visible behind him.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A 7-year-old boy named Tom walking along a quiet pavement on his way to school, carrying a bright backpack. In the background, the open front door of a small cheerful house and his shoes neatly placed on the doorstep. Morning sun. School visible in the distance.`,
  },
  {
    slug: "reading/library-sign",
    alt: "A friendly 'Please keep quiet — library in use' sign on a wooden door.",
    ratio: "3:2",
    prompt: `${HOUSE_STYLE} A warm wooden library door with a cheerful hand-drawn sign hanging on it. The sign shows a finger-on-lips icon and simple quiet symbols (musical notes with crosses), but NO readable words. A shelf of books visible through a glass panel. Soft lavender and cream palette.`,
  },
  {
    slug: "reading/lily-garden-rain",
    alt: "A girl in a garden under dark clouds, feeling the first drop of rain on her arm.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A 7-year-old girl named Lily sits on a wooden bench in a flower garden. Dark storm clouds are gathering above. She looks up with surprise at a single raindrop landing on her arm. Flowers around her — daisies and tulips. Mood: a little worried but still gentle.`,
  },
  {
    slug: "reading/grandpa-buster",
    alt: "A kind grandfather on a porch telling a story about his old dog Buster, who chases balls in the garden.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A kindly grandfather with grey hair sits in a rocking chair on a cosy porch, telling a story. Beside him, a friendly old golden-brown dog named Buster lies in the grass of a sunny garden, with a red ball near his paw. Flower pots and a big tree. Warm nostalgic feel.`,
  },
  {
    slug: "reading/elephants-river",
    alt: "A small herd of elephants drinking and bathing at a wide blue river.",
    ratio: "16:9",
    prompt: `${HOUSE_STYLE} A gentle scene by a wide blue river. Three friendly elephants (one bigger, two smaller) drinking from the water and gently splashing each other with their trunks. Green trees along the far bank. Soft morning light. Peaceful, educational feel.`,
  },
  {
    slug: "reading/brave-firefighter",
    alt: "A brave firefighter gently holds a rescued cat outside a smoky building.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A brave friendly firefighter in a red helmet and yellow protective jacket stands safely in front of a building. She gently cradles a small grey rescued cat in her arms. Soft grey smoke drifts away in the background — not scary, just suggestive. Her expression is warm and proud. Avoid any flames in view.`,
  },

  // ---------- Vocabulary — picture-word match (one small image per word) ----------
  { slug: "vocab/apple", alt: "A shiny red apple.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single bright red apple with a small green leaf and a tiny highlight, centred on a soft pale background. Clean simple style, like a flashcard.` },
  { slug: "vocab/book", alt: "An open storybook.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single open storybook with colourful illustrated pages (no readable text), standing slightly open, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/cat", alt: "A friendly orange cat.", ratio: "1:1", prompt: `${HOUSE_STYLE} A friendly sitting orange tabby cat, big eyes, soft smile, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/sun", alt: "A smiling yellow sun.", ratio: "1:1", prompt: `${HOUSE_STYLE} A cheerful bright yellow sun with soft rays and a gentle smile, centred on a soft pale blue background. Flashcard style.` },
  { slug: "vocab/house", alt: "A small cosy house.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single small cosy cottage with a red roof, two windows and a wooden door, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/tree", alt: "A leafy green tree.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single leafy green round-topped tree with a brown trunk, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/bird", alt: "A small blue bird.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single cute small bluebird perched on a tiny twig, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/fish", alt: "A small orange fish.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single cute orange goldfish with bubbles, centred on a soft pale blue background. Flashcard style.` },

  // Vocabulary — category sorting
  { slug: "vocab/food-pizza", alt: "A slice of pizza.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single slice of pizza with cheese and pepperoni, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/food-banana", alt: "A ripe yellow banana.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single ripe yellow banana, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/place-school", alt: "A friendly school building.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single friendly school building with a clock on the front, trees beside it, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/place-park", alt: "A green park with a bench.", ratio: "1:1", prompt: `${HOUSE_STYLE} A small park scene with a green bench and a tree, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/job-doctor", alt: "A smiling doctor with a stethoscope.", ratio: "1:1", prompt: `${HOUSE_STYLE} A smiling friendly doctor in a white coat with a stethoscope around the neck, centred on a soft pale background. Flashcard style.` },
  { slug: "vocab/job-teacher", alt: "A smiling teacher holding a book.", ratio: "1:1", prompt: `${HOUSE_STYLE} A smiling friendly teacher holding an open book, standing confidently, centred on a soft pale background. Flashcard style.` },

  // ---------- Writing — picture description ----------
  {
    slug: "writing/boy-running-field",
    alt: "A boy running happily through a grassy green field.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} An energetic 8-year-old boy running happily through a wide open green field, arms outstretched, big smile. Blue sky, a few white clouds, a single tree in the distance. Simple landscape.`,
  },
  {
    slug: "writing/mum-baking-cake",
    alt: "A mum in the kitchen with a big round cake on the table.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A warm kitchen scene. A mum in an apron stands proudly beside a kitchen table, presenting a beautiful big round birthday cake with colourful icing. Mixing bowl and wooden spoon visible on the counter. Cosy and homely.`,
  },
  {
    slug: "writing/beach-sunny",
    alt: "A warm sunny beach with golden sand, clear blue sea and soft waves.",
    ratio: "16:9",
    prompt: `${HOUSE_STYLE} A sunny beach landscape: golden sandy shore, soft lapping waves, bright blue sea, blue sky with a few friendly white clouds, a colourful beach ball on the sand. No people, just the inviting scene. Warm and happy.`,
  },
  {
    slug: "writing/dog-in-park",
    alt: "A playful dog running in a green park with trees.",
    ratio: "4:3",
    prompt: `${HOUSE_STYLE} A happy small dog (brown and white) running playfully across the grass in a green park. Trees, flowers and a path visible in the background. Bright warm light.`,
  },

  // ---------- Listening — picture-matching sets ----------
  { slug: "listening/park", alt: "A park.", ratio: "1:1", prompt: `${HOUSE_STYLE} A simple park scene with a tree, a bench and a pond, small and iconic, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/school", alt: "A school.", ratio: "1:1", prompt: `${HOUSE_STYLE} A simple small school building with a bell, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/shop", alt: "A small shop.", ratio: "1:1", prompt: `${HOUSE_STYLE} A simple small shop with a striped awning and a basket of fruit outside, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/library", alt: "A library interior with books.", ratio: "1:1", prompt: `${HOUSE_STYLE} A simple cosy library scene with tall bookshelves and a reading lamp, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/ice-cream-strawberry", alt: "A pink strawberry ice cream cone.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single pink strawberry ice cream scoop on a waffle cone, with a tiny strawberry on top, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/ice-cream-chocolate", alt: "A brown chocolate ice cream cone.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single brown chocolate ice cream scoop on a waffle cone, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/ice-cream-vanilla", alt: "A pale vanilla ice cream cone.", ratio: "1:1", prompt: `${HOUSE_STYLE} A single pale cream vanilla ice cream scoop on a waffle cone, centred on a soft pale background. Flashcard style.` },
  { slug: "listening/weather-sunny", alt: "A smiling sunny weather icon.", ratio: "1:1", prompt: `${HOUSE_STYLE} A simple cheerful sun with rays, centred on a soft pale blue background. Icon style.` },
  { slug: "listening/weather-rainy", alt: "A rainy cloud with blue raindrops.", ratio: "1:1", prompt: `${HOUSE_STYLE} A simple grey cloud with several blue raindrops falling, centred on a soft pale background. Icon style.` },

  // ---------- Speaking — avatars/prompts ----------
  { slug: "speaking/avatar-girl", alt: "A friendly girl avatar introducing herself.", ratio: "1:1", prompt: `${HOUSE_STYLE} A cheerful 8-year-old girl with pigtails, waving hello, centred on a soft pale background. Upper body portrait, friendly smile.` },
  { slug: "speaking/avatar-boy", alt: "A friendly boy avatar introducing himself.", ratio: "1:1", prompt: `${HOUSE_STYLE} A cheerful 8-year-old boy with short dark hair, waving hello, centred on a soft pale background. Upper body portrait, friendly smile.` },
  { slug: "speaking/hobby-painting", alt: "A child painting a picture at an easel.", ratio: "4:3", prompt: `${HOUSE_STYLE} A child happily painting a colourful picture on an easel with a brush, palette in hand. Soft pale background.` },
  { slug: "speaking/hobby-football", alt: "A child playing football.", ratio: "4:3", prompt: `${HOUSE_STYLE} A child in a bright jersey happily kicking a football across a grassy field. Soft pale background.` },
  { slug: "speaking/hobby-reading", alt: "A child reading a book under a tree.", ratio: "4:3", prompt: `${HOUSE_STYLE} A child sitting under a leafy tree with an open book, reading happily. Soft pale background.` },

  // ---------- Grammar — themed icons (optional — they fall back to lucide icons) ----------
  { slug: "grammar/noun-card", alt: "A noun card showing a person, place and thing.", ratio: "3:2", prompt: `${HOUSE_STYLE} A gentle educational illustration showing three small friendly images side by side: a person (smiling child), a place (small house) and a thing (colourful ball), on a soft pale background. Flashcard style.` },
  { slug: "grammar/verb-card", alt: "A verb card showing actions: run, jump, read.", ratio: "3:2", prompt: `${HOUSE_STYLE} A gentle educational illustration showing three small friendly images side by side of a child running, a child jumping, and a child reading, on a soft pale background. Flashcard style.` },
  { slug: "grammar/adjective-card", alt: "An adjective card showing describing words: big, red, soft.", ratio: "3:2", prompt: `${HOUSE_STYLE} A gentle educational illustration showing three small friendly images side by side of a BIG elephant, a RED apple, and a SOFT fluffy pillow, on a soft pale background. Flashcard style.` },
];

/** Look up by slug — safe default returns null when the slug is unknown. */
export const findPrompt = (slug: string): ImagePrompt | null =>
  imagePrompts.find((p) => p.slug === slug) ?? null;
