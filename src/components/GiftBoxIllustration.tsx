import { TOTAL_WISHES } from '../utils/birthdayState';

interface GiftBoxIllustrationProps {
  openedCount: number;
  pulseKey: number;
  disabled?: boolean;
  onTap: () => void;
}

export function GiftBoxIllustration({
  openedCount,
  pulseKey,
  disabled = false,
  onTap,
}: GiftBoxIllustrationProps) {
  const isComplete = openedCount >= TOTAL_WISHES;
  const progressRatio = Math.min(1, openedCount / TOTAL_WISHES);

  return (
    <div className="relative flex flex-col items-center justify-center">
      {/* Subtle golden glow expanding gently as more wishes are unlocked */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-52 w-52 rounded-full blur-2xl transition-opacity duration-700 sm:h-60 sm:w-60"
        style={{
          background:
            'radial-gradient(circle, rgba(232,168,86,0.34) 0%, rgba(217,119,108,0.16) 52%, rgba(255,248,240,0) 75%)',
          opacity: 0.5 + progressRatio * 0.45,
        }}
      />

      <button
        type="button"
        onClick={onTap}
        aria-label={
          isComplete
            ? 'Hộp quà đã mở đủ 10 lời chúc, chạm để mở bức thư sinh nhật'
            : `Chạm vào hộp quà để mở lời chúc thứ ${openedCount + 1} trên ${TOTAL_WISHES}`
        }
        className={`group relative z-10 flex h-44 w-44 cursor-pointer items-center justify-center rounded-full transition-transform duration-200 hover:scale-[1.03] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] focus-visible:ring-offset-4 focus-visible:ring-offset-[#FFF8F0] sm:h-52 sm:w-52 ${
          disabled ? 'cursor-default' : ''
        }`}
      >
        <div
          key={pulseKey > 0 ? `gift-${pulseKey}` : 'gift-initial'}
          className={pulseKey > 0 ? 'animate-gift-bounce' : isComplete ? '' : 'animate-breathe'}
        >
          <svg
            viewBox="0 0 220 220"
            className="h-40 w-40 drop-shadow-[0_14px_26px_rgba(74,53,47,0.13)] sm:h-48 sm:w-48"
            role="img"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="boxBodyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFDF9" />
                <stop offset="55%" stopColor="#FCECE0" />
                <stop offset="100%" stopColor="#F5D7C3" />
              </linearGradient>
              <linearGradient id="boxLidGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FFFCF8" />
                <stop offset="100%" stopColor="#F7DEC9" />
              </linearGradient>
              <linearGradient id="ribbonRose" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E48A7F" />
                <stop offset="50%" stopColor="#D9776C" />
                <stop offset="100%" stopColor="#BE6157" />
              </linearGradient>
              <linearGradient id="goldTrim" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F7D89C" />
                <stop offset="50%" stopColor="#E8A856" />
                <stop offset="100%" stopColor="#C98838" />
              </linearGradient>
              <radialGradient id="innerLight" cx="50%" cy="65%" r="55%">
                <stop offset="0%" stopColor="#FFF5D6" stopOpacity="0.95" />
                <stop offset="60%" stopColor="#E8A856" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#E8A856" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Soft ground shadow */}
            <ellipse cx="110" cy="196" rx="64" ry="10" fill="#4A352F" opacity="0.1" />

            {/* Warm inner radiance rising from box when wishes open */}
            {openedCount > 0 && (
              <ellipse
                cx="110"
                cy="92"
                rx={42 + progressRatio * 18}
                ry={26 + progressRatio * 14}
                fill="url(#innerLight)"
              />
            )}

            {/* Gift Box Base */}
            <rect
              x="44"
              y="98"
              width="132"
              height="92"
              rx="14"
              fill="url(#boxBodyGrad)"
              stroke="#E6C5B2"
              strokeWidth="1.5"
            />

            {/* Subtle top shadow beneath lid */}
            <rect x="45" y="99" width="130" height="12" fill="#D9776C" opacity="0.1" />

            {/* Vertical Silk Ribbon on Base */}
            <rect x="97" y="98" width="26" height="92" fill="url(#ribbonRose)" />
            <line x1="99.5" y1="98" x2="99.5" y2="190" stroke="#F7D89C" strokeWidth="1" opacity="0.7" />
            <line x1="120.5" y1="98" x2="120.5" y2="190" stroke="#F7D89C" strokeWidth="1" opacity="0.7" />

            {/* Horizontal delicate gold band */}
            <rect x="44" y="138" width="132" height="10" fill="url(#goldTrim)" opacity="0.28" />

            {/* Animated Lid Group (lifts softly on tap or stays gently ajar on 10/10) */}
            <g
              className={pulseKey > 0 && !isComplete ? 'animate-lid-pop' : ''}
              style={
                isComplete
                  ? {
                      transform: 'translateY(-11px) rotate(-4.5deg)',
                      transformBox: 'fill-box',
                      transformOrigin: 'center bottom',
                      transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
                    }
                  : undefined
              }
            >
              {/* Lid body */}
              <rect
                x="36"
                y="72"
                width="148"
                height="30"
                rx="10"
                fill="url(#boxLidGrad)"
                stroke="#E4BEA8"
                strokeWidth="1.5"
              />
              {/* Ribbon band across lid */}
              <rect x="96" y="72" width="28" height="30" fill="url(#ribbonRose)" />
              <line x1="98.5" y1="72" x2="98.5" y2="102" stroke="#F7D89C" strokeWidth="1" opacity="0.7" />
              <line x1="121.5" y1="72" x2="121.5" y2="102" stroke="#F7D89C" strokeWidth="1" opacity="0.7" />

              {/* Left Ribbon Bow Loop */}
              <path
                d="M108 72 C92 42, 58 44, 64 64 C68 76, 92 75, 108 73 Z"
                fill="url(#ribbonRose)"
                stroke="#F6D59D"
                strokeWidth="1"
              />
              {/* Right Ribbon Bow Loop */}
              <path
                d="M112 72 C128 42, 162 44, 156 64 C152 76, 128 75, 112 73 Z"
                fill="url(#ribbonRose)"
                stroke="#F6D59D"
                strokeWidth="1"
              />
              {/* Ribbon Tails */}
              <path d="M104 75 C94 84, 83 88, 78 96 L88 94 C94 88, 100 84, 108 78 Z" fill="#C9685E" />
              <path d="M116 75 C126 84, 137 88, 142 96 L132 94 C126 88, 120 84, 112 78 Z" fill="#C9685E" />

              {/* Center Heart Seal Knot */}
              <circle cx="110" cy="72" r="10" fill="url(#goldTrim)" />
              <path
                d="M110 76.2 C106.5 73.6, 105 71.4, 106.5 69.6 C107.7 68.3, 109.4 68.8, 110 70.1 C110.6 68.8, 112.3 68.3, 113.5 69.6 C115 71.4, 113.5 73.6, 110 76.2 Z"
                fill="#FFF8F0"
              />
            </g>

            {/* Delicate floating golden star-sparks around the bow */}
            <g fill="#E8A856">
              <path
                d="M42 54 L44 59 L49 61 L44 63 L42 68 L40 63 L35 61 L40 59 Z"
                opacity={0.45 + progressRatio * 0.5}
              />
              <path
                d="M178 46 L179.6 50 L184 51.6 L179.6 53.2 L178 57.2 L176.4 53.2 L172 51.6 L176.4 50 Z"
                opacity={0.5 + progressRatio * 0.45}
              />
              <circle cx="174" cy="84" r="2.2" opacity={0.4 + progressRatio * 0.5} />
              <circle cx="48" cy="92" r="2" opacity={0.35 + progressRatio * 0.5} />
            </g>
          </svg>
        </div>
      </button>
    </div>
  );
}
