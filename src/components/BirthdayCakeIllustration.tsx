interface BirthdayCakeIllustrationProps {
  candlesBlown: boolean;
}

const CANDLE_X_POSITIONS = [76, 92, 108, 124, 140, 156, 172, 188, 204, 220];

export function BirthdayCakeIllustration({ candlesBlown }: BirthdayCakeIllustrationProps) {
  return (
    <div className="relative flex items-center justify-center">
      {/* Warm halo behind lit candles */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-6 h-40 w-64 rounded-full blur-3xl transition-opacity duration-1000 ${
          candlesBlown ? 'opacity-10' : 'opacity-85'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(255,222,143,0.72) 0%, rgba(232,168,86,0.34) 48%, rgba(232,168,86,0) 75%)',
        }}
      />

      <svg
        viewBox="0 0 300 220"
        className="relative z-10 h-44 w-64 sm:h-52 sm:w-76"
        role="img"
        aria-label={
          candlesBlown
            ? 'Chiếc bánh sinh nhật với 10 ngọn nến vừa được thổi tắt, làn khói mỏng bay lên'
            : 'Chiếc bánh sinh nhật lung linh với 10 ngọn nến đang tỏa sáng rực rỡ'
        }
      >
        <defs>
          <linearGradient id="cakeCream" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFDF9" />
            <stop offset="100%" stopColor="#F8E2D2" />
          </linearGradient>
          <linearGradient id="cakePeach" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FCECE0" />
            <stop offset="100%" stopColor="#F1C9B4" />
          </linearGradient>
          <linearGradient id="icingDrip" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#E68A7F" />
            <stop offset="100%" stopColor="#D9776C" />
          </linearGradient>
          <linearGradient id="flameOuter" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7D1" />
            <stop offset="55%" stopColor="#F4B752" />
            <stop offset="100%" stopColor="#D9776C" />
          </linearGradient>
        </defs>

        {/* Porcelain Cake Plate */}
        <ellipse cx="150" cy="196" rx="116" ry="14" fill="#E8D2C3" opacity="0.65" />
        <ellipse cx="150" cy="192" rx="112" ry="12" fill="#FFFDF9" stroke="#E5C8B7" strokeWidth="1.2" />

        {/* Bottom Tier */}
        <rect
          x="56"
          y="138"
          width="188"
          height="52"
          rx="12"
          fill="url(#cakePeach)"
          stroke="#E3BDA7"
          strokeWidth="1.2"
        />
        {/* Decorative ribbon band on bottom tier */}
        <rect x="56" y="172" width="188" height="8" fill="#D9776C" opacity="0.32" />

        {/* Top Tier */}
        <rect
          x="64"
          y="96"
          width="172"
          height="46"
          rx="11"
          fill="url(#cakeCream)"
          stroke="#E6C6B3"
          strokeWidth="1.2"
        />

        {/* Dusty Rose Glaze Drip */}
        <path
          d="M64 106 C64 98, 72 96, 80 96 L220 96 C228 96, 236 98, 236 106 L236 113 C228 113, 226 122, 218 122 C210 122, 208 111, 200 111 C192 111, 189 124, 180 124 C171 124, 169 112, 160 112 C151 112, 148 122, 140 122 C131 122, 129 112, 120 112 C111 112, 108 124, 99 124 C90 124, 88 113, 80 113 C72 113, 70 118, 64 116 Z"
          fill="url(#icingDrip)"
          opacity="0.88"
        />

        {/* Golden pearls along tier seam */}
        {[78, 98, 118, 138, 158, 178, 198, 218].map((x) => (
          <circle key={x} cx={x} cy="142" r="3" fill="#E8A856" opacity="0.85" />
        ))}

        {/* 10 Slender Candles */}
        {CANDLE_X_POSITIONS.map((x, idx) => {
          const candleHeight = idx % 2 === 0 ? 34 : 30;
          const topY = 96 - candleHeight;
          const delay = `${(idx * 0.17).toFixed(2)}s`;

          return (
            <g key={x}>
              {/* Candle stick */}
              <rect
                x={x - 3}
                y={topY}
                width="6"
                height={candleHeight}
                rx="2.5"
                fill={idx % 2 === 0 ? '#FFF8F0' : '#FBE4D4'}
                stroke="#E5B99E"
                strokeWidth="0.9"
              />
              {/* Gold stripe */}
              <line
                x1={x - 2.5}
                y1={topY + 10}
                x2={x + 2.5}
                y2={topY + 14}
                stroke="#E8A856"
                strokeWidth="1.2"
              />
              <line
                x1={x - 2.5}
                y1={topY + 20}
                x2={x + 2.5}
                y2={topY + 24}
                stroke="#D9776C"
                strokeWidth="1.1"
                opacity="0.7"
              />
              {/* Wick */}
              <line
                x1={x}
                y1={topY}
                x2={x}
                y2={topY - 4}
                stroke="#4A352F"
                strokeWidth="1"
              />

              {/* Lit Flame OR Rising Smoke Wisp */}
              {!candlesBlown ? (
                <g
                  className="animate-flame"
                  style={{
                    animationDelay: delay,
                    transformOrigin: `${x}px ${topY - 4}px`,
                  }}
                >
                  <circle cx={x} cy={topY - 12} r="9" fill="#F6D59D" opacity="0.34" />
                  <path
                    d={`M${x} ${topY - 21} C${x + 4.8} ${topY - 14}, ${x + 4.2} ${topY - 6}, ${x} ${topY - 4} C${x - 4.2} ${topY - 6}, ${x - 4.8} ${topY - 14}, ${x} ${topY - 21} Z`}
                    fill="url(#flameOuter)"
                  />
                  <ellipse cx={x} cy={topY - 9} rx="1.6" ry="3.2" fill="#FFFDF5" />
                </g>
              ) : (
                <g
                  className="animate-smoke"
                  style={{ animationDelay: `${(idx * 0.06).toFixed(2)}s` }}
                >
                  <path
                    d={`M${x} ${topY - 6} Q${x - 3} ${topY - 16}, ${x + 2} ${topY - 25} T${x - 1} ${topY - 40}`}
                    fill="none"
                    stroke="#EAD7CA"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    opacity="0.75"
                  />
                </g>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
