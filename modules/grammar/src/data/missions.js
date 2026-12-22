/**
 * Twelve Grammar missions — one per Primary 2 Grammar topic.
 *
 * Each mission follows the 8-step journey from the Intellia360 English P2
 * Gamification Redesign (Brief → Discover → Try Together → Play Lab →
 * Guided Practice → Challenge Quest → Checkpoint → Celebrate).
 *
 * Steps are built from a small set of reusable activity primitives
 * (CardSortActivity, MatchPairsActivity, SentenceBuilderActivity,
 * ScenePositionActivity, WordChangeActivity). This keeps implementation
 * cost low and lets content authors extend missions by editing data only.
 */

export const MISSIONS = [
  // 1 — NOUNS — Grade 2 pilot: full 5-phase learning journey
  {
    id: 'm-nouns',
    topic: 'Nouns',
    world: 'Word Builders Workshop',
    title: 'Nouns — Grade 2 Pilot',
    summary: 'A 5-phase learning journey: Discover in the park → Understand the four noun families → Try together → Play two games → Challenge yourself.',
    color: '#4f46e5',
    tags: ['⭐ pilot', '5 phases', 'games', 'challenge'],
    steps: [
      { kind: 'brief', text: "Pip the Owl's museum is a mess! Help sort the exhibit cards by what they name.", activity: null },
      { kind: 'discover', text: 'A noun is a naming word. It names a person, place, animal or thing.', activity: null },
      {
        kind: 'tryTogether', text: 'Try the first card. Where does "doctor" belong?',
        activity: {
          kind: 'cardSort',
          items: [{ id: 'd', label: 'doctor', emoji: '👩‍⚕️', correctBucket: 'person' }],
          buckets: [
            { id: 'person', label: 'Person' }, { id: 'place', label: 'Place' },
            { id: 'animal', label: 'Animal' }, { id: 'thing', label: 'Thing' },
          ],
          successMessage: 'A doctor is a person — well done.',
          hint: 'Who takes care of us when we are ill? That is a person.',
        },
      },
      {
        kind: 'play', text: 'Now sort all the cards into the right display.',
        activity: {
          kind: 'cardSort',
          items: [
            { id: 'c1', label: 'teacher', emoji: '👩‍🏫', correctBucket: 'person' },
            { id: 'c2', label: 'library', emoji: '🏛️', correctBucket: 'place' },
            { id: 'c3', label: 'rabbit', emoji: '🐰', correctBucket: 'animal' },
            { id: 'c4', label: 'pencil', emoji: '✏️', correctBucket: 'thing' },
            { id: 'c5', label: 'park', emoji: '🌳', correctBucket: 'place' },
            { id: 'c6', label: 'elephant', emoji: '🐘', correctBucket: 'animal' },
          ],
          buckets: [
            { id: 'person', label: 'Person' }, { id: 'place', label: 'Place' },
            { id: 'animal', label: 'Animal' }, { id: 'thing', label: 'Thing' },
          ],
          successMessage: 'Perfect! The museum shelves are tidy again.',
          hint: 'Ask: is it who, where, or what?',
        },
      },
      {
        kind: 'guided', text: 'Tap the noun in this sentence.',
        activity: {
          kind: 'wordChange',
          before: 'The ', after: ' ran fast.',
          options: ['The', 'cat', 'ran', 'fast'], correct: 'cat',
          successMessage: '"Cat" is the naming word — a noun.',
          hint: 'Nouns name a person, place, animal or thing.',
        },
      },
      {
        kind: 'challenge', text: "A new museum opened! Sort tricky cards you haven't seen before.",
        activity: {
          kind: 'cardSort',
          items: [
            { id: 'x1', label: 'kitchen', emoji: '🍳', correctBucket: 'place' },
            { id: 'x2', label: 'nurse', emoji: '👨‍⚕️', correctBucket: 'person' },
            { id: 'x3', label: 'puppy', emoji: '🐶', correctBucket: 'animal' },
            { id: 'x4', label: 'chair', emoji: '🪑', correctBucket: 'thing' },
          ],
          buckets: [
            { id: 'person', label: 'Person' }, { id: 'place', label: 'Place' },
            { id: 'animal', label: 'Animal' }, { id: 'thing', label: 'Thing' },
          ],
          successMessage: 'You are a noun expert!',
        },
      },
      {
        kind: 'checkpoint', text: 'Which word is a noun?',
        activity: {
          kind: 'wordChange', before: 'I see a ', after: ' outside.',
          options: ['loud', 'bird', 'quickly', 'jumped'], correct: 'bird',
          successMessage: 'Right — "bird" is a noun (an animal).',
        },
      },
      { kind: 'celebrate', text: 'Mission complete! You earned the Noun Sorter sticker 🏅', activity: null },
    ],
  },

  // 2 — PRONOUNS — Pronoun Rescue Mission
  {
    id: 'm-pronouns',
    topic: 'Pronouns',
    world: 'Word Builders Workshop',
    title: 'Pronoun Rescue Mission',
    summary: 'Save a story by swapping repeated names for the right pronoun.',
    color: '#1d4ed8',
    tags: ['match pairs', 'word lab'],
    steps: [
      { kind: 'brief', text: 'This story keeps repeating the same names. Rescue it with pronouns.', activity: null },
      { kind: 'discover', text: 'Pronouns like he, she, it and they replace nouns so sentences flow.', activity: null },
      {
        kind: 'tryTogether', text: 'Match each name with the right pronoun.',
        activity: {
          kind: 'matchPairs',
          pairs: [
            { leftId: 'maya', leftLabel: 'Maya (one girl)', rightId: 'she', rightLabel: 'she' },
            { leftId: 'tom', leftLabel: 'Tom (one boy)', rightId: 'he', rightLabel: 'he' },
            { leftId: 'kite', leftLabel: 'the kite (a thing)', rightId: 'it', rightLabel: 'it' },
          ],
          successMessage: 'Great matches!',
        },
      },
      {
        kind: 'play', text: 'Replace the repeated name in the sentence.',
        activity: {
          kind: 'wordChange',
          prompt: 'Maya has a bag. ___ loves the bag.',
          before: '', after: ' loves the bag.',
          options: ['He', 'She', 'It', 'They'], correct: 'She',
          successMessage: '"She" replaces "Maya" — one girl.',
          hint: 'Maya is one girl. Which pronoun fits one girl?',
        },
      },
      {
        kind: 'guided', text: 'Try another one.',
        activity: {
          kind: 'wordChange',
          prompt: 'The dogs ran in the park. ___ played all morning.',
          before: '', after: ' played all morning.',
          options: ['He', 'She', 'It', 'They'], correct: 'They',
          successMessage: '"They" replaces "the dogs" — more than one.',
          hint: 'How many dogs? More than one needs a different pronoun.',
        },
      },
      {
        kind: 'challenge', text: 'A new story — pick the matching pronoun.',
        activity: {
          kind: 'matchPairs',
          pairs: [
            { leftId: 'ravi', leftLabel: 'Ravi', rightId: 'he', rightLabel: 'he' },
            { leftId: 'girls', leftLabel: 'the two girls', rightId: 'they', rightLabel: 'they' },
            { leftId: 'bus', leftLabel: 'the bus', rightId: 'it', rightLabel: 'it' },
            { leftId: 'wewe', leftLabel: 'Amy and I', rightId: 'we', rightLabel: 'we' },
          ],
          successMessage: 'You matched all four — mission rescued!',
        },
      },
      {
        kind: 'checkpoint', text: 'Pick the right pronoun.',
        activity: {
          kind: 'wordChange',
          before: 'Lily is my friend. ', after: ' lives next door.',
          options: ['He', 'She', 'It', 'They'], correct: 'She',
          successMessage: 'Correct — "she" replaces "Lily".',
        },
      },
      { kind: 'celebrate', text: 'Story rescued! You earned the Pronoun Rescuer sticker 🏅', activity: null },
    ],
  },

  // 3 — VERBS — Action Scene Studio
  {
    id: 'm-verbs',
    topic: 'Verbs',
    world: 'Word Builders Workshop',
    title: 'Action Scene Studio',
    summary: 'Pick verbs to make a character act, then spot the verb in a sentence.',
    color: '#7c3aed',
    tags: ['action lab', 'pick word'],
    steps: [
      { kind: 'brief', text: 'The scene needs action! Pick the right verbs to bring it to life.', activity: null },
      { kind: 'discover', text: 'A verb is an action word — something you do: run, jump, think, carry.', activity: null },
      {
        kind: 'tryTogether', text: 'Tap the verb in the sentence.',
        activity: {
          kind: 'wordChange', before: 'The dog ', after: ' the ball.',
          options: ['dog', 'chases', 'the', 'ball'], correct: 'chases',
          successMessage: '"Chases" is the action — a verb.',
          hint: 'What is the dog doing?',
        },
      },
      {
        kind: 'play', text: 'Pick the best action for the scene.',
        activity: {
          kind: 'wordChange', prompt: 'The baby bird is hungry and wants food.',
          before: 'The bird ', after: ' loudly.',
          options: ['sleeps', 'tweets', 'sits', 'reads'], correct: 'tweets',
          successMessage: 'Yes — hungry birds tweet to be fed!',
          hint: 'Which action makes sense for a hungry bird?',
        },
      },
      {
        kind: 'guided', text: 'Find the verb.',
        activity: {
          kind: 'wordChange', before: 'My brother ', after: ' a song.',
          options: ['brother', 'sings', 'a', 'song'], correct: 'sings',
          successMessage: '"Sings" tells us what the brother does.',
        },
      },
      {
        kind: 'challenge', text: 'Spot the verb in a longer sentence.',
        activity: {
          kind: 'wordChange', before: 'The quick fox ', after: ' over the fence.',
          options: ['quick', 'fox', 'jumps', 'the'], correct: 'jumps',
          successMessage: 'The fox jumps — that is the action!',
        },
      },
      {
        kind: 'checkpoint', text: 'Which word is the verb?',
        activity: {
          kind: 'wordChange', before: 'She ', after: ' her book quietly.',
          options: ['reads', 'book', 'quietly', 'she'], correct: 'reads',
          successMessage: 'Right — "reads" is the action word.',
        },
      },
      { kind: 'celebrate', text: 'Lights, camera, action! You earned the Verb Star sticker 🏅', activity: null },
    ],
  },

  // 4 — ADJECTIVES — Description Designer
  {
    id: 'm-adjectives',
    topic: 'Adjectives',
    world: 'Word Builders Workshop',
    title: 'Description Designer',
    summary: 'Choose describing words that improve a plain scene.',
    color: '#0284c7',
    tags: ['pick word'],
    steps: [
      { kind: 'brief', text: "Pip's description is too plain. Add adjectives to make it colourful!", activity: null },
      { kind: 'discover', text: 'Adjectives describe nouns — they tell size, colour, number or quality.', activity: null },
      {
        kind: 'tryTogether', text: 'Pick a colour word.',
        activity: {
          kind: 'wordChange', before: 'I see a ', after: ' apple.',
          options: ['tree', 'red', 'quickly', 'eat'], correct: 'red',
          successMessage: '"Red" tells us the colour of the apple — an adjective.',
          hint: 'Which word tells us more about the apple?',
        },
      },
      {
        kind: 'play', text: 'Describe the elephant.',
        activity: {
          kind: 'wordChange', before: 'The ', after: ' elephant walked slowly.',
          options: ['garden', 'huge', 'walked', 'the'], correct: 'huge',
          successMessage: 'A huge elephant — that paints a picture!',
          hint: 'Which word tells us the elephant was big?',
        },
      },
      {
        kind: 'guided', text: 'Find the adjective.',
        activity: {
          kind: 'wordChange', before: 'A ', after: ' kitten sat on my lap.',
          options: ['soft', 'kitten', 'sat', 'on'], correct: 'soft',
          successMessage: 'Yes — "soft" describes how the kitten feels.',
        },
      },
      {
        kind: 'challenge', text: 'Pick the adjective in: "The three happy children sang."',
        activity: {
          kind: 'wordChange', before: 'The three ', after: ' children sang.',
          options: ['three', 'children', 'happy', 'sang'], correct: 'happy',
          successMessage: '"Happy" tells us the feeling — that is the adjective!',
          hint: '"Three" tells us how many, "happy" tells us how they felt.',
        },
      },
      {
        kind: 'checkpoint', text: 'Which word is an adjective?',
        activity: {
          kind: 'wordChange', before: 'The ', after: ' box was heavy.',
          options: ['big', 'box', 'was', 'heavy'], correct: 'big',
          successMessage: '"Big" describes the box — an adjective.',
        },
      },
      { kind: 'celebrate', text: 'You painted the scene with words! Adjective Artist sticker earned 🏅', activity: null },
    ],
  },

  // 5 — ADVERBS — Action Director
  {
    id: 'm-adverbs',
    topic: 'Adverbs',
    world: 'Word Builders Workshop',
    title: 'Action Director',
    summary: 'Direct a character to act how, when or where.',
    color: '#b45309',
    tags: ['pick word'],
    steps: [
      { kind: 'brief', text: "You're the director. Add adverbs to tell the actor how, when or where.", activity: null },
      { kind: 'discover', text: 'Adverbs often tell us HOW an action happens: quickly, loudly, carefully.', activity: null },
      {
        kind: 'tryTogether', text: 'Pick an adverb.',
        activity: {
          kind: 'wordChange', before: 'She sings ', after: '.',
          options: ['beautifully', 'song', 'she', 'red'], correct: 'beautifully',
          successMessage: '"Beautifully" tells us HOW she sings.',
          hint: 'Which word tells us the way she sings?',
        },
      },
      {
        kind: 'play', text: 'Make the mouse walk softly.',
        activity: {
          kind: 'wordChange', before: 'The mouse walks ', after: '.',
          options: ['loudly', 'quietly', 'big', 'cheese'], correct: 'quietly',
          successMessage: 'Perfect — mice walk quietly so no one hears.',
          hint: 'Mice do not want to be heard.',
        },
      },
      {
        kind: 'guided', text: 'Pick the adverb.',
        activity: {
          kind: 'wordChange', before: 'The children ran ', after: '.',
          options: ['happily', 'children', 'the', 'ran'], correct: 'happily',
          successMessage: '"Happily" tells us HOW they ran.',
        },
      },
      {
        kind: 'challenge', text: 'A different kind of adverb — pick when.',
        activity: {
          kind: 'wordChange', before: 'We will leave ', after: '.',
          options: ['tomorrow', 'leave', 'will', 'we'], correct: 'tomorrow',
          successMessage: 'Yes — "tomorrow" tells us WHEN.',
          hint: 'Which word tells us the time?',
        },
      },
      {
        kind: 'checkpoint', text: 'Which is the adverb?',
        activity: {
          kind: 'wordChange', before: 'He ate his lunch ', after: '.',
          options: ['slowly', 'lunch', 'his', 'ate'], correct: 'slowly',
          successMessage: '"Slowly" describes how he ate.',
        },
      },
      { kind: 'celebrate', text: 'Great directing! Adverb Director sticker earned 🏅', activity: null },
    ],
  },

  // 6 — ARTICLES — A / An / The Sound Gate
  {
    id: 'm-articles',
    topic: 'Articles',
    world: 'Word Builders Workshop',
    title: 'A / An / The Sound Gate',
    summary: 'Help a delivery robot choose the right article before each word.',
    color: '#be185d',
    tags: ['pick word'],
    steps: [
      { kind: 'brief', text: 'The robot needs the right article before each item it delivers.', activity: null },
      { kind: 'discover', text: 'Use "a" before a consonant sound. Use "an" before a vowel sound. Use "the" for something specific.', activity: null },
      {
        kind: 'tryTogether', text: 'Delivery 1: an apple or a apple?',
        activity: {
          kind: 'wordChange', before: 'The robot carries ', after: ' apple.',
          options: ['a', 'an', 'the'], correct: 'an',
          successMessage: '"Apple" starts with a vowel sound — "an" apple.',
          hint: 'Does "apple" start with a, e, i, o or u?',
        },
      },
      {
        kind: 'play', text: 'Delivery 2.',
        activity: {
          kind: 'wordChange', before: 'The robot has ', after: ' book.',
          options: ['a', 'an', 'the'], correct: 'a',
          successMessage: '"Book" starts with a consonant sound — "a" book.',
          hint: 'Consonant start → "a".',
        },
      },
      {
        kind: 'guided', text: 'Specific item — use "the".',
        activity: {
          kind: 'wordChange', before: 'Give me ', after: ' blue box, please.',
          options: ['a', 'an', 'the'], correct: 'the',
          successMessage: '"The" picks out a specific box.',
          hint: 'There is only one specific blue box we mean.',
        },
      },
      {
        kind: 'challenge', text: 'Tricky one — listen to the sound!',
        activity: {
          kind: 'wordChange', before: 'He has ', after: ' umbrella.',
          options: ['a', 'an', 'the'], correct: 'an',
          successMessage: '"Umbrella" starts with a vowel sound — "an"!',
          hint: '"Umbrella" sounds like "uh" — a vowel sound.',
        },
      },
      {
        kind: 'checkpoint', text: 'Pick the article.',
        activity: {
          kind: 'wordChange', before: 'She saw ', after: ' owl.',
          options: ['a', 'an', 'the'], correct: 'an',
          successMessage: '"Owl" starts with a vowel sound — "an owl".',
        },
      },
      { kind: 'celebrate', text: 'The deliveries are perfect! Article Ace sticker earned 🏅', activity: null },
    ],
  },

  // 7 — PREPOSITIONS — Position Puzzle Park
  {
    id: 'm-prepositions',
    topic: 'Prepositions',
    world: 'Sentence City',
    title: 'Position Puzzle Park',
    summary: 'Help Pip place objects in the park: on, under, beside, behind.',
    color: '#059669',
    tags: ['scene lab'],
    steps: [
      { kind: 'brief', text: "Pip left things around the park. Place them where the instruction tells you.", activity: null },
      { kind: 'discover', text: 'A preposition tells WHERE something is: on, under, beside, behind, in.', activity: null },
      {
        kind: 'tryTogether', text: 'Put the ball ON the box.',
        activity: {
          kind: 'scenePosition', object: 'ball', objectEmoji: '⚽',
          zones: [
            { id: 'on', label: 'on', x: 40, y: 10 },
            { id: 'under', label: 'under', x: 40, y: 80 },
            { id: 'beside', label: 'beside', x: 10, y: 45 },
          ],
          target: 'on',
          successMessage: 'The ball is ON the box!',
          hint: 'ON means on top.',
        },
      },
      {
        kind: 'play', text: 'Put the teddy UNDER the chair.',
        activity: {
          kind: 'scenePosition', object: 'teddy', objectEmoji: '🧸',
          zones: [
            { id: 'on', label: 'on', x: 40, y: 10 },
            { id: 'under', label: 'under', x: 40, y: 80 },
            { id: 'beside', label: 'beside', x: 10, y: 45 },
            { id: 'behind', label: 'behind', x: 70, y: 45 },
          ],
          target: 'under',
          successMessage: 'The teddy is UNDER the chair!',
          hint: 'UNDER means below.',
        },
      },
      {
        kind: 'guided', text: 'Put the hat BESIDE the table.',
        activity: {
          kind: 'scenePosition', object: 'hat', objectEmoji: '🎩',
          zones: [
            { id: 'on', label: 'on', x: 40, y: 10 },
            { id: 'under', label: 'under', x: 40, y: 80 },
            { id: 'beside', label: 'beside', x: 10, y: 45 },
            { id: 'behind', label: 'behind', x: 70, y: 45 },
          ],
          target: 'beside',
          successMessage: 'The hat is BESIDE the table!',
          hint: 'BESIDE means next to.',
        },
      },
      {
        kind: 'challenge', text: 'Put the kite BEHIND the tree.',
        activity: {
          kind: 'scenePosition', object: 'kite', objectEmoji: '🪁',
          zones: [
            { id: 'on', label: 'on', x: 40, y: 10 },
            { id: 'in-front', label: 'in front', x: 40, y: 80 },
            { id: 'beside', label: 'beside', x: 10, y: 45 },
            { id: 'behind', label: 'behind', x: 70, y: 45 },
          ],
          target: 'behind',
          successMessage: 'The kite is BEHIND the tree!',
        },
      },
      {
        kind: 'checkpoint', text: 'Which preposition fits? "The cat is ___ the bed."',
        activity: {
          kind: 'wordChange', before: 'The cat is ', after: ' the bed.',
          options: ['on', 'under', 'beside', 'behind'], correct: 'under',
          successMessage: '(Any of those could work — we accepted UNDER.)',
        },
      },
      { kind: 'celebrate', text: 'Everything is in its place! Position Ranger sticker earned 🏅', activity: null },
    ],
  },

  // 8 — CONJUNCTIONS — Sentence Bridge Builder
  {
    id: 'm-conjunctions',
    topic: 'Conjunctions',
    world: 'Sentence City',
    title: 'Sentence Bridge Builder',
    summary: 'Build bridges between short sentences using and, but, because, so.',
    color: '#9333ea',
    tags: ['pick word'],
    steps: [
      { kind: 'brief', text: 'Two sentence islands need a bridge. Pick the right joining word.', activity: null },
      { kind: 'discover', text: 'And joins ideas, but shows contrast, because gives a reason, so shows a result.', activity: null },
      {
        kind: 'tryTogether', text: 'Pick a conjunction.',
        activity: {
          kind: 'wordChange', before: 'I was hungry ', after: ' I ate a sandwich.',
          options: ['and', 'but', 'because', 'so'], correct: 'so',
          successMessage: 'Yes — "so" shows the RESULT.',
          hint: 'What happened BECAUSE you were hungry?',
        },
      },
      {
        kind: 'play', text: 'Contrast time.',
        activity: {
          kind: 'wordChange', before: 'I wanted to play ', after: ' it was raining.',
          options: ['and', 'but', 'because', 'so'], correct: 'but',
          successMessage: '"But" shows contrast between the two ideas.',
          hint: 'Something stopped the play — that\'s a contrast.',
        },
      },
      {
        kind: 'guided', text: 'Give a reason.',
        activity: {
          kind: 'wordChange', before: 'I wore a coat ', after: ' it was cold.',
          options: ['and', 'but', 'because', 'so'], correct: 'because',
          successMessage: '"Because" gives the reason you wore a coat.',
        },
      },
      {
        kind: 'challenge', text: 'Join two happy ideas.',
        activity: {
          kind: 'wordChange', before: 'I like apples ', after: ' I like pears.',
          options: ['and', 'but', 'because', 'so'], correct: 'and',
          successMessage: '"And" joins two things you like.',
        },
      },
      {
        kind: 'checkpoint', text: 'Pick the best word.',
        activity: {
          kind: 'wordChange', before: 'He ran fast ', after: ' he still missed the bus.',
          options: ['and', 'but', 'because', 'so'], correct: 'but',
          successMessage: 'Right — "but" shows the surprise.',
        },
      },
      { kind: 'celebrate', text: 'Bridges built! Bridge Builder sticker earned 🏅', activity: null },
    ],
  },

  // 9 — TENSES — Time-Travel Sentence Station
  {
    id: 'm-tenses',
    topic: 'Tenses',
    world: 'Sentence City',
    title: 'Time-Travel Sentence Station',
    summary: 'Move a sentence to Yesterday, Today or Tomorrow with the right verb form.',
    color: '#0891b2',
    tags: ['pick word'],
    steps: [
      { kind: 'brief', text: 'Pip the time-traveller needs help putting the verb in the right time.', activity: null },
      { kind: 'discover', text: 'Past: walked. Present: walks. Future: will walk.', activity: null },
      {
        kind: 'tryTogether', text: 'Yesterday = past.',
        activity: {
          kind: 'wordChange', before: 'Yesterday I ', after: ' to the park.',
          options: ['go', 'went', 'will go', 'goes'], correct: 'went',
          successMessage: 'Yes — "went" is past tense.',
          hint: '"Yesterday" is in the past.',
        },
      },
      {
        kind: 'play', text: 'Tomorrow = future.',
        activity: {
          kind: 'wordChange', before: 'Tomorrow I ', after: ' my grandma.',
          options: ['visited', 'visit', 'will visit', 'visits'], correct: 'will visit',
          successMessage: 'Perfect — the future uses "will" + the verb.',
          hint: '"Tomorrow" hasn\'t happened yet.',
        },
      },
      {
        kind: 'guided', text: 'Today / every day = present.',
        activity: {
          kind: 'wordChange', before: 'She ', after: ' her homework every day.',
          options: ['do', 'does', 'did', 'will do'], correct: 'does',
          successMessage: 'With she/he/it we add -s: "does".',
        },
      },
      {
        kind: 'challenge', text: 'Past tense of an irregular verb.',
        activity: {
          kind: 'wordChange', before: 'Last week he ', after: ' a cake.',
          options: ['bake', 'bakes', 'baked', 'will bake'], correct: 'baked',
          successMessage: 'Correct — "baked" is past tense.',
        },
      },
      {
        kind: 'checkpoint', text: 'Pick the right tense.',
        activity: {
          kind: 'wordChange', before: 'Last night, we ', after: ' pizza.',
          options: ['eat', 'eats', 'ate', 'will eat'], correct: 'ate',
          successMessage: '"Ate" is the past tense of "eat".',
        },
      },
      { kind: 'celebrate', text: 'Time travel complete! Tense Traveller sticker earned 🏅', activity: null },
    ],
  },

  // 10 — SENTENCES — Sentence Factory
  {
    id: 'm-sentences',
    topic: 'Sentences',
    world: 'Sentence City',
    title: 'Sentence Factory',
    summary: 'Arrange word tiles to build a meaningful sentence.',
    color: '#e11d48',
    tags: ['sentence builder'],
    steps: [
      { kind: 'brief', text: 'The factory makes sentences from word tiles. Put them in the right order!', activity: null },
      { kind: 'discover', text: 'English sentences usually go: WHO + did WHAT + WHAT.', activity: null },
      {
        kind: 'tryTogether', text: 'Build: "The dog ran."',
        activity: {
          kind: 'sentenceBuilder',
          targetTokens: ['The', 'dog', 'ran', '.'],
          successMessage: 'Perfect sentence!',
          hint: 'Start with "The" and end with a full stop.',
        },
      },
      {
        kind: 'play', text: 'Build the sentence.',
        activity: {
          kind: 'sentenceBuilder',
          prompt: 'Mum baked a big cake today.',
          targetTokens: ['Mum', 'baked', 'a', 'big', 'cake', '.'],
          successMessage: 'Sentence complete!',
          hint: 'Start with "Mum" (who) and finish with the full stop.',
        },
      },
      {
        kind: 'guided', text: 'Build this one — mind the capital letter.',
        activity: {
          kind: 'sentenceBuilder',
          prompt: 'The quick fox jumped over the fence.',
          targetTokens: ['The', 'quick', 'fox', 'jumped', 'over', 'the', 'fence', '.'],
          successMessage: 'Nicely built!',
        },
      },
      {
        kind: 'challenge', text: 'Build a question.',
        activity: {
          kind: 'sentenceBuilder',
          prompt: 'Where are you going?',
          targetTokens: ['Where', 'are', 'you', 'going', '?'],
          successMessage: 'Great — questions end with a question mark!',
          hint: 'Questions end with "?" instead of ".".',
        },
      },
      {
        kind: 'checkpoint', text: 'Which sentence is correct?',
        activity: {
          kind: 'wordChange', before: 'Pick: ', after: '',
          options: ['the cat is sleeping', 'The cat is sleeping.', 'the Cat Is sleeping', 'The cat is sleeping'], correct: 'The cat is sleeping.',
          successMessage: 'Capital letter at start, full stop at end — perfect!',
        },
      },
      { kind: 'celebrate', text: 'Factory running! Sentence Smith sticker earned 🏅', activity: null },
    ],
  },

  // 11 — SUBJECT & PREDICATE — Sentence Splitter Rescue
  {
    id: 'm-subject-predicate',
    topic: 'Subject & Predicate',
    world: 'Sentence City',
    title: 'Sentence Splitter Rescue',
    summary: 'Match the subject with the right predicate.',
    color: '#ea580c',
    tags: ['match pairs'],
    steps: [
      { kind: 'brief', text: 'The sentences are mixed up! Match each subject with a predicate that fits.', activity: null },
      { kind: 'discover', text: 'The SUBJECT tells WHO/WHAT. The PREDICATE tells what they DO or ARE.', activity: null },
      {
        kind: 'tryTogether', text: 'Match the subject with its predicate.',
        activity: {
          kind: 'matchPairs',
          pairs: [
            { leftId: 's1', leftLabel: 'The sun', rightId: 'p1', rightLabel: 'shines brightly.' },
            { leftId: 's2', leftLabel: 'Birds', rightId: 'p2', rightLabel: 'fly in the sky.' },
          ],
          successMessage: 'Great — those pairs make sense!',
        },
      },
      {
        kind: 'play', text: 'More pairs — match them all.',
        activity: {
          kind: 'matchPairs',
          pairs: [
            { leftId: 's1', leftLabel: 'My brother', rightId: 'p1', rightLabel: 'plays football.' },
            { leftId: 's2', leftLabel: 'The baby', rightId: 'p2', rightLabel: 'is sleeping.' },
            { leftId: 's3', leftLabel: 'Fish', rightId: 'p3', rightLabel: 'swim in water.' },
          ],
          successMessage: 'Perfect matches!',
        },
      },
      {
        kind: 'guided', text: 'Pick the subject.',
        activity: {
          kind: 'wordChange', before: 'Who is the subject of: "The cat sat on the mat."? ', after: '',
          options: ['The cat', 'sat', 'on the mat', 'the'], correct: 'The cat',
          successMessage: '"The cat" is WHO the sentence is about.',
        },
      },
      {
        kind: 'challenge', text: 'Pick the predicate.',
        activity: {
          kind: 'wordChange', before: 'What is the predicate of: "The big dog barked loudly."? ', after: '',
          options: ['The big dog', 'barked loudly', 'the', 'dog'], correct: 'barked loudly',
          successMessage: '"Barked loudly" tells us what the dog did.',
        },
      },
      {
        kind: 'checkpoint', text: 'Which pair makes a sentence?',
        activity: {
          kind: 'wordChange', before: 'The children + ', after: '',
          options: ['happy', 'ran to school', 'red', 'under the tree'], correct: 'ran to school',
          successMessage: 'A predicate must have an action or state.',
        },
      },
      { kind: 'celebrate', text: 'Sentences rescued! Subject–Predicate Pro sticker earned 🏅', activity: null },
    ],
  },

  // 12 — PUNCTUATION — Punctuation Fix-it Shop
  {
    id: 'm-punctuation',
    topic: 'Punctuation',
    world: 'Sentence City',
    title: 'Punctuation Fix-it Shop',
    summary: 'Fix broken signs by choosing the right punctuation.',
    color: '#2563eb',
    tags: ['pick punctuation'],
    steps: [
      { kind: 'brief', text: 'Signs in the shop are missing punctuation. Fix each one.', activity: null },
      { kind: 'discover', text: 'A full stop (.) ends a telling sentence. A question mark (?) ends a question. An exclamation mark (!) shows strong feeling.', activity: null },
      {
        kind: 'tryTogether', text: 'End the telling sentence.',
        activity: {
          kind: 'wordChange', before: 'The dog ran fast', after: '',
          options: ['.', '?', '!', ','], correct: '.',
          successMessage: 'Telling sentences end with a full stop.',
        },
      },
      {
        kind: 'play', text: 'End the question.',
        activity: {
          kind: 'wordChange', before: 'Where are you going', after: '',
          options: ['.', '?', '!', ','], correct: '?',
          successMessage: 'Questions end with a question mark.',
          hint: 'Words like "where", "what", "who" often start questions.',
        },
      },
      {
        kind: 'guided', text: 'Pick the correct capital version.',
        activity: {
          kind: 'wordChange', before: 'Pick: ', after: '',
          options: ['my friend amy lives in singapore.', 'My friend Amy lives in Singapore.', 'My friend amy lives in singapore.', 'my friend Amy lives in Singapore.'],
          correct: 'My friend Amy lives in Singapore.',
          successMessage: 'Capital for start of sentence AND for names of people/places.',
        },
      },
      {
        kind: 'challenge', text: 'Strong feeling → exclamation mark.',
        activity: {
          kind: 'wordChange', before: 'Wow, that is amazing', after: '',
          options: ['.', '?', '!', ','], correct: '!',
          successMessage: 'Yes — exclamation marks show strong feeling.',
        },
      },
      {
        kind: 'checkpoint', text: 'Which sentence has correct punctuation?',
        activity: {
          kind: 'wordChange', before: 'Pick: ', after: '',
          options: ['How are you.', 'How are you?', 'how are you?', 'How are you'], correct: 'How are you?',
          successMessage: 'Capital at start, question mark at end — perfect!',
        },
      },
      { kind: 'celebrate', text: 'Signs fixed! Punctuation Pro sticker earned 🏅', activity: null },
    ],
  },
];

/** Lookup by id. */
export function getMission(id) {
  return MISSIONS.find((m) => m.id === id);
}
