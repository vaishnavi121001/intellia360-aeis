/**
 * Audio Manifest for Intellia360 Primary 2 English: Listening Skills.
 * Maps every audioId to organized pre-generated MP3 paths under public/audio/
 * and structured multi-speaker spoken turns.
 */
export const AUDIO_MANIFEST = {
  /* ==================== COMMON OWL PHRASES ==================== */
  'common-welcome': {
    folder: 'common',
    turns: [
      {
        file: 'audio/common/welcome-pip.mp3',
        speaker: 'Pip the Owl',
        voiceRole: 'owl',
        style: 'instruction',
        text: 'Hello, listening explorer! I am Pip the Owl. Put on your listening ears and explore eight fun listening lessons with me!',
      },
    ],
  },
  'common-correct': {
    folder: 'common',
    turns: [
      {
        file: 'audio/common/feedback-correct.mp3',
        speaker: 'Pip the Owl',
        voiceRole: 'owl',
        style: 'celebration',
        text: 'Hoo-hoo! Fantastic listening! You caught the right clue!',
      },
    ],
  },
  'common-retry': {
    folder: 'common',
    turns: [
      {
        file: 'audio/common/feedback-retry.mp3',
        speaker: 'Pip the Owl',
        voiceRole: 'owl',
        style: 'encouragement',
        text: 'Good try! Tap Play Audio again and listen closely for the clue.',
      },
    ],
  },
  'common-final-celebration': {
    folder: 'common',
    turns: [
      {
        file: 'audio/common/final-celebration.mp3',
        speaker: 'Pip the Owl',
        voiceRole: 'owl',
        style: 'celebration',
        text: 'Hooray! You completed all eight Primary 2 Listening Skills lessons! You are a Super Listening Explorer!',
      },
    ],
  },
  'common-objectives': {
    folder: 'common',
    turns: [
      {
        file: 'audio/common/objectives-intro.mp3',
        speaker: 'Pip the Owl',
        voiceRole: 'owl',
        style: 'instruction',
        text: 'Here are all eight listening skills you will master! Each lesson has an introduction, an animated story, and fun practice.',
      },
    ],
  },
  'common-dashboard': {
    folder: 'common',
    turns: [
      {
        file: 'audio/common/dashboard-intro.mp3',
        speaker: 'Pip the Owl',
        voiceRole: 'owl',
        style: 'instruction',
        text: 'Pick any listening lesson below to begin your adventure!',
      },
    ],
  },

  /* ==================== LESSON 01 ==================== */
  'l01-intro-welcome': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Hoo-hoo! Hello, friend! Today we are going to listen to everyday conversations at school and at home!' },
    ],
  },
  'l01-intro-discover': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/intro-discover-t1.mp3', speaker: 'Leo', voiceRole: 'speakerB', style: 'dialogueB', text: 'Good morning, Maya! Oh no, I left my green colouring pencil at home.' },
      { file: 'audio/lesson-01/intro-discover-t2.mp3', speaker: 'Maya', voiceRole: 'speakerA', style: 'dialogueA', text: 'Good morning, Leo! Do not worry. You can share my green pencil during art class.' },
    ],
  },
  'l01-story-1': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/story-scene-1-t1.mp3', speaker: 'Maya', voiceRole: 'speakerA', style: 'dialogueA', text: 'Good morning, Leo! Why are you carrying such a big stack of books?' },
      { file: 'audio/lesson-01/story-scene-1-t2.mp3', speaker: 'Leo', voiceRole: 'speakerB', style: 'dialogueB', text: 'Good morning, Maya! I am returning them to the school library.' },
    ],
  },
  'l01-story-2': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/story-scene-2-t1.mp3', speaker: 'Leo', voiceRole: 'speakerB', style: 'dialogueB', text: 'Oh no! I dropped two picture books!' },
      { file: 'audio/lesson-01/story-scene-2-t2.mp3', speaker: 'Maya', voiceRole: 'speakerA', style: 'dialogueA', text: 'Do not worry, Leo. Let me help you carry half of them.' },
    ],
  },
  'l01-story-3': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/story-scene-3-t1.mp3', speaker: 'Mrs Tan', voiceRole: 'speakerC', style: 'dialogueA', text: 'Thank you for being so helpful, Maya and Leo!' },
      { file: 'audio/lesson-01/story-scene-3-t2.mp3', speaker: 'Maya & Leo', voiceRole: 'speakerA', style: 'dialogueA', text: 'You are welcome, Mrs Tan!' },
    ],
  },
  'l01-story-4': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/story-scene-4-t1.mp3', speaker: 'Leo', voiceRole: 'speakerB', style: 'dialogueB', text: 'Let us play on the swings at recess!' },
      { file: 'audio/lesson-01/story-scene-4-t2.mp3', speaker: 'Maya', voiceRole: 'speakerA', style: 'dialogueA', text: 'Great idea! See you after English class!' },
    ],
  },
  'l01-act-01': {
    folder: 'lesson-01',
    turns: [{ file: 'audio/lesson-01/practice-01.mp3', speaker: 'Nadia', voiceRole: 'speakerA', style: 'dialogueA', text: 'Good morning, Tim! How are you today?' }],
  },
  'l01-act-02': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/practice-02-t1.mp3', speaker: 'Dad', voiceRole: 'speakerB', style: 'dialogueB', text: 'Hello! May I have one bunch of bananas and three red apples, please?' },
      { file: 'audio/lesson-01/practice-02-t2.mp3', speaker: 'Seller', voiceRole: 'speakerA', style: 'dialogueA', text: 'Sure! Here are your fresh bananas and apples in a paper bag.' },
    ],
  },
  'l01-act-03': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/practice-03-t1.mp3', speaker: 'Mei', voiceRole: 'speakerA', style: 'dialogueA', text: 'I love painting colourful flowers in my sketchbook every weekend!' },
      { file: 'audio/lesson-01/practice-03-t2.mp3', speaker: 'Eli', voiceRole: 'speakerB', style: 'dialogueB', text: 'That sounds fun! My favourite hobby is playing the guitar.' },
    ],
  },
  'l01-act-04': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/practice-04-t1.mp3', speaker: 'Zara', voiceRole: 'speakerA', style: 'dialogueA', text: 'Mum, can you help me tie my shoelaces before we leave?' },
      { file: 'audio/lesson-01/practice-04-t2.mp3', speaker: 'Mum', voiceRole: 'speakerC', style: 'dialogueA', text: 'Of course, Zara. Put your foot on the small stool.' },
    ],
  },
  'l01-act-05': {
    folder: 'lesson-01',
    turns: [
      { file: 'audio/lesson-01/practice-05-t1.mp3', speaker: 'Kiran', voiceRole: 'speakerB', style: 'dialogueB', text: 'Excuse me, Chloe, may I borrow your ruler for maths?' },
      { file: 'audio/lesson-01/practice-05-t2.mp3', speaker: 'Chloe', voiceRole: 'speakerA', style: 'dialogueA', text: 'Here you go, Kiran! You can use it.' },
      { file: 'audio/lesson-01/practice-05-t3.mp3', speaker: 'Kiran', voiceRole: 'speakerB', style: 'dialogueB', text: 'Thank you for lending me your ruler after maths!' },
    ],
  },

  /* ==================== LESSON 02 ==================== */
  'l02-intro-welcome': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Welcome back, super listener! Today we will train our ears to catch one exact detail inside a sentence!' }],
  },
  'l02-intro-discover': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/intro-discover.mp3', speaker: 'Miss Lin', voiceRole: 'speakerA', style: 'narration', text: 'Good afternoon, Primary 2. Tomorrow we will use red crayons and green paper in class, so please remember to bring your yellow folder.' }],
  },
  'l02-story-1': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/story-scene-1.mp3', speaker: 'Miss Devi', voiceRole: 'speakerA', style: 'narration', text: 'Our school Kindness Day will be this Thursday morning in the School Hall, not on the field.' }],
  },
  'l02-story-2': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/story-scene-2.mp3', speaker: 'Miss Devi', voiceRole: 'speakerA', style: 'narration', text: 'Last year we wore blue shirts, but this year every Primary 2 pupil should wear a bright green T-shirt.' }],
  },
  'l02-story-3': {
    folder: 'lesson-02',
    turns: [
      { file: 'audio/lesson-02/story-scene-3-t1.mp3', speaker: 'Hana', voiceRole: 'speakerC', style: 'dialogueA', text: 'Miss Devi, do we need to bring markers?' },
      { file: 'audio/lesson-02/story-scene-3-t2.mp3', speaker: 'Miss Devi', voiceRole: 'speakerA', style: 'dialogueA', text: 'Markers and glue are on your tables. Please bring only one handmade paper heart.' },
    ],
  },
  'l02-story-4': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/story-scene-4.mp3', speaker: 'Miss Devi', voiceRole: 'speakerA', style: 'narration', text: 'After singing our kindness song, everyone will enjoy warm banana muffins together!' }],
  },
  'l02-act-01': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/practice-01.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Our class pet is a tiny brown hamster named Peanut. He sleeps in a blue cage beside the window.' }],
  },
  'l02-act-02': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/practice-02.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'For our picnic, Ali brought sandwiches, Mei brought sweet grapes, and Sam brought cold lemonade for everyone.' }],
  },
  'l02-act-03': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/practice-03.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Mum’s shopping list has bread, butter, eggs, and carrots. She crossed out butter because Dad already bought some yesterday.' }],
  },
  'l02-act-04': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/practice-04.mp3', speaker: 'Amir', voiceRole: 'speakerB', style: 'narration', text: 'I wanted banana muffins for recess, but my sister ate them all! Luckily, I packed sweet red apple slices in my lunchbox.' }],
  },
  'l02-act-05': {
    folder: 'lesson-02',
    turns: [{ file: 'audio/lesson-02/practice-05.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'The school book fair is open in the Hall, not in the library, this Friday from nine o’clock until noon.' }],
  },

  /* ==================== LESSON 03 ==================== */
  'l03-intro-welcome': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Today, we are going to become super listeners! Listen carefully and discover the names, places, and numbers people say.' }],
  },
  'l03-intro-discover': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/intro-discover.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'narration', text: 'Good morning, boys and girls. Please walk quietly to Music Room 14, where Mr Raja is waiting for you.' }],
  },
  'l03-story-1': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/story-scene-1.mp3', speaker: 'Mr Kumar', voiceRole: 'speakerB', style: 'narration', text: 'Mr Kumar checks the outing list. Today, twenty pupils from Class 2A are going on our exciting outing!' }],
  },
  'l03-story-2': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/story-scene-2.mp3', speaker: 'Mr Kumar', voiceRole: 'speakerB', style: 'narration', text: 'Our yellow bus will drive us to River Zoo! Please line up at Gate 3 by nine fifteen.' }],
  },
  'l03-story-3': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/story-scene-3.mp3', speaker: 'Nadia', voiceRole: 'speakerA', style: 'dialogueA', text: 'Look, Omar! I can count four tall giraffes eating green leaves!' }],
  },
  'l03-story-4': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/story-scene-4.mp3', speaker: 'Mr Kumar', voiceRole: 'speakerB', style: 'narration', text: 'Great job staying together! Let us board Bus 12 at two thirty to return to school.' }],
  },
  'l03-act-01': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/practice-01.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Kavita lives near Sunny Park and walks to school every morning.' }],
  },
  'l03-act-02': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/practice-02.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'The helpers placed thirty small chairs in the school hall.' }],
  },
  'l03-act-03': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/practice-03.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Look for Farid at the basketball court. Meet Miss Tan outside the bookshop, and Priya is reading in the library.' }],
  },
  'l03-act-04': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/practice-04.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Take Bus 17 from the Green Gate. The bus leaves at eight thirty in the morning.' }],
  },
  'l03-act-05': {
    folder: 'lesson-03',
    turns: [{ file: 'audio/lesson-03/practice-05.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'There are fifteen red apples and fifty green grapes in the fruit basket.' }],
  },

  /* ==================== LESSON 04 ==================== */
  'l04-intro-welcome': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Hoo-hoo! Listening helps us know what to do! Let us listen for action words and follow steps in order.' }],
  },
  'l04-intro-discover': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/intro-discover.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'instruction', text: 'Listen carefully. Put the red ball under the table.' }],
  },
  'l04-story-1': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/story-scene-1.mp3', speaker: 'Miss Wong', voiceRole: 'speakerA', style: 'instruction', text: 'Let us tidy your desk step by step! First, put the red book on the top shelf.' }],
  },
  'l04-story-2': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/story-scene-2.mp3', speaker: 'Miss Wong', voiceRole: 'speakerA', style: 'instruction', text: 'Next, pick up the blue pencil and place it inside the yellow cup.' }],
  },
  'l04-story-3': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/story-scene-3.mp3', speaker: 'Miss Wong', voiceRole: 'speakerA', style: 'instruction', text: 'Now slide the small yellow star box beside the big green folder so nothing falls.' }],
  },
  'l04-story-4': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/story-scene-4.mp3', speaker: 'Ali', voiceRole: 'speakerB', style: 'dialogueB', text: 'Look at my neat desk! Listening carefully made tidying easy!' }],
  },
  'l04-act-01': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/practice-01.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'instruction', text: 'Put the red book on the top shelf.' }],
  },
  'l04-act-02': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/practice-02.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'instruction', text: 'Pick up the blue ball and place it beside the yellow box.' }],
  },
  'l04-act-03': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/practice-03.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'instruction', text: 'First, close your workbook. Then, tuck your chair under the desk. Finally, line up quietly at the door.' }],
  },
  'l04-act-04': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/practice-04.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'instruction', text: 'Move the yellow star under the moon.' }],
  },
  'l04-act-05': {
    folder: 'lesson-04',
    turns: [{ file: 'audio/lesson-04/practice-05.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'instruction', text: 'Point to the clock on the wall before clapping your hands twice.' }],
  },

  /* ==================== LESSON 05 ==================== */
  'l05-intro-welcome': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Attention, listening friends! When a speaker makes an announcement, listen for where it happens and what listeners must do.' }],
  },
  'l05-intro-discover': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/intro-discover.mp3', speaker: 'Principal', voiceRole: 'announcer', style: 'announcement', text: 'Good morning, pupils. Because it is raining outside, morning assembly will be inside the School Hall today.' }],
  },
  'l05-story-1': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/story-scene-1.mp3', speaker: 'Principal Lee', voiceRole: 'announcer', style: 'announcement', text: 'Good morning, pupils! Light rain has started over our school courtyard.' }],
  },
  'l05-story-2': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/story-scene-2.mp3', speaker: 'Principal Lee', voiceRole: 'announcer', style: 'announcement', text: 'Please walk calmly along the sheltered walkway into the School Hall for assembly today.' }],
  },
  'l05-story-3': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/story-scene-3.mp3', speaker: 'Office', voiceRole: 'announcer', style: 'announcement', text: 'Also, a small blue umbrella with stars was found near the canteen. Please collect it from the General Office after assembly.' }],
  },
  'l05-story-4': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/story-scene-4.mp3', speaker: 'Zara', voiceRole: 'speakerA', style: 'dialogueA', text: 'Good thing we listened to the announcement right away!' }],
  },
  'l05-act-01': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/practice-01.mp3', speaker: 'Office', voiceRole: 'announcer', style: 'announcement', text: 'Attention, please. A blue water bottle with dinosaur stickers was found on the field. The owner may collect it from the General Office during recess.' }],
  },
  'l05-act-02': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/practice-02.mp3', speaker: 'Librarian', voiceRole: 'announcer', style: 'announcement', text: 'Library notice! The school library will close early at one o’clock today for shelf cleaning.' }],
  },
  'l05-act-03': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/practice-03.mp3', speaker: 'Announcer', voiceRole: 'announcer', style: 'announcement', text: 'Weather alert! Heavy rain is falling outside. All pupils must stay under the sheltered walkways until parents arrive.' }],
  },
  'l05-act-04': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/practice-04.mp3', speaker: 'Announcer', voiceRole: 'announcer', style: 'announcement', text: 'Reminder for Bus 4 riders: Today Bus 4 will wait at Gate B instead of Gate A.' }],
  },
  'l05-act-05': {
    folder: 'lesson-05',
    turns: [{ file: 'audio/lesson-05/practice-05.mp3', speaker: 'Announcer', voiceRole: 'announcer', style: 'announcement', text: 'Classroom reminder: Tomorrow is Recycling Day. Bring two clean plastic bottles or old newspapers to your classroom bin.' }],
  },

  /* ==================== LESSON 06 ==================== */
  'l06-intro-welcome': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Let us use our ears to guide our eyes! Listen closely for colour, shape, count, and position clues.' }],
  },
  'l06-intro-discover': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/intro-discover.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Look for the picture with an orange cat sitting on top of a green mat.' }],
  },
  'l06-story-1': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/story-scene-1.mp3', speaker: 'Emma', voiceRole: 'speakerA', style: 'dialogueA', text: 'Guess my card, Luke! In my picture, a bright red ball sits under a brown table.' }],
  },
  'l06-story-2': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/story-scene-2.mp3', speaker: 'Luke', voiceRole: 'speakerB', style: 'dialogueB', text: 'My card has one big blue circle and two bright yellow stars beside it!' }],
  },
  'l06-story-3': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/story-scene-3.mp3', speaker: 'Emma', voiceRole: 'speakerA', style: 'dialogueA', text: 'Here is a tricky one! An orange cat is sitting neatly on a round green mat!' }],
  },
  'l06-story-4': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/story-scene-4.mp3', speaker: 'Luke', voiceRole: 'speakerB', style: 'dialogueB', text: 'Checking colour, number, and position finds the right picture every time!' }],
  },
  'l06-act-01': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/practice-01.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Pick the picture with a red ball resting on top of a brown table.' }],
  },
  'l06-act-02': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/practice-02.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Find the picture showing one yellow square and two green triangles.' }],
  },
  'l06-act-03': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/practice-03.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'The blue umbrella belongs beside the yellow rain boots.' }],
  },
  'l06-act-04': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/practice-04.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Find the picture showing a girl watering a yellow flower and a red flower.' }],
  },
  'l06-act-05': {
    folder: 'lesson-06',
    turns: [{ file: 'audio/lesson-06/practice-05.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Look for the cute brown dog wearing a red hat.' }],
  },

  /* ==================== LESSON 07 ==================== */
  'l07-intro-welcome': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Hoo-hoo! People love different foods, games, and hobbies. Listen closely for words like like, do not like, and my favourite!' }],
  },
  'l07-intro-discover': {
    folder: 'lesson-07',
    turns: [
      { file: 'audio/lesson-07/intro-discover-t1.mp3', speaker: 'Aisha', voiceRole: 'speakerA', style: 'dialogueA', text: 'I love eating cold watermelon on hot days!' },
      { file: 'audio/lesson-07/intro-discover-t2.mp3', speaker: 'Kai', voiceRole: 'speakerB', style: 'dialogueB', text: 'Watermelon is nice, but my favourite fruit is mango.' },
    ],
  },
  'l07-story-1': {
    folder: 'lesson-07',
    turns: [
      { file: 'audio/lesson-07/story-scene-1-t1.mp3', speaker: 'Siti', voiceRole: 'speakerA', style: 'dialogueA', text: 'I love sweet mangoes best!' },
      { file: 'audio/lesson-07/story-scene-1-t2.mp3', speaker: 'Noah', voiceRole: 'speakerB', style: 'dialogueB', text: 'Mangoes are nice, but I prefer juicy watermelon.' },
    ],
  },
  'l07-story-2': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/story-scene-2.mp3', speaker: 'Mei', voiceRole: 'speakerC', style: 'dialogueA', text: 'I do not like spicy noodles because they make my tongue tingle! I like plain rice buns instead.' }],
  },
  'l07-story-3': {
    folder: 'lesson-07',
    turns: [
      { file: 'audio/lesson-07/story-scene-3-t1.mp3', speaker: 'Noah', voiceRole: 'speakerB', style: 'dialogueB', text: 'After eating, I enjoy kicking my football on the grass.' },
      { file: 'audio/lesson-07/story-scene-3-t2.mp3', speaker: 'Mei', voiceRole: 'speakerC', style: 'dialogueA', text: 'Reading animal storybooks is my favourite!' },
    ],
  },
  'l07-story-4': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/story-scene-4.mp3', speaker: 'Narrator', voiceRole: 'narrator', style: 'narration', text: 'Everyone laughs together. Having different favourites makes picnic time even more fun!' }],
  },
  'l07-act-01': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/practice-01.mp3', speaker: 'Mei', voiceRole: 'speakerA', style: 'dialogueA', text: 'I do not enjoy rainy days because I cannot play outside on the slide.' }],
  },
  'l07-act-02': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/practice-02.mp3', speaker: 'Dan', voiceRole: 'speakerB', style: 'dialogueB', text: 'My sister loves dancing, but I prefer drawing animals to dancing.' }],
  },
  'l07-act-03': {
    folder: 'lesson-07',
    turns: [
      { file: 'audio/lesson-07/practice-03-t1.mp3', speaker: 'Nora', voiceRole: 'speakerA', style: 'dialogueA', text: 'I love strawberry ice cream best!' },
      { file: 'audio/lesson-07/practice-03-t2.mp3', speaker: 'Ben', voiceRole: 'speakerB', style: 'dialogueB', text: 'Really? I prefer vanilla ice cream to strawberry.' },
    ],
  },
  'l07-act-04': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/practice-04.mp3', speaker: 'Miss Chen', voiceRole: 'speakerC', style: 'dialogueA', text: 'I think our school garden looks very neat and cheerful!' }],
  },
  'l07-act-05': {
    folder: 'lesson-07',
    turns: [{ file: 'audio/lesson-07/practice-05.mp3', speaker: 'Ravi', voiceRole: 'speakerB', style: 'dialogueB', text: 'After school, I love sitting under a shady tree and reading animal storybooks.' }],
  },

  /* ==================== LESSON 08 ==================== */
  'l08-intro-welcome': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/intro-welcome.mp3', speaker: 'Pip the Owl', voiceRole: 'owl', style: 'instruction', text: 'Welcome to our final mission! Good listeners can catch key facts and jot them neatly onto a note card!' }],
  },
  'l08-intro-discover': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/intro-discover.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'narration', text: 'Class 2B is going on a nature trip! We will visit the Botanic Gardens next Tuesday morning.' }],
  },
  'l08-story-1': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/story-scene-1.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'narration', text: 'Our fun Science Day will be on Friday!' }],
  },
  'l08-story-2': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/story-scene-2.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'narration', text: 'We will meet at the Eco Garden at ten o’clock in the morning.' }],
  },
  'l08-story-3': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/story-scene-3.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'narration', text: 'Please bring three clean plastic cups for our bean seed experiment!' }],
  },
  'l08-story-4': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/story-scene-4.mp3', speaker: 'Rani', voiceRole: 'speakerC', style: 'dialogueA', text: 'I checked my finished note: Friday, Eco Garden, ten o’clock, three cups!' }],
  },
  'l08-act-01': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/practice-01.mp3', speaker: 'Teacher', voiceRole: 'speakerA', style: 'narration', text: 'School Trip Note: Primary 2 pupils will visit the Bird Park on Friday.' }],
  },
  'l08-act-02': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/practice-02.mp3', speaker: 'Ethan', voiceRole: 'speakerB', style: 'narration', text: 'Hello! You are invited to Ethan’s birthday party this Saturday. The party starts at 3:00 pm at Maple Park.' }],
  },
  'l08-act-03': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/practice-03.mp3', speaker: 'Grandma', voiceRole: 'speakerC', style: 'narration', text: 'Tom, please help Grandma buy six eggs and two loaves of bread from the shop.' }],
  },
  'l08-act-04': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/practice-04.mp3', speaker: 'Coach Ali', voiceRole: 'speakerB', style: 'narration', text: 'Saturday Football Club meets at 9:00 with Coach Ali at the School Field.' }],
  },
  'l08-act-05': {
    folder: 'lesson-08',
    turns: [{ file: 'audio/lesson-08/practice-05.mp3', speaker: 'Miss Lin', voiceRole: 'speakerA', style: 'narration', text: 'Class Trip to the City Zoo! Our trip is on Thursday, and every pupil must bring 2 water bottles.' }],
  },
};

export function getAudioEntry(audioId) {
  return AUDIO_MANIFEST[audioId] || null;
}

export function formatTranscript(audioId) {
  const entry = AUDIO_MANIFEST[audioId];
  if (!entry) return '';
  return entry.turns
    .map((t) => (t.speaker && t.speaker !== 'Narrator' ? `${t.speaker}: ${t.text}` : t.text))
    .join(' ');
}
