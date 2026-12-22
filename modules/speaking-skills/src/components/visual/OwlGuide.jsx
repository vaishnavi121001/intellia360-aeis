import './OwlGuide.css';

export default function OwlGuide({ message, mood = 'smiling' }) {
  return (
    <div className="owl-guide" role="status" aria-live="polite">
      <div className="owl-guide__avatar" aria-hidden="true">
        <svg viewBox="0 0 240 240" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="120" cy="120" r="112" fill="#E8F0FE" />
          {/* Feet */}
          <path
            d="M92 204 L85 216 M92 204 L92 218 M92 204 L99 216"
            stroke="#FFC83D"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M142 204 L135 216 M142 204 L142 218 M142 204 L149 216"
            stroke="#FFC83D"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Body */}
          <ellipse cx="117" cy="144" rx="58" ry="62" fill="#1F5FBF" />
          {/* Belly */}
          <ellipse cx="117" cy="156" rx="38" ry="42" fill="#FFF9EE" />
          <path
            d="M99 144 Q107 151 115 144 M119 144 Q127 151 135 144"
            stroke="#D6E4FA"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M107 162 Q117 169 127 162"
            stroke="#D6E4FA"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Left Wing */}
          {mood === 'waving' || mood === 'celebrating' ? (
            <ellipse
              cx="52"
              cy="118"
              rx="17"
              ry="36"
              transform="rotate(-38 52 118)"
              fill="#174996"
            />
          ) : (
            <ellipse
              cx="58"
              cy="146"
              rx="17"
              ry="36"
              transform="rotate(14 58 146)"
              fill="#174996"
            />
          )}

          {/* Right Wing */}
          {mood === 'pointing' ? (
            <ellipse
              cx="184"
              cy="132"
              rx="17"
              ry="36"
              transform="rotate(55 184 132)"
              fill="#174996"
            />
          ) : mood === 'celebrating' ? (
            <ellipse
              cx="182"
              cy="118"
              rx="17"
              ry="36"
              transform="rotate(38 182 118)"
              fill="#174996"
            />
          ) : (
            <ellipse
              cx="176"
              cy="146"
              rx="17"
              ry="36"
              transform="rotate(-14 176 146)"
              fill="#174996"
            />
          )}

          {/* Ear tufts */}
          <path d="M72 74 L60 48 L90 66 Z" fill="#174996" />
          <path d="M162 74 L174 48 L144 66 Z" fill="#174996" />

          {/* Head */}
          <circle cx="117" cy="90" r="48" fill="#1F5FBF" />

          {/* Eye patches */}
          <circle cx="96" cy="88" r="21" fill="#FFFFFF" />
          <circle cx="138" cy="88" r="21" fill="#FFFFFF" />

          {/* Pupils */}
          <circle cx="98" cy="89" r="9.5" fill="#1F2937" />
          <circle cx="136" cy="89" r="9.5" fill="#1F2937" />

          {/* Eye sparkles */}
          <circle cx="102" cy="85" r="3.5" fill="#FFFFFF" />
          <circle cx="140" cy="85" r="3.5" fill="#FFFFFF" />

          {/* Rosy cheeks */}
          <ellipse cx="77" cy="104" rx="8" ry="5" fill="#FDA4AF" opacity="0.75" />
          <ellipse cx="157" cy="104" rx="8" ry="5" fill="#FDA4AF" opacity="0.75" />

          {/* Beak */}
          {mood === 'speaking' ? (
            <ellipse cx="117" cy="104" rx="7" ry="8" fill="#FFC83D" stroke="#E5AC1A" strokeWidth="2" />
          ) : (
            <path
              d="M109 99 L125 99 L117 113 Z"
              fill="#FFC83D"
              stroke="#E5AC1A"
              strokeWidth="2"
              strokeLinejoin="round"
            />
          )}

          {/* Celebration sparkles */}
          {mood === 'celebrating' && (
            <>
              <circle cx="38" cy="54" r="5" fill="#FFC83D" />
              <circle cx="198" cy="54" r="5" fill="#FFC83D" />
              <circle cx="117" cy="24" r="6" fill="#0F766E" />
            </>
          )}
        </svg>
      </div>
      <div className="owl-guide__message">
        <span className="owl-guide__name">Ollie the Owl</span>
        <p className="owl-guide__text">{message}</p>
      </div>
    </div>
  );
}
