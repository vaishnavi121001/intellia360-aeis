export const S01_DATA = {
  id: 'S-01',
  title: 'Introducing Myself',
  themeName: 'My Introduction Garden',
  owlIntro:
    'Welcome to My Introduction Garden! Tap the cards to meet Maya, then build your own introduction!',
  character: {
    name: 'Maya',
    age: 7,
    favouriteColour: 'Blue',
    hobby: 'drawing',
    exampleSpeech:
      'Hello! My name is Maya. I am 7 years old. My favourite colour is blue. I love drawing.',
  },
  profileCards: [
    {
      id: 'name',
      label: 'Name',
      value: 'Maya',
      sentence: 'My name is Maya.',
      accent: '#1F5FBF',
      bgTint: '#E8F0FE',
    },
    {
      id: 'age',
      label: 'Age',
      value: '7 years old',
      sentence: 'I am 7 years old.',
      accent: '#0F766E',
      bgTint: '#E6F4F1',
    },
    {
      id: 'colour',
      label: 'Favourite Colour',
      value: 'Blue',
      sentence: 'My favourite colour is blue.',
      accent: '#1F5FBF',
      bgTint: '#E8F0FE',
    },
    {
      id: 'hobby',
      label: 'What I Love',
      value: 'Drawing',
      sentence: 'I love drawing.',
      accent: '#D97706',
      bgTint: '#FFF5D6',
    },
  ],
  builderOptions: {
    ages: ['7', '8'],
    colours: [
      { id: 'red', label: 'Red', hex: '#EF4444' },
      { id: 'blue', label: 'Blue', hex: '#1F5FBF' },
      { id: 'yellow', label: 'Yellow', hex: '#FFC83D' },
      { id: 'green', label: 'Green', hex: '#10B981' },
      { id: 'pink', label: 'Pink', hex: '#EC4899' },
      { id: 'purple', label: 'Purple', hex: '#8B5CF6' },
    ],
    hobbies: [
      { id: 'drawing', label: 'Drawing' },
      { id: 'reading', label: 'Reading' },
      { id: 'dancing', label: 'Dancing' },
      { id: 'singing', label: 'Singing' },
      { id: 'football', label: 'Playing football' },
      { id: 'animals', label: 'Playing with animals' },
    ],
  },
  speakingPractice: {
    instruction:
      'Look at your big speech bubble and introduce yourself aloud to Ollie the Owl!',
    sentenceStarters: [
      'My name is...',
      'I am ... years old.',
      'My favourite colour is...',
      'I love...',
    ],
  },
};
