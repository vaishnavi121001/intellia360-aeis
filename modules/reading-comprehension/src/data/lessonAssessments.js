/**
 * 33 Mini Lesson Assessment Questions (3 items per lesson subtopic).
 * Shown cleanly as Step 4 inside each clicked Lesson Card after Explanation, Simulation, and Practise.
 * Hints are omitted during mini-assessments; feedback and score breakdown appear after checking.
 */
export const LESSON_ASSESSMENTS = {
  'short-stories': [
    {
      id: 'la-1-1',
      question: 'Where did Mia and her dad go at the beginning of the story?',
      options: [
        { id: 'a', text: 'Merlion Park by Marina Bay' },
        { id: 'b', text: 'Tiong Bahru Market' },
        { id: 'c', text: 'Art Room 2 at school' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 1 states they walked to Merlion Park by Marina Bay.',
    },
    {
      id: 'la-1-2',
      question: 'Why did Mia giggle in the middle of the story?',
      options: [
        { id: 'a', text: 'Cool water spray from the Merlion splashed her cheek.' },
        { id: 'b', text: 'Her ice cream cone dropped onto a boat.' },
        { id: 'c', text: 'A cheeky monkey stole Dad’s hat.' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 2 explains a breeze blew Merlion spray onto her cheek, making her giggle.',
    },
    {
      id: 'la-1-3',
      question: 'How did the story end?',
      options: [
        { id: 'a', text: 'They sat on the sunny steps and finished their rainbow ice cream.' },
        { id: 'b', text: 'Heavy thunder forced them to run onto a train.' },
        { id: 'c', text: 'They went to buy red paper lanterns.' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 4 ("Finally") tells how they sat on the sunny stone steps and finished every sweet scoop.',
    },
  ],

  'informational-passages': [
    {
      id: 'la-2-1',
      question: 'What kind of passage is "Animal Facts at Singapore Zoo"?',
      options: [
        { id: 'a', text: 'An informational passage sharing true animal facts' },
        { id: 'b', text: 'A made-up fairy tale about talking pandas' },
        { id: 'c', text: 'A birthday invitation card' },
      ],
      correctOptionId: 'a',
      explanation: 'It gives real facts about Singapore Zoo, pandas, and the Sunda pangolin.',
    },
    {
      id: 'la-2-2',
      question: 'What do giant pandas eat inside Singapore Zoo?',
      options: [
        { id: 'a', text: 'Fresh green bamboo' },
        { id: 'b', text: 'Crispy curry puffs' },
        { id: 'c', text: 'Hot cheese pizza' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 3 says zoo keepers feed giant pandas fresh green bamboo.',
    },
    {
      id: 'la-2-3',
      question: 'Why do enclosures have information boards beside them?',
      options: [
        { id: 'a', text: 'To help pupils learn true facts about the animals' },
        { id: 'b', text: 'To hide empty snack trays from visitors' },
        { id: 'c', text: 'To sell chocolate chip muffins' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 4 explains information boards help pupils tell true facts from fairy tales.',
    },
  ],

  'main-idea-details': [
    {
      id: 'la-3-1',
      question: 'Which sentence tells the main idea of the Jewel Changi reading passage?',
      options: [
        { id: 'a', text: 'Visitors keep the Jewel Changi reading pods clean and peaceful.' },
        { id: 'b', text: 'Strawberry milk tastes cold on hot days.' },
        { id: 'c', text: 'Green ribbons cost two dollars each.' },
      ],
      correctOptionId: 'a',
      explanation: 'Every sentence supports keeping the Jewel Changi reading pods clean and peaceful.',
    },
    {
      id: 'la-3-2',
      question: 'Where should children finish their chocolate chip muffins?',
      options: [
        { id: 'a', text: 'Outside before touching any storybooks' },
        { id: 'b', text: 'Directly on top of open picture pages' },
        { id: 'c', text: 'Inside the indoor waterfall' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 2 clearly says children finish muffins and milk outside first.',
    },
    {
      id: 'la-3-3',
      question: 'Which detail supports keeping books neat at Changi Jewel?',
      options: [
        { id: 'a', text: 'Using green ribbons instead of bending corners' },
        { id: 'b', text: 'Shouting loudly near the waterfall' },
        { id: 'c', text: 'Skipping over the reading pods' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 3 gives this supporting detail about protecting book pages.',
    },
  ],

  'characters-events-settings': [
    {
      id: 'la-4-1',
      question: 'Who are the two characters in the Gardens by the Bay story?',
      options: [
        { id: 'a', text: 'Siti and her cousin Ethan' },
        { id: 'b', text: 'Lucas and Uncle Wong' },
        { id: 'c', text: 'Kavita and Auntie Lin' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 1 introduces Siti and her cousin Ethan.',
    },
    {
      id: 'la-4-2',
      question: 'How did Siti feel when the music lights danced above the Supertrees?',
      options: [
        { id: 'a', text: 'Excited' },
        { id: 'b', text: 'Frightened' },
        { id: 'c', text: 'Bored' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 2 directly says Siti felt excited.',
    },
    {
      id: 'la-4-3',
      question: 'What kind act made Ethan smile happily at the end?',
      options: [
        { id: 'a', text: 'Siti shared her tin of pineapple tarts with him.' },
        { id: 'b', text: 'Siti turned off the garden lights.' },
        { id: 'c', text: 'Ethan rode a bicycle home alone.' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 4 tells us Siti shared pineapple tarts so Ethan smiled happily.',
    },
  ],

  'wh-questions': [
    {
      id: 'la-5-1',
      question: 'WHO cycles with Kavita to Singapore Botanic Gardens?',
      options: [
        { id: 'a', text: 'Her mum' },
        { id: 'b', text: 'Her grandpa' },
        { id: 'c', text: 'Her classmate Arjun' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 1 says Kavita cycles with her mum.',
    },
    {
      id: 'la-5-2',
      question: 'WHERE do they spread their blue picnic mat?',
      options: [
        { id: 'a', text: 'Beside Symphony Lake under a shady rain tree' },
        { id: 'b', text: 'Beside the Merlion kiosk' },
        { id: 'c', text: 'Inside the Tiong Bahru cafe' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 2 gives the exact place: beside Symphony Lake.',
    },
    {
      id: 'la-5-3',
      question: 'WHAT snacks does Mum pack for their picnic?',
      options: [
        { id: 'a', text: 'Warm pandan pancakes and cold mango juice' },
        { id: 'b', text: 'Cheese pizza and potato fries' },
        { id: 'c', text: 'Curry puffs and chicken nuggets' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 3 lists warm pandan pancakes and cold mango juice.',
    },
  ],

  'sequence-events': [
    {
      id: 'la-6-1',
      question: 'What happened FIRST at Uncle Wong’s Tiong Bahru stall?',
      options: [
        { id: 'a', text: 'Uncle Wong toasted two crunchy slices of bread.' },
        { id: 'b', text: 'Lucas carried his tray to Grandpa.' },
        { id: 'c', text: 'Uncle Wong piled Milo powder on top of the drink.' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 1 starts with "First, Uncle Wong toasted two crunchy slices of bread".',
    },
    {
      id: 'la-6-2',
      question: 'Which step came BEFORE making the cold Milo Dinosaur?',
      options: [
        { id: 'a', text: 'Spreading green pandan kaya and butter on the warm toast' },
        { id: 'b', text: 'Sharing breakfast with Grandpa' },
        { id: 'c', text: 'Washing empty plates after eating' },
      ],
      correctOptionId: 'a',
      explanation: 'Spreading kaya and butter (Step 2: Next) happens right before making Milo Dinosaur (Step 3: Then).',
    },
    {
      id: 'la-6-3',
      question: 'Which order word shows the LAST event in a sequence?',
      options: [
        { id: 'a', text: 'Finally' },
        { id: 'b', text: 'First' },
        { id: 'c', text: 'Before' },
      ],
      correctOptionId: 'a',
      explanation: '"Finally" introduces the final step in the sequence.',
    },
  ],

  'vocabulary-context': [
    {
      id: 'la-7-1',
      question: 'In the Sentosa Beach story, what does "crimson" mean?',
      options: [
        { id: 'a', text: 'Bright deep red (like ripe watermelon)' },
        { id: 'b', text: 'Salty and dry' },
        { id: 'c', text: 'Tiny and loud' },
      ],
      correctOptionId: 'a',
      explanation: 'Juicy crimson watermelon wedges gives colour context for deep red.',
    },
    {
      id: 'la-7-2',
      question: 'What does "gleeful" mean when Arjun grinned from ear to ear?',
      options: [
        { id: 'a', text: 'Full of joy and very happy' },
        { id: 'b', text: 'Sad and tired' },
        { id: 'c', text: 'Cold and wet' },
      ],
      correctOptionId: 'a',
      explanation: '"Grinned from ear to ear" gives the clue that gleeful means full of joy.',
    },
    {
      id: 'la-7-3',
      question: 'What does "fragrant" describe about Dad’s chicken rice?',
      options: [
        { id: 'a', text: 'Having a pleasant, delicious smell' },
        { id: 'b', text: 'Frozen like ice' },
        { id: 'c', text: 'Broken into pieces' },
      ],
      correctOptionId: 'a',
      explanation: 'Fragrant describes food with a lovely warm scent.',
    },
  ],

  'simple-inferences': [
    {
      id: 'la-8-1',
      question: 'Why did Sam rub his palms together inside the East Coast Park cafe?',
      options: [
        { id: 'a', text: 'His hands felt chilly from the rainy, windy weather outside.' },
        { id: 'b', text: 'He was painting a picture with watercolours.' },
        { id: 'c', text: 'He wanted to lift up his bicycle.' },
      ],
      correctOptionId: 'a',
      explanation: 'Cool palms and chilly cheeks after wet weather show he was warming up.',
    },
    {
      id: 'la-8-2',
      question: 'How do we know the two cheese pizza slices were freshly cooked?',
      options: [
        { id: 'a', text: 'Warm steam floated up from the hot pizza.' },
        { id: 'b', text: 'They were covered in ice cubes.' },
        { id: 'c', text: 'Sam left them outside in the rain.' },
      ],
      correctOptionId: 'a',
      explanation: 'Steam floating up from hot pizza lets us infer they were fresh and warm.',
    },
    {
      id: 'la-8-3',
      question: 'Which two clues help us build an inference?',
      options: [
        { id: 'a', text: 'Text clues from the passage + what we already know' },
        { id: 'b', text: 'Guessing blindly without reading' },
        { id: 'c', text: 'Counting only the capital letters' },
      ],
      correctOptionId: 'a',
      explanation: 'Good readers combine story clues with real-world knowledge.',
    },
  ],

  'instructions-notices': [
    {
      id: 'la-9-1',
      question: 'What time does the Singapore Flyer Friendship Picnic start?',
      options: [
        { id: 'a', text: '9:30 a.m. on Friday, 23 May' },
        { id: 'b', text: '4:00 p.m. on Saturday' },
        { id: 'c', text: '7:15 p.m. on Tuesday' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 1 states Friday, 23 May, from 9:30 a.m. to 11:00 a.m.',
    },
    {
      id: 'la-9-2',
      question: 'What sweet treat is listed on the picnic snack box menu?',
      options: [
        { id: 'a', text: 'Sweet strawberry jelly cups' },
        { id: 'b', text: 'Green kaya toast' },
        { id: 'c', text: 'Boiled corn on sticks' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 3 lists crispy nuggets, mini sandwiches, and sweet strawberry jelly cups.',
    },
    {
      id: 'la-9-3',
      question: 'What is Step 3 in the picnic notice rules?',
      options: [
        { id: 'a', text: 'Bin empty snack boxes after eating.' },
        { id: 'b', text: 'Wash your hands.' },
        { id: 'c', text: 'Run around Gate B counter.' },
      ],
      correctOptionId: 'a',
      explanation: 'Step 3 reminds pupils to bin empty snack boxes cleanly after eating.',
    },
  ],

  'matching-descriptions': [
    {
      id: 'la-10-1',
      question: 'Noah loves salty, crunchy potato snacks served hot. Which Marina Barrage stall fits him?',
      options: [
        { id: 'a', text: 'Booth 2 — Crunchy Fry Hut' },
        { id: 'b', text: 'Booth 1 — Waffle Corner' },
        { id: 'c', text: 'Booth 3 — Rainbow Fruit Cart' },
      ],
      correctOptionId: 'a',
      explanation: 'Keywords "salty, crunchy potato" match golden potato fries at Crunchy Fry Hut.',
    },
    {
      id: 'la-10-2',
      question: 'Meilin wants a chilled, healthy snack made of mangoes and grapes. Which stall should she pick?',
      options: [
        { id: 'a', text: 'Booth 3 — Rainbow Fruit Cart' },
        { id: 'b', text: 'Booth 2 — Crunchy Fry Hut' },
        { id: 'c', text: 'Booth 1 — Waffle Corner' },
      ],
      correctOptionId: 'a',
      explanation: 'Chilled mango, grape, and honeydew skewers match Booth 3 — Rainbow Fruit Cart.',
    },
    {
      id: 'la-10-3',
      question: 'What is the best clue strategy when matching descriptions?',
      options: [
        { id: 'a', text: 'Spot matching keywords between the person and the booth details' },
        { id: 'b', text: 'Always choose the longest booth name' },
        { id: 'c', text: 'Ignore what the person enjoys' },
      ],
      correctOptionId: 'a',
      explanation: 'Matching keywords proves the exact right choice.',
    },
  ],

  'emails-messages-articles': [
    {
      id: 'la-11-1',
      question: 'Who is the receiver (To) of the Singapore River email?',
      options: [
        { id: 'a', text: 'Maya' },
        { id: 'b', text: 'Auntie Lin' },
        { id: 'c', text: 'Uncle Wong' },
      ],
      correctOptionId: 'a',
      explanation: 'The "To:" line shows maya.p2@studentmail.sg and the greeting says "Hi Maya".',
    },
    {
      id: 'la-11-2',
      question: 'Where and when will Maya board the bumboat?',
      options: [
        { id: 'a', text: 'At Clarke Quay at 4:00 p.m. this Saturday' },
        { id: 'b', text: 'At Marina Barrage at 8:00 a.m. on Tuesday' },
        { id: 'c', text: 'At Sentosa Beach on Sunday morning' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 2 gives both place and time: Clarke Quay at 4:00 p.m. this Saturday.',
    },
    {
      id: 'la-11-3',
      question: 'What two items did Auntie Lin remind Maya to bring?',
      options: [
        { id: 'a', text: 'Her sun hat and camera' },
        { id: 'b', text: 'A tin of pineapple tarts and scissors' },
        { id: 'c', text: 'Her scooter helmet and two plastic bottles' },
      ],
      correctOptionId: 'a',
      explanation: 'Scene 4 asks Maya to bring her sun hat and camera.',
    },
  ],
};
