import { ChevronLeft, ChevronRight } from 'lucide-react';
import { BIRTHDAY_WISHES, BIRTHDAY_DATE, RECIPIENT_NAME } from '../data/wishes';
import { TOTAL_WISHES, formatWishNumber } from '../utils/birthdayState';

interface WishCardProps {
  openedCount: number;
  activeWishIndex: number | null;
  onPrev: () => void;
  onNext: () => void;
}

export function WishCard({
  openedCount,
  activeWishIndex,
  onPrev,
  onNext,
}: WishCardProps) {
  const activeWish =
    activeWishIndex !== null && activeWishIndex >= 0 && activeWishIndex < BIRTHDAY_WISHES.length
      ? BIRTHDAY_WISHES[activeWishIndex]
      : null;

  const canGoPrev = activeWishIndex !== null && activeWishIndex > 0;
  const canGoNext = activeWishIndex !== null && activeWishIndex < openedCount - 1;

  return (
    <div className="w-full" aria-live="polite" aria-atomic="true">
      {activeWish ? (
        <article
          key={`wish-card-${activeWish.id}`}
          className="animate-card-reveal relative overflow-hidden rounded-2xl border border-[#EBD6C6] bg-[#FFFCF8]/95 p-6 shadow-[0_14px_38px_rgba(74,53,47,0.07)] sm:p-8 lg:p-10"
        >
          {/* Delicate stationery corner accents */}
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="pointer-events-none absolute top-3.5 left-3.5 h-6 w-6 text-[#E8A856]/50"
          >
            <path d="M2 16 V2 H16" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>
          <svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="pointer-events-none absolute right-3.5 bottom-3.5 h-6 w-6 text-[#E8A856]/50"
          >
            <path d="M34 20 V34 H20" fill="none" stroke="currentColor" strokeWidth="1.2" />
          </svg>

          {/* Clean unboxed editorial header */}
          <div className="flex items-center justify-between gap-4 border-b border-[#EFE0D3] pb-4">
            <div className="flex items-center gap-2.5 text-xs font-medium tracking-wide text-[#7A6058]">
              <span className="font-serif text-sm italic text-[#D9776C]">
                Điều ước số {formatWishNumber(activeWish.id - 1)}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">
                {activeWish.id} / {TOTAL_WISHES}
              </span>
            </div>

            {openedCount > 1 && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!canGoPrev}
                  aria-label="Xem lời chúc trước đó"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#4A352F] transition-colors hover:bg-[#FCECE0] disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C]"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!canGoNext}
                  aria-label="Xem lời chúc tiếp theo đã mở"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#4A352F] transition-colors hover:bg-[#FCECE0] disabled:cursor-not-allowed disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C]"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            )}
          </div>

          {/* Verbatim Wish Text */}
          <blockquote className="my-6 sm:my-7">
            <p className="font-sans text-base leading-[1.85] font-normal text-[#4A352F] sm:text-lg sm:leading-[1.9]">
              “{activeWish.text}”
            </p>
          </blockquote>

          {/* Subtle footer signature */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#EFE0D3] pt-4 text-xs text-[#7A6058]">
            <span className="font-serif italic text-[#7A6058]">
              Gửi {RECIPIENT_NAME}
            </span>
            <span className="tabular-nums">{BIRTHDAY_DATE}</span>
          </div>
        </article>
      ) : (
        <div
          key="wish-card-sealed"
          className="animate-fade-up relative overflow-hidden rounded-2xl border border-[#EBD6C6] bg-[#FCECE0]/70 p-6 text-center shadow-[0_10px_30px_rgba(74,53,47,0.05)] sm:p-8 lg:p-10"
        >
          {/* Wax Seal Motif */}
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-[#E8A856]/45 bg-[#FFF8F0] shadow-sm">
            <svg viewBox="0 0 32 32" className="h-7 w-7 text-[#D9776C]" aria-hidden="true">
              <path
                d="M16 25.5 C9.2 20.6, 6 16.4, 6 12.2 C6 8.8, 8.7 6.5, 11.7 6.5 C13.7 6.5, 15.2 7.6, 16 9.1 C16.8 7.6, 18.3 6.5, 20.3 6.5 C23.3 6.5, 26 8.8, 26 12.2 C26 16.4, 22.8 20.6, 16 25.5 Z"
                fill="currentColor"
              />
            </svg>
          </div>

          <p className="font-serif text-xl font-medium text-[#4A352F] sm:text-2xl">
            Mười tấm thiệp nhỏ đang chờ cậu mở
          </p>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#7A6058] sm:text-base">
            Mỗi lần chạm vào hộp quà là một lời chúc dịu dàng dành riêng cho tuổi hai mươi của cậu trong ngày {BIRTHDAY_DATE}.
          </p>
        </div>
      )}
    </div>
  );
}
