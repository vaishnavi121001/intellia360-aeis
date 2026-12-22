import './HobbyWorldScene.css';

const HOBBY_HOTSPOTS = [
  { id: 'drawing', label: 'Drawing', left: '4%', top: '24%', width: '19%', height: '32%' },
  { id: 'reading', label: 'Reading', left: '26%', top: '26%', width: '18%', height: '28%' },
  { id: 'dancing', label: 'Dancing', left: '45%', top: '22%', width: '17%', height: '34%' },
  { id: 'football', label: 'Football', left: '65%', top: '24%', width: '18%', height: '32%' },
  { id: 'singing', label: 'Singing', left: '84%', top: '24%', width: '15%', height: '34%' },
  { id: 'cycling', label: 'Cycling', left: '4%', top: '58%', width: '19%', height: '36%' },
  { id: 'blocks', label: 'Building', left: '26%', top: '60%', width: '21%', height: '30%' },
  { id: 'gardening', label: 'Gardening', left: '51%', top: '60%', width: '25%', height: '34%' },
  { id: 'music', label: 'Playing Music', left: '79%', top: '62%', width: '19%', height: '33%' },
];

export default function HobbyWorldScene({
  selectedId = null,
  onSelectHotspot,
  interactive = true,
}) {
  return (
    <div className="hobby-world-wrap">
      <img
        src="/assets/images/hobby-world.jpg"
        alt="Hobby World park with Ollie the Owl and nine children drawing, reading, dancing, playing football, singing, cycling, building with blocks, gardening, and playing guitar"
        className="hobby-world-img"
      />

      {interactive &&
        HOBBY_HOTSPOTS.map((spot) => {
          const isSelected = selectedId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              className={`hobby-hotspot-btn ${isSelected ? 'is-selected' : ''}`}
              style={{
                left: spot.left,
                top: spot.top,
                width: spot.width,
                height: spot.height,
              }}
              onClick={() => onSelectHotspot && onSelectHotspot(spot.id)}
              aria-label={`Select ${spot.label}`}
              aria-pressed={isSelected}
              title={spot.label}
            />
          );
        })}
    </div>
  );
}
