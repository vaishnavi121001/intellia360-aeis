import './PictureParkScene.css';

const PARK_HOTSPOTS = [
  { id: 'squirrel', label: 'Squirrel', left: '8%', top: '5%', width: '12%', height: '16%' },
  { id: 'playground', label: 'Playground', left: '26%', top: '18%', width: '21%', height: '29%' },
  { id: 'football', label: 'Children playing football', left: '46%', top: '35%', width: '18%', height: '22%' },
  { id: 'kite', label: 'Girl flying a kite', left: '65%', top: '4%', width: '16%', height: '44%' },
  { id: 'bicycle', label: 'Boy riding a bicycle', left: '85%', top: '28%', width: '13%', height: '24%' },
  { id: 'dog', label: 'Dog', left: '68%', top: '48%', width: '14%', height: '16%' },
  { id: 'bridge', label: 'Bridge', left: '82%', top: '55%', width: '17%', height: '19%' },
  { id: 'duck', label: 'Ducks', left: '60%', top: '72%', width: '20%', height: '16%' },
  { id: 'pond', label: 'Pond', left: '45%', top: '73%', width: '15%', height: '18%' },
  { id: 'butterfly', label: 'Butterfly', left: '41%', top: '82%', width: '8%', height: '10%' },
  { id: 'flowers', label: 'Flowers', left: '12%', top: '85%', width: '28%', height: '14%' },
];

export default function PictureParkScene({
  selectedId = null,
  onSelectHotspot,
  interactive = true,
}) {
  return (
    <div className="picture-park-wrap">
      <img
        src="/assets/images/picture-park.jpg"
        alt="A colourful sunny park with Ollie the Owl and Maya, a squirrel on a tree, a playground, children playing football, a girl flying a kite, a boy riding a bicycle, a dog running, ducks swimming in a pond, a bridge, a butterfly, and flowers"
        className="picture-park-img"
      />

      {interactive &&
        PARK_HOTSPOTS.map((spot) => {
          const isSelected = selectedId === spot.id;
          return (
            <button
              key={spot.id}
              type="button"
              className={`park-hotspot-btn ${isSelected ? 'is-selected' : ''}`}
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
