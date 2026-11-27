import { useEffect } from 'react';
import { RotateCcw, X } from 'lucide-react';
import { BIRTHDAY_DATE, BIRTHDAY_WISHES, RECIPIENT_NAME } from '../data/wishes';
import { formatWishNumber } from '../utils/birthdayState';

interface AllWishesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onRestart: () => void;
}

export function AllWishesModal({ isOpen, onClose, onRestart }: AllWishesModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#261916]/55 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="all-wishes-title"
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in flex max-h-[88dvh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#EBD6C6] bg-[#FFF8F0] shadow-[0_24px_70px_rgba(38,25,22,0.28)]"
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#EFE0D3] px-6 py-5 sm:px-8">
          <div>
            <h2
              id="all-wishes-title"
              className="font-serif text-xl font-semibold text-[#4A352F] sm:text-2xl"
            >
              Trọn bộ 10 lời chúc dành tặng {RECIPIENT_NAME}
            </h2>
            <p className="mt-0.5 text-xs text-[#7A6058] tabular-nums">
              Sinh nhật tuổi 20 · {BIRTHDAY_DATE}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng bảng tổng hợp lời chúc"
            className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#4A352F] transition-colors hover:bg-[#FCECE0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable 2-column Editorial Grid */}
        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {BIRTHDAY_WISHES.map((wish, idx) => (
              <article
                key={wish.id}
                className="rounded-2xl border border-[#EFE0D3] bg-[#FFFCF8] p-5"
              >
                <p className="font-serif text-sm italic text-[#D9776C]">
                  Lời chúc {formatWishNumber(idx)}
                </p>
                <p className="mt-2.5 text-sm leading-[1.8] text-[#4A352F]">
                  {wish.text}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#EFE0D3] bg-[#FCECE0]/45 px-6 py-4 sm:px-8">
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium text-[#7A6058] transition-colors hover:bg-[#FCECE0] hover:text-[#4A352F] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" />
            <span>Đọc lại từ đầu</span>
          </button>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-xl bg-[#D9776C] px-6 py-2 text-sm font-medium text-[#FFF8F0] transition-colors hover:bg-[#C6655A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A856] whitespace-nowrap"
          >
            Đóng
          </button>
        </div>
      </div>
    </div>
  );
}
