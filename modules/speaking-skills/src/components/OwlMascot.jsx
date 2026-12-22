import './OwlMascot.css';

export default function OwlMascot() {
  return (
    <div className="owl-mascot">
      <div className="owl-mascot__bubble" aria-label="Owl mascot says">
        <span>Hoot! Ready to speak?</span>
      </div>

      <div className="owl-mascot__figure" aria-hidden="true">
        <svg
          viewBox="0 0 240 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="owl-mascot__svg"
        >
          {/* Soft ground shadow */}
          <ellipse cx="115" cy="222" rx="64" ry="10" fill="#E5DFD3" />

          {/* Feet */}
          <path
            d="M88 205 L80 218 M88 205 L88 220 M88 205 L96 218"
            stroke="#FFC83D"
            strokeWidth="6"
            strokeLinecap="round"
          />
          <path
            d="M138 205 L130 218 M138 205 L138 220 M138 205 L146 218"
            stroke="#FFC83D"
            strokeWidth="6"
            strokeLinecap="round"
          />

          {/* Body */}
          <ellipse cx="113" cy="142" rx="60" ry="66" fill="#1F5FBF" />

          {/* Belly */}
          <ellipse cx="113" cy="155" rx="40" ry="44" fill="#FFF9EE" />
          {/* Belly feather scallops */}
          <path
            d="M95 142 Q103 149 111 142 M115 142 Q123 149 131 142"
            stroke="#D6E4FA"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M103 160 Q113 167 123 160"
            stroke="#D6E4FA"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Left Wing */}
          <ellipse
            cx="54"
            cy="145"
            rx="18"
            ry="38"
            transform="rotate(14 54 145)"
            fill="#174996"
          />

          {/* Right Wing holding microphone */}
          <ellipse
            cx="172"
            cy="140"
            rx="18"
            ry="36"
            transform="rotate(-22 172 140)"
            fill="#174996"
          />

          {/* Ear tufts */}
          <path d="M68 72 L56 46 L86 64 Z" fill="#174996" />
          <path d="M158 72 L170 46 L140 64 Z" fill="#174996" />

          {/* Head */}
          <circle cx="113" cy="88" r="50" fill="#1F5FBF" />

          {/* Eye patches */}
          <circle cx="92" cy="86" r="22" fill="#FFFFFF" />
          <circle cx="134" cy="86" r="22" fill="#FFFFFF" />

          {/* Pupils */}
          <circle cx="94" cy="87" r="10" fill="#1F2937" />
          <circle cx="132" cy="87" r="10" fill="#1F2937" />

          {/* Eye sparkles */}
          <circle cx="98" cy="83" r="3.5" fill="#FFFFFF" />
          <circle cx="136" cy="83" r="3.5" fill="#FFFFFF" />

          {/* Rosy cheeks */}
          <ellipse cx="73" cy="102" rx="8" ry="5" fill="#FDA4AF" opacity="0.7" />
          <ellipse cx="153" cy="102" rx="8" ry="5" fill="#FDA4AF" opacity="0.7" />

          {/* Beak */}
          <path d="M105 97 L121 97 L113 111 Z" fill="#FFC83D" stroke="#E5AC1A" strokeWidth="2" strokeLinejoin="round" />

          {/* Microphone */}
          <g transform="translate(172, 102) rotate(18)">
            {/* Handle */}
            <rect x="6" y="24" width="12" height="36" rx="6" fill="#0F766E" />
            {/* Collar */}
            <rect x="4" y="20" width="16" height="6" rx="3" fill="#FFC83D" />
            {/* Mic head */}
            <circle cx="12" cy="12" r="13" fill="#374151" />
            <path d="M3 12 H21" stroke="#9CA3AF" strokeWidth="2" />
            <circle cx="9" cy="8" r="2" fill="#9CA3AF" />
            <circle cx="15" cy="8" r="2" fill="#9CA3AF" />
          </g>
        </svg>
      </div>
    </div>
  );
}
