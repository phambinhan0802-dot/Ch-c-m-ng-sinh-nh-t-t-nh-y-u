import { useCallback, useState } from 'react';
import { BookOpen, Gift, RotateCcw, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  BIRTHDAY_DATE,
  PAGE_SUBTITLE,
  PAGE_TITLE,
  RECIPIENT_NAME,
} from './data/wishes';
import {
  TOTAL_WISHES,
  blowOutCandles,
  canOpenMore,
  createInitialState,
  enterCelebration,
  formatProgressLabel,
  isAllOpened,
  openNextWish,
  relightCandles,
  resetExperience,
  selectOpenedWish,
  setGalleryOpen,
  stepActiveWish,
} from './utils/birthdayState';
import { soundEngine } from './utils/soundEngine';
import { AmbientCanvas, type BurstEvent } from './components/AmbientCanvas';
import { GiftBoxIllustration } from './components/GiftBoxIllustration';
import { WishCard } from './components/WishCard';
import { OpenedWishesArchive } from './components/OpenedWishesArchive';
import { CelebrationLetter } from './components/CelebrationLetter';
import { AllWishesModal } from './components/AllWishesModal';

export default function App() {
  const [state, setState] = useState(createInitialState);
  const [pulseKey, setPulseKey] = useState(0);
  const [burstEvent, setBurstEvent] = useState<BurstEvent | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const isTwilightDim = state.stage === 'celebration' && state.candlesBlown;
  const celebrationFireworksActive =
    state.stage === 'celebration' || isAllOpened(state);

  const triggerBurst = useCallback(
    (intensity: 'normal' | 'finale' = 'normal') => {
      const isDesktop =
        typeof window !== 'undefined' && window.innerWidth >= 1024;
      setBurstEvent({
        id: Date.now() + Math.random(),
        xRatio: isDesktop && state.stage === 'unwrapping' ? 0.31 : 0.5,
        yRatio: isDesktop ? 0.44 : 0.34,
        intensity,
      });
    },
    [state.stage],
  );

  const handleToggleSound = () => {
    const nextEnabled = !soundEnabled;
    setSoundEnabled(nextEnabled);
    soundEngine.setMuted(!nextEnabled);
    if (nextEnabled) {
      soundEngine.playWishChime(Math.max(0, state.openedCount - 1));
    }
  };

  const handleOpenNext = () => {
    if (canOpenMore(state)) {
      const nextState = openNextWish(state);
      const justOpenedIndex = nextState.openedCount - 1;
      setState(nextState);
      setPulseKey((k) => k + 1);
      soundEngine.playWishChime(justOpenedIndex);
      triggerBurst(justOpenedIndex === TOTAL_WISHES - 1 ? 'finale' : 'normal');
    } else {
      // Already opened all 10 wishes — tapping gift box enters the grand celebration letter
      setState((prev) => enterCelebration(prev));
      soundEngine.playCelebrationArpeggio();
      triggerBurst('finale');
    }
  };

  const handleEnterCelebration = () => {
    setState((prev) => enterCelebration(prev));
    soundEngine.playCelebrationArpeggio();
    triggerBurst('finale');
  };

  const handleBlowCandles = () => {
    setState((prev) => blowOutCandles(prev));
    soundEngine.playBlowCandles();
  };

  const handleRelightCandles = () => {
    setState((prev) => relightCandles(prev));
    soundEngine.playWishChime(4);
  };

  const handleRestart = () => {
    setState(resetExperience());
    setPulseKey(0);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const progressText = formatProgressLabel(state.openedCount);
  const allOpened = isAllOpened(state);

  return (
    <div
      data-stage={state.stage}
      data-opened-count={state.openedCount}
      className={`paper-grain relative min-h-dvh w-full transition-colors duration-1000 ${
        isTwilightDim
          ? 'bg-[#261916] text-[#FFF8F0]'
          : 'bg-transparent text-[#4A352F]'
      }`}
    >
      {/* Smooth twilight scrim when candles are blown out */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-10 bg-gradient-to-b from-[#201411]/92 via-[#2B1B17]/94 to-[#1D120F]/96 transition-opacity duration-1000 ${
          isTwilightDim ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Ambient candlelight bokeh & burst/fireworks particle layer */}
      <AmbientCanvas
        burstEvent={burstEvent}
        celebrationActive={celebrationFireworksActive}
        dimmed={isTwilightDim}
      />

      {/* Quiet single-row header */}
      <header className="relative z-20 mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
        <p
          className={`truncate text-xs font-medium tracking-wide transition-colors duration-700 sm:text-sm ${
            isTwilightDim ? 'text-[#EAD7CA]/85' : 'text-[#7A6058]'
          }`}
        >
          <span className="font-serif italic">{RECIPIENT_NAME}</span>
          <span aria-hidden="true" className="mx-2 opacity-50">
            ·
          </span>
          <span className="tabular-nums">{BIRTHDAY_DATE}</span>
        </p>

        <button
          type="button"
          onClick={handleToggleSound}
          aria-pressed={soundEnabled}
          aria-label={soundEnabled ? 'Tắt âm thanh hộp nhạc' : 'Bật âm thanh hộp nhạc'}
          className={`inline-flex min-h-[44px] min-w-[44px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full border px-3.5 text-xs font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] whitespace-nowrap ${
            isTwilightDim
              ? 'border-[#F6D59D]/30 bg-[#3B2823]/80 text-[#FFF8F0] hover:bg-[#4B342E]'
              : 'border-[#EBD6C6] bg-[#FFFCF8]/85 text-[#4A352F] hover:bg-[#FCECE0]'
          }`}
        >
          {soundEnabled ? (
            <>
              <Volume2 className="h-4 w-4 text-[#D9776C]" aria-hidden="true" />
              <span className="hidden sm:inline">Âm thanh</span>
            </>
          ) : (
            <>
              <VolumeX className="h-4 w-4 opacity-60" aria-hidden="true" />
              <span className="hidden sm:inline">Đã tắt tiếng</span>
            </>
          )}
        </button>
      </header>

      {/* Main Content Stage */}
      <main className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center px-5 pt-2 pb-16 sm:px-8 sm:pt-4 lg:pt-6">
        {/* Masthead Title & Gentle Invitation */}
        <div className="mx-auto max-w-3xl text-center">
          <h1
            className={`font-serif text-[26px] leading-[1.24] font-semibold tracking-tight text-balance transition-colors duration-700 sm:text-4xl lg:text-[42px] ${
              isTwilightDim ? 'text-[#FFF8F0]' : 'text-[#4A352F]'
            }`}
          >
            {PAGE_TITLE}
          </h1>
          <p
            className={`mx-auto mt-3 max-w-xl text-sm leading-relaxed transition-colors duration-700 sm:text-base ${
              isTwilightDim ? 'text-[#EAD7CA]/90' : 'text-[#7A6058]'
            }`}
          >
            {state.stage === 'celebration'
              ? 'Trọn vẹn mười lời chúc yêu thương gửi đến tuổi hai mươi thật rực rỡ của cậu'
              : PAGE_SUBTITLE}
          </p>
        </div>

        {/* Stage 1: Unwrapping the 10 Wishes */}
        {state.stage === 'unwrapping' ? (
          <div className="mt-7 w-full sm:mt-9 lg:mt-11">
            <div className="mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
              {/* Left / Top Interactive Gift Box & Progress */}
              <div className="flex flex-col items-center text-center lg:col-span-5">
                <GiftBoxIllustration
                  openedCount={state.openedCount}
                  pulseKey={pulseKey}
                  onTap={handleOpenNext}
                />

                {/* Clean unboxed progress counter ("Lời chúc 0 / 10") */}
                <p
                  data-testid="progress-counter"
                  className="mt-3 font-serif text-base font-medium text-[#4A352F] tabular-nums sm:text-lg"
                >
                  {progressText}
                </p>

                {/* 10 delicate candlelight progress stars */}
                <div
                  role="progressbar"
                  aria-label="Tiến độ mở lời chúc"
                  aria-valuenow={state.openedCount}
                  aria-valuemin={0}
                  aria-valuemax={TOTAL_WISHES}
                  className="mt-3 flex items-center justify-center gap-2"
                >
                  {Array.from({ length: TOTAL_WISHES }).map((_, idx) => {
                    const isLit = idx < state.openedCount;
                    const isCurrent = idx === state.activeWishIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        disabled={!isLit}
                        onClick={() =>
                          setState((prev) => selectOpenedWish(prev, idx))
                        }
                        aria-label={
                          isLit
                            ? `Xem lời chúc số ${idx + 1}`
                            : `Lời chúc số ${idx + 1} chưa mở`
                        }
                        className={`flex h-6 w-5 items-center justify-center transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] ${
                          isLit ? 'cursor-pointer hover:scale-125' : 'cursor-default'
                        }`}
                      >
                        <span
                          className={`block rounded-full transition-all duration-300 ${
                            isCurrent
                              ? 'h-2.5 w-2.5 bg-[#D9776C] shadow-[0_0_10px_rgba(217,119,108,0.75)]'
                              : isLit
                                ? 'h-2 w-2 bg-[#E8A856] shadow-[0_0_8px_rgba(232,168,86,0.7)]'
                                : 'h-1.5 w-1.5 bg-[#DFC5B4]'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Primary & Secondary Action Controls */}
                <div className="mt-6 flex w-full max-w-xs flex-col items-center gap-3">
                  {!allOpened ? (
                    <button
                      type="button"
                      onClick={handleOpenNext}
                      className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D9776C] px-6 py-3 text-sm font-medium text-[#FFF8F0] shadow-[0_8px_22px_rgba(217,119,108,0.28)] transition-all hover:bg-[#C6655A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A856] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F0] whitespace-nowrap"
                    >
                      <Gift className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Mở lời chúc tiếp theo</span>
                    </button>
                  ) : (
                    <>
                      <button
                        type="button"
                        onClick={handleEnterCelebration}
                        className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D9776C] px-6 py-3 text-sm font-medium text-[#FFF8F0] shadow-[0_10px_26px_rgba(217,119,108,0.32)] transition-all hover:bg-[#C6655A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A856] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F0] whitespace-nowrap"
                      >
                        <Sparkles className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>Mở thư sinh nhật & Thổi nến</span>
                      </button>

                      <div className="flex w-full items-center justify-center gap-2 pt-0.5">
                        <button
                          type="button"
                          onClick={() => setState((prev) => setGalleryOpen(prev, true))}
                          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#E6C5B2] bg-[#FFFCF8] px-3 py-2 text-xs font-medium text-[#4A352F] transition-colors hover:bg-[#FCECE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] whitespace-nowrap"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-[#D9776C]" aria-hidden="true" />
                          <span>Xem cả 10 lời chúc</span>
                        </button>
                        <button
                          type="button"
                          onClick={handleRestart}
                          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[#7A6058] transition-colors hover:bg-[#FCECE0]/80 hover:text-[#4A352F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] whitespace-nowrap"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Đọc lại từ đầu</span>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              </div>

              {/* Right / Bottom Active Stationery Wish Card */}
              <div className="lg:col-span-7">
                <WishCard
                  openedCount={state.openedCount}
                  activeWishIndex={state.activeWishIndex}
                  onPrev={() => setState((prev) => stepActiveWish(prev, -1))}
                  onNext={() => setState((prev) => stepActiveWish(prev, 1))}
                />
              </div>
            </div>

            {/* Keepsake Archive of Opened Wishes */}
            <OpenedWishesArchive
              openedCount={state.openedCount}
              activeWishIndex={state.activeWishIndex}
              onSelectWish={(idx) =>
                setState((prev) => selectOpenedWish(prev, idx))
              }
            />
          </div>
        ) : (
          /* Stage 2: Climax Birthday Letter & Candle-Blowing Ritual */
          <div className="mt-8 w-full sm:mt-10">
            <CelebrationLetter
              candlesBlown={state.candlesBlown}
              onBlowCandles={handleBlowCandles}
              onRelightCandles={handleRelightCandles}
              onOpenGallery={() => setState((prev) => setGalleryOpen(prev, true))}
              onRestart={handleRestart}
            />
          </div>
        )}
      </main>

      {/* Quiet bottom right shortcut "Đọc lại từ đầu" when all 10 wishes are unlocked in unwrapping stage */}
      <AllWishesModal
        isOpen={state.isGalleryOpen}
        onClose={() => setState((prev) => setGalleryOpen(prev, false))}
        onRestart={handleRestart}
      />
    </div>
  );
}
