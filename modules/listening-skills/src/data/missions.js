/**
 * Listening missions — 3 flagship wrappers from the Intellia360 Primary 2
 * English Gamification Redesign §7.1 (Map Navigator, Ticket Desk,
 * Conversation Café).
 *
 * Audio uses the browser Speech Synthesis API at runtime so the mission
 * works without pre-recorded files.
 */

export const LISTENING_MISSIONS = [
  {
    id: 'lm-map-navigator',
    skill: 'Follow instructions',
    world: 'Sound Scout Station',
    title: 'Map Navigator',
    summary: 'Listen to the directions and walk the helper from start to the library.',
    color: '#3647d4',
    tags: ['instructions', 'audio'],
    steps: [
      { kind: 'brief', text: 'Help the school helper find the library by listening carefully to the route.' },
      { kind: 'discover', text: 'Listen for action words (walk, turn, stop) and place words (past, at, the library).' },
      { kind: 'tryTogether', text: 'Tap Listen, then tap the first stop.', activityKind: 'navigator' },
      { kind: 'play', text: 'Three stops in order — tap each location as it is named.', activityKind: 'navigator' },
      { kind: 'guided', text: 'You may tap Listen again any time.', activityKind: 'navigator' },
      { kind: 'challenge', text: 'If you miss a stop, hit Reset and listen again.', activityKind: 'navigator' },
      { kind: 'checkpoint', text: 'All three stops in the right order — then you\'ve mastered it!', activityKind: 'navigator' },
      { kind: 'celebrate', text: 'Route complete! Map Navigator sticker earned 🗺️' },
    ],
    activity: {
      kind: 'navigator',
      line: 'Walk past the canteen. Turn left at the playground. Stop at the library.',
      startLabel: 'School gate',
      steps: [
        { toId: 'canteen', toLabel: 'Canteen' },
        { toId: 'playground', toLabel: 'Playground' },
        { toId: 'library', toLabel: 'Library' },
      ],
      successMessage: 'You followed the route — the helper reached the library!',
      hint: 'The route is: past the canteen → turn at the playground → stop at the library.',
    },
  },
  {
    id: 'lm-ticket-desk',
    skill: 'Names, places & numbers',
    world: 'Sound Scout Station',
    title: 'Ticket Desk',
    summary: 'Fill the visitor pass with details you hear in the announcement.',
    color: '#0f766e',
    tags: ['names', 'numbers', 'notes'],
    steps: [
      { kind: 'brief', text: 'A visitor is here. Fill the ticket with the right name, date and time.' },
      { kind: 'discover', text: 'Listen for names (one word, capital letter), days (Monday–Sunday) and numbers.' },
      { kind: 'tryTogether', text: 'Tap Listen, then fill each row.', activityKind: 'ticket' },
      { kind: 'play', text: 'All three fields must be right to issue the pass.', activityKind: 'ticket' },
      { kind: 'guided', text: 'You can listen as many times as you like.', activityKind: 'ticket' },
      { kind: 'challenge', text: 'If a row is wrong, tap the right choice — the ticket updates.', activityKind: 'ticket' },
      { kind: 'checkpoint', text: 'All three green ✓ — ticket issued!', activityKind: 'ticket' },
      { kind: 'celebrate', text: 'Ticket issued! Ticket Scout sticker earned 🎫' },
    ],
    activity: {
      kind: 'ticket',
      line: 'Hello, my name is Ravi. I would like to visit on Monday at three o\'clock.',
      fields: [
        { id: 'name', label: 'Visitor name', options: ['Ravi', 'Maya', 'Tom'], correct: 'Ravi' },
        { id: 'day', label: 'Day', options: ['Monday', 'Wednesday', 'Friday'], correct: 'Monday' },
        { id: 'time', label: 'Time', options: ['2 o\'clock', '3 o\'clock', '4 o\'clock'], correct: '3 o\'clock' },
      ],
      successMessage: 'Perfect pass — name, day and time all right!',
      hint: 'Listen again — one detail is not quite right.',
    },
  },
  {
    id: 'lm-conversation-cafe',
    skill: 'Everyday conversations',
    world: 'Sound Scout Station',
    title: 'Conversation Café',
    summary: 'Order the two speakers\' lines in the right sequence.',
    color: '#c2740f',
    tags: ['dialogue', 'sequence'],
    steps: [
      { kind: 'brief', text: 'Two friends are chatting at the café. Which line came first?' },
      { kind: 'discover', text: 'Greetings usually come first, then a question, then an answer.' },
      { kind: 'tryTogether', text: 'Listen to each line, then put them in order.', activityKind: 'cafe' },
      { kind: 'play', text: 'Use ▲ and ▼ to reorder.', activityKind: 'cafe' },
      { kind: 'guided', text: 'Think: who said hi first? Who answered?', activityKind: 'cafe' },
      { kind: 'challenge', text: 'Both lines in position — then the chat makes sense.', activityKind: 'cafe' },
      { kind: 'checkpoint', text: 'Lines ordered right — mission mastered.', activityKind: 'cafe' },
      { kind: 'celebrate', text: 'Chat sorted! Café Chatter sticker earned ☕' },
    ],
    activity: {
      kind: 'cafe',
      lines: [
        { id: 'l1', speaker: 'Amy', text: 'Hi Sam! What would you like to drink?' },
        { id: 'l2', speaker: 'Sam', text: 'I\'d like an orange juice, please.' },
        { id: 'l3', speaker: 'Amy', text: 'Coming right up!' },
      ],
      successMessage: 'The conversation flows correctly!',
      hint: 'Greetings and questions come before answers.',
    },
  },
];

export function getListeningMission(id) {
  return LISTENING_MISSIONS.find((m) => m.id === id);
}
