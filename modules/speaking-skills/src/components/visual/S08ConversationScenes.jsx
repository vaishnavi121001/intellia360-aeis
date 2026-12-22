export function S08SceneIllustration({ sceneId, activeSide = null }) {
  const scenes = {
    scene1: {
      src: '/assets/images/s08/scene1.jpg',
      alt: 'Leo and Sam waving hello in a sunny school playground',
    },
    scene2: {
      src: '/assets/images/s08/scene2.jpg',
      alt: 'Leo talking to the friendly shopkeeper at the school stationery shop',
    },
    scene3: {
      src: '/assets/images/s08/scene3.jpg',
      alt: 'Leo and Maya talking about their favourite school subject in the classroom',
    },
    scene4: {
      src: '/assets/images/s08/scene4.jpg',
      alt: 'Leo and Sam waving goodbye outside the school gate',
    },
  };

  const scene = scenes[sceneId] || scenes.scene1;

  return (
    <div style={{ position: 'relative', width: '100%', borderRadius: '18px', overflow: 'hidden', border: '2px solid var(--color-border)' }}>
      <img
        src={scene.src}
        alt={scene.alt}
        style={{ width: '100%', height: 'auto', display: 'block' }}
      />
      {activeSide === 'left' && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            left: '12%',
            top: '20%',
            width: '32%',
            height: '68%',
            borderRadius: '24px',
            border: '4px solid #FFC83D',
            boxShadow: '0 0 24px rgba(255, 200, 61, 0.9), inset 0 0 18px rgba(255, 200, 61, 0.28)',
            pointerEvents: 'none',
          }}
        />
      )}
      {activeSide === 'right' && (
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '12%',
            top: '20%',
            width: '32%',
            height: '68%',
            borderRadius: '24px',
            border: '4px solid #FFC83D',
            boxShadow: '0 0 24px rgba(255, 200, 61, 0.9), inset 0 0 18px rgba(255, 200, 61, 0.28)',
            pointerEvents: 'none',
          }}
        />
      )}
    </div>
  );
}
