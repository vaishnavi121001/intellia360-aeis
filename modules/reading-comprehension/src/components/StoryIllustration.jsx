import React, { useState } from 'react';

export const LESSON_IMAGE_MAP = {
  'short-stories': './assets/images/lesson-1.jpg',
  'informational-passages': './assets/images/lesson-2.jpg',
  'main-idea-details': './assets/images/sg-jewel-muffin.jpg',
  'characters-events-settings': './assets/images/sg-supertrees-tarts.jpg',
  'wh-questions': './assets/images/sg-botanic-pancakes.jpg',
  'sequence-events': './assets/images/sg-tiongbahru-kaya.jpg',
  'vocabulary-context': './assets/images/sg-sentosa-chickenrice.jpg',
  'simple-inferences': './assets/images/sg-eastcoast-pizza.jpg',
  'instructions-notices': './assets/images/sg-flyer-picnic.jpg',
  'matching-descriptions': './assets/images/sg-science-clubs.jpg',
  'emails-messages-articles': './assets/images/sg-river-email.jpg',
};

const SKILL_PILL_MAP = {
  'short-stories': '📖 Story Scenes',
  'informational-passages': '📘 True Facts',
  'main-idea-details': '💡 Main Idea & Clues',
  'characters-events-settings': '🎭 Who, Where & When',
  'wh-questions': '🔎 WH Clues',
  'sequence-events': '🔢 1 → 2 → 3 Order',
  'vocabulary-context': '✨ Word Clues',
  'simple-inferences': '🧩 Hidden Clues',
  'instructions-notices': '📌 Notice & Steps',
  'matching-descriptions': '🔗 Match Info',
  'emails-messages-articles': '✉️ Email & Messages',
};

const SG_IMAGE_IDS = new Set([
  'sg-merlion-icecream',
  'sg-zoo-snacks',
  'sg-jewel-muffin',
  'sg-supertrees-tarts',
  'sg-botanic-pancakes',
  'sg-tiongbahru-kaya',
  'sg-sentosa-chickenrice',
  'sg-eastcoast-pizza',
  'sg-flyer-picnic',
  'sg-science-clubs',
  'sg-river-email',
]);

/**
 * Cohesive glossy 3D-storybook character artwork for all 11 Lesson Cards & Introductions,
 * paired with a clean translucent glass skill pill so every card shares one premium aesthetic.
 */
export function LessonSkillArtwork({ subtopicId, alt = 'Lesson illustration', height = 160, showSkillBadge = true }) {
  const [imgErr, setImgErr] = useState(false);
  const src = LESSON_IMAGE_MAP[subtopicId] || './assets/images/lesson-1.jpg';
  const skillTag = SKILL_PILL_MAP[subtopicId];

  return (
    <div style={{ position: 'relative', width: '100%', height, overflow: 'hidden', background: '#ede9fe' }}>
      {!imgErr ? (
        <img
          src={src}
          alt={alt}
          loading="eager"
          decoding="async"
          onError={() => setImgErr(true)}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'center 35%',
            display: 'block',
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            background: 'linear-gradient(135deg, #6a3cf0, #0f766e)',
          }}
        />
      )}

      {/* Subtle top glass shine highlight */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(180deg, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0) 42%, rgba(27,18,56,0.12) 100%)',
          pointerEvents: 'none',
        }}
      />

      {showSkillBadge && skillTag && (
        <span
          style={{
            position: 'absolute',
            bottom: 8,
            right: 10,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'rgba(255, 255, 255, 0.92)',
            backdropFilter: 'blur(6px)',
            color: '#1b1238',
            fontSize: 12,
            fontWeight: 800,
            boxShadow: '0 4px 10px rgba(27, 18, 56, 0.2)',
          }}
        >
          {skillTag}
        </span>
      )}
    </div>
  );
}

/**
 * Story Simulation illustrations: renders custom Singapore landmark & favourite food artwork
 * instantaneously for sg-* scenes with clean fallback for legacy practice passage IDs.
 */
export default function StoryIllustration({ illustrationId = 'park-umbrella', alt = 'Story picture', height = 165 }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (SG_IMAGE_IDS.has(illustrationId) && !imgFailed) {
    return (
      <div
        style={{
          position: 'relative',
          borderRadius: 16,
          overflow: 'hidden',
          border: '1.5px solid var(--color-line)',
          background: '#ffffff',
          boxShadow: '0 10px 24px -10px rgba(42, 15, 99, 0.22)',
        }}
      >
        <img
          src={`./assets/images/${illustrationId}.jpg`}
          alt={alt}
          loading="eager"
          decoding="async"
          onError={() => setImgFailed(true)}
          style={{
            display: 'block',
            width: '100%',
            height,
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      </div>
    );
  }

  // Fallback mapping for practice passages to cohesive glossy character art
  const fallbackMap = {
    'park-umbrella': 'short-stories',
    'pangolin-fact': 'informational-passages',
    'library-shelf': 'main-idea-details',
    'lantern-walk': 'characters-events-settings',
    'school-garden': 'wh-questions',
    'kaya-toast': 'sequence-events',
    'hall-helper': 'vocabulary-context',
    'wet-shoes': 'simple-inferences',
    'notice-board': 'instructions-notices',
    'school-clubs': 'matching-descriptions',
    'inbox-email': 'emails-messages-articles',
  };

  return (
    <div style={{ borderRadius: 16, overflow: 'hidden', border: '1.5px solid var(--color-line)' }}>
      <LessonSkillArtwork subtopicId={fallbackMap[illustrationId] || 'short-stories'} alt={alt} height={height} showSkillBadge={false} />
    </div>
  );
}
