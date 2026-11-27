import { BIRTHDAY_WISHES } from '../data/wishes';
import { formatWishNumber } from '../utils/birthdayState';

interface OpenedWishesArchiveProps {
  openedCount: number;
  activeWishIndex: number | null;
  onSelectWish: (index: number) => void;
}

export function OpenedWishesArchive({
  openedCount,
  activeWishIndex,
  onSelectWish,
}: OpenedWishesArchiveProps) {
  if (openedCount <= 0) {
    return null;
  }

  const openedWishes = BIRTHDAY_WISHES.slice(0, openedCount);

  return (
    <section
      aria-label="Danh sách những lời chúc đã mở"
      className="mx-auto mt-10 w-full max-w-5xl border-t border-[#EBD6C6]/80 pt-7 sm:mt-12"
    >
      <div className="mb-4 flex items-baseline justify-between gap-4">
        <h2 className="font-serif text-lg font-medium text-[#4A352F] sm:text-xl">
          Những lời chúc đã mở
        </h2>
        <span className="text-xs text-[#7A6058] tabular-nums">
          Chạm vào từng tấm thiệp để xem lại
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-2">
        {openedWishes.map((wish, idx) => {
          const isSelected = activeWishIndex === idx;
          return (
            <button
              key={wish.id}
              type="button"
              onClick={() => onSelectWish(idx)}
              aria-current={isSelected ? 'true' : undefined}
              className={`group flex min-h-[64px] w-full cursor-pointer items-start gap-3.5 rounded-xl border px-4 py-3.5 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] ${
                isSelected
                  ? 'border-[#D9776C]/60 bg-[#FFFCF8] shadow-[0_6px_18px_rgba(217,119,108,0.1)]'
                  : 'border-[#EFE0D3] bg-[#FFFCF8]/65 hover:border-[#E2C2AE] hover:bg-[#FFFCF8]'
              }`}
            >
              <span
                className={`mt-0.5 shrink-0 font-serif text-sm italic tabular-nums ${
                  isSelected ? 'text-[#D9776C]' : 'text-[#9A7A6E]'
                }`}
              >
                {formatWishNumber(idx)}
              </span>
              <span className="line-clamp-2 text-sm leading-relaxed text-[#4A352F]/90">
                {wish.text}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
