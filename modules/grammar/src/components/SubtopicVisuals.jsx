// 24 bespoke, crisp, low-text SVG visual diagrams (2 per lesson × 12 lessons)
export function SubtopicVisual({ id }) {
  const card = (x, w, title, sub, ex, bg, stroke) => (
    <g key={title} transform={`translate(${x},12)`}>
      <rect width={w} height="92" rx="14" fill={bg} stroke={stroke} strokeWidth="2.4" />
      <text x={w / 2} y="32" textAnchor="middle" fill={stroke} fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">{title}</text>
      <text x={w / 2} y="54" textAnchor="middle" fill="#1E1B4B" fontFamily="Andika,sans-serif" fontSize="12" fontWeight="700">{sub}</text>
      <text x={w / 2} y="76" textAnchor="middle" fill="#475569" fontFamily="Andika,sans-serif" fontSize="11.5">{ex}</text>
    </g>
  );

  switch (id) {
    /* 1. NOUN */
    case 'noun-types':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Five types of nouns" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(6, 112, 'Common', 'Everyday', 'girl · park', '#EEF2FF', '#4F46E5')}
          {card(125, 112, 'Proper', 'Special', 'Maya · India', '#EFF6FF', '#1D4ED8')}
          {card(244, 112, 'Collective', 'Group', 'team · flock', '#F5F3FF', '#7C3AED')}
          {card(363, 112, 'Abstract', 'Feeling', 'joy · kindness', '#FFFBEB', '#B45309')}
          {card(482, 112, 'Material', 'Made of', 'gold · wood', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'noun-gender-plural':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Noun gender and singular plural rules" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'Masculine', 'Male', 'king · boy', '#EFF6FF', '#1D4ED8')}
          {card(156, 138, 'Feminine', 'Female', 'queen · girl', '#FDF2F8', '#BE185D')}
          {card(304, 138, 'Common', 'Either', 'teacher · doctor', '#F0FDFA', '#0F766E')}
          {card(452, 140, 'Neuter', 'Non-living', 'desk · lamp', '#F1F5F9', '#475569')}
        </svg>
      );

    /* 2. PRONOUN */
    case 'pronoun-personal':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Personal and possessive pronouns" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 184, 'Subject', 'Does action', 'I · he · she · they', '#EEF2FF', '#4F46E5')}
          {card(208, 184, 'Object', 'Gets action', 'me · him · her · them', '#F0FDFA', '#0F766E')}
          {card(408, 184, 'Possessive', 'Shows owner', 'mine · yours · hers', '#FFFBEB', '#B45309')}
        </svg>
      );
    case 'pronoun-demo':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Demonstrative pronouns near and far" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'THIS', 'Near · 1', 'This is my pen.', '#E8F8EE', '#15803D')}
          {card(156, 138, 'THESE', 'Near · 2+', 'These are pens.', '#F0FDFA', '#0F766E')}
          {card(304, 138, 'THAT', 'Far · 1', 'That is a kite.', '#F5F3FF', '#6D28D9')}
          {card(452, 140, 'THOSE', 'Far · 2+', 'Those are kites.', '#EFF6FF', '#1D4ED8')}
        </svg>
      );

    /* 3. VERB */
    case 'verb-action':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Action and main verbs" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Action Verb', 'Physical or mental action', 'run · jump · read · think', '#F5F3FF', '#6D28D9')}
          {card(312, 276, 'Main Verb', 'Core meaning in sentence', 'Mei is READING a comic.', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'verb-helping':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Helping verbs support the main verb" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Helping Verb', 'Stands before main verb', 'is · am · are · was · were', '#FFFBEB', '#B45309')}
          <text x="208" y="64" textAnchor="middle" fill="#6D28D9" fontFamily="Nunito,sans-serif" fontSize="28" fontWeight="800">+</text>
          {card(226, 180, 'Main Verb', 'Carries the action', 'reading · playing · sing', '#EEF2FF', '#4F46E5')}
          <text x="424" y="64" textAnchor="middle" fill="#15803D" fontFamily="Nunito,sans-serif" fontSize="28" fontWeight="800">=</text>
          {card(442, 148, 'Verb Team', 'Shows full tense', 'is reading ✓', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 4. ADJECTIVE */
    case 'adj-quality':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Adjectives of quality describe what kind" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'Size', 'How big?', 'tall · tiny · wide', '#EEF2FF', '#4F46E5')}
          {card(156, 138, 'Colour', 'What shade?', 'golden · bright red', '#FDF2F8', '#BE185D')}
          {card(304, 138, 'Taste', 'How tasty?', 'sweet · sour', '#FFFBEB', '#B45309')}
          {card(452, 140, 'Feeling', 'What kind?', 'brave · kind · happy', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'adj-qty-num':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Adjectives of quantity versus number" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Quantity (How MUCH?)', 'Uncountable things', 'some rice · much water · little salt', '#F0FDFA', '#0F766E')}
          {card(312, 276, 'Number (How MANY?)', 'Countable items & order', 'three trophies · two eggs · first prize', '#EEF2FF', '#4F46E5')}
        </svg>
      );

    /* 5. ADVERB */
    case 'adv-manner':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Adverbs of manner explain how" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Ask: HOW?', 'Describes the action', 'The snail moved slowly.', '#EEF2FF', '#4F46E5')}
          {card(210, 180, '-ly Adverbs', 'Most end in -ly', 'quietly · neatly · happily', '#F0FDFA', '#0F766E')}
          {card(410, 180, 'Specials', 'No -ly needed!', 'fast · hard · well', '#FFFBEB', '#B45309')}
        </svg>
      );
    case 'adv-time-place':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Adverbs of time and place" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Time · WHEN?', 'Tells when action happens', 'now · early · yesterday · tomorrow', '#F5F3FF', '#6D28D9')}
          {card(312, 276, 'Place · WHERE?', 'Tells where action happens', 'here · there · outside · upstairs', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 6. ARTICLES */
    case 'articles-a-an':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Use a before consonant sounds and an before vowel sounds" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'A + Consonant Sound', 'Any one singular noun', 'a book · a dog · a uniform (“yoo”)', '#EFF6FF', '#1D4ED8')}
          {card(312, 276, 'AN + Vowel Sound', 'a, e, i, o, u sound!', 'an apple · an egg · an hour (silent h)', '#E8F8EE', '#15803D')}
        </svg>
      );
    case 'articles-the':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="When to use the" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Unique (1 Only)', 'Everyone knows it', 'the sun · the moon · the sky', '#FFFBEB', '#B45309')}
          {card(210, 180, 'Mentioned Again', 'Second time we name it', 'a dog → the dog', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Specific Thing', 'One exact item', 'Close the classroom door.', '#F0FDFA', '#0F766E')}
        </svg>
      );

    /* 7. PREPOSITION */
    case 'prep-place-time':
      return (
        <svg viewBox="0 0 600 144" role="img" aria-label="AT ON IN Time Pyramid" style={{ width: '100%', maxWidth: 520, margin: '0 auto' }}>
          <polygon points="300,8 228,52 372,52" fill="#6D28D9" />
          <text x="300" y="40" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14" fontWeight="800">AT · 7:30 am</text>
          <polygon points="222,58 378,58 430,96 170,96" fill="#0F766E" />
          <text x="300" y="83" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">ON · Monday · 5 May</text>
          <polygon points="164,102 436,102 492,138 108,138" fill="#1D4ED8" />
          <text x="300" y="126" textAnchor="middle" fill="#FFFFFF" fontFamily="Nunito,sans-serif" fontSize="14.5" fontWeight="800">IN · June · 2026 · Morning</text>
        </svg>
      );
    case 'prep-direction':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Direction prepositions show movement" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'to / towards', 'Moving ahead →', 'walk to school', '#EEF2FF', '#4F46E5')}
          {card(156, 138, 'into / onto', 'Entering / landing', 'jump into pool', '#F0FDFA', '#0F766E')}
          {card(304, 138, 'across / over', 'One side to other', 'across the bridge', '#FFFBEB', '#B45309')}
          {card(452, 140, 'up / down', 'Higher / lower', 'climb up the hill', '#FDF2F8', '#BE185D')}
        </svg>
      );

    /* 8. CONJUNCTION */
    case 'conj-basic':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="and adds, but contrasts, or gives a choice" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'AND (+)', 'Add similar ideas', 'apples and bananas', '#E8F8EE', '#15803D')}
          {card(210, 180, 'BUT (↔)', 'Opposite surprise', 'small, but heavy', '#FFFBEB', '#B45309')}
          {card(410, 180, 'OR (?)', 'Pick a choice', 'milk or juice?', '#EFF6FF', '#1D4ED8')}
        </svg>
      );
    case 'conj-why-so':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="because explains why; so shows result" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'BECAUSE (Why?)', 'Gives the REASON', 'Stayed home because it rained.', '#F5F3FF', '#6D28D9')}
          {card(312, 276, 'SO (What next?)', 'Shows the RESULT', 'It rained, so we stayed home.', '#F0FDFA', '#0F766E')}
        </svg>
      );

    /* 9. TENSES */
    case 'tenses-three':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Past, Present and Future timeline" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'PAST (Finished)', 'yesterday · ago', 'Sam baked muffins.', '#F5F3FF', '#6D28D9')}
          {card(210, 180, 'PRESENT (Habit/Now)', 'every day · always', 'Riya reads daily.', '#F0FDFA', '#0F766E')}
          {card(410, 180, 'FUTURE (Later)', 'tomorrow · soon', 'We will plant seeds.', '#EFF6FF', '#1D4ED8')}
        </svg>
      );
    case 'tenses-patterns':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Basic sentence patterns for each tense" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Present Pattern', 'Subject + verb (+s)', 'She plays chess.', '#F0FDFA', '#0F766E')}
          {card(210, 180, 'Past Pattern', 'Subject + V-ed / past', 'He went home.', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Future Pattern', 'Subject + will + base', 'They will sing.', '#EFF6FF', '#1D4ED8')}
        </svg>
      );

    /* 10. SENTENCES */
    case 'sent-types':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Four types of sentences" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, 'Statement (.)', 'Tells a fact', 'The sky is blue.', '#EFF6FF', '#1D4ED8')}
          {card(156, 138, 'Question (?)', 'Asks something', 'Where is my hat?', '#F5F3FF', '#6D28D9')}
          {card(304, 138, 'Command (.)', 'Gives order/ask', 'Close the door.', '#F0FDFA', '#0F766E')}
          {card(452, 140, 'Exclamation (!)', 'Strong feeling', 'What a win!', '#FFFBEB', '#B45309')}
        </svg>
      );
    case 'sent-order':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Four sentence formation checks" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(8, 138, '1. Capital', 'Start big', 'The…', '#EEF2FF', '#4F46E5')}
          {card(156, 138, '2. Order', 'Who + Action', 'The boy kicked…', '#F0FDFA', '#0F766E')}
          {card(304, 138, '3. Complete', 'Full thought', '…the football', '#FFFBEB', '#B45309')}
          {card(452, 140, '4. End Mark', '.  ?  or  !', 'the football.', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 11. SUBJECT & PREDICATE */
    case 'sp-split':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Sentence splits into Subject and Predicate" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          <rect x="14" y="22" width="246" height="72" rx="14" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
          <text x="137" y="48" textAnchor="middle" fill="#4F46E5" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">SUBJECT (Who / What?)</text>
          <text x="137" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="18" fontWeight="800">The friendly puppy</text>
          <line x1="286" y1="14" x2="286" y2="102" stroke="#94A3B8" strokeWidth="3" strokeDasharray="6 5" />
          <rect x="312" y="22" width="274" height="72" rx="14" fill="#F0FDFA" stroke="#0F766E" strokeWidth="3" />
          <text x="449" y="48" textAnchor="middle" fill="#0F766E" fontFamily="Nunito,sans-serif" fontSize="13" fontWeight="800">PREDICATE (Action + Rest)</text>
          <text x="449" y="74" textAnchor="middle" fill="#1E1B4B" fontFamily="Nunito,sans-serif" fontSize="18" fontWeight="800">wagged its tail.</text>
        </svg>
      );
    case 'sp-predicate':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Predicate always includes the verb" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'Find the Verb First', 'Ask: WHO/WHAT + verb?', 'Who soared high? → The kite', '#F5F3FF', '#6D28D9')}
          {card(312, 276, 'Keep Verb in Predicate!', 'Subject + Predicate = Full', 'The kite | SOARED high.', '#E8F8EE', '#15803D')}
        </svg>
      );

    /* 12. PUNCTUATION */
    case 'punct-cap-dot':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Capital letters and full stop rules" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(12, 276, 'CAPITAL LETTERS (A–Z)', 'Start · “I” · Special names', 'On Monday, I saw Ben.', '#EEF2FF', '#4F46E5')}
          {card(312, 276, 'FULL STOP ( . )', 'Ends calm statements', 'Please shut the window.', '#F0FDFA', '#0F766E')}
        </svg>
      );
    case 'punct-marks':
      return (
        <svg viewBox="0 0 600 116" role="img" aria-label="Comma, question mark and exclamation mark" style={{ width: '100%', maxWidth: 600, margin: '0 auto' }}>
          {card(10, 180, 'Comma ( , )', 'Pause in a list', 'eggs, rice and milk', '#F0FDFA', '#0F766E')}
          {card(210, 180, 'Question ( ? )', 'Ends asking', 'Where is my key?', '#F5F3FF', '#6D28D9')}
          {card(410, 180, 'Exclamation ( ! )', 'Strong feeling', 'What a win!', '#FFFBEB', '#B45309')}
        </svg>
      );
    default:
      return null;
  }
}
