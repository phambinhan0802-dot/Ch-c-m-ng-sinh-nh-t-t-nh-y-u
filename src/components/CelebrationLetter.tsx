import { BookOpen, Flame, RotateCcw, Sparkles } from 'lucide-react';
import { BIRTHDAY_LETTER, RECIPIENT_NAME } from '../data/wishes';
import { BirthdayCakeIllustration } from './BirthdayCakeIllustration';

interface CelebrationLetterProps {
  candlesBlown: boolean;
  onBlowCandles: () => void;
  onRelightCandles: () => void;
  onOpenGallery: () => void;
  onRestart: () => void;
}

export function CelebrationLetter({
  candlesBlown,
  onBlowCandles,
  onRelightCandles,
  onOpenGallery,
  onRestart,
}: CelebrationLetterProps) {
  return (
    <section
      aria-label="Bức thư chúc mừng sinh nhật và nghi thức thổi nến"
      data-candles-blown={candlesBlown ? 'true' : 'false'}
      className="animate-fade-up relative z-20 mx-auto w-full max-w-4xl"
    >
      <div
        className={`overflow-hidden rounded-3xl border transition-colors duration-1000 ${
          candlesBlown
            ? 'border-[#E8A856]/35 bg-[#352420]/92 text-[#FFF8F0] shadow-[0_24px_70px_rgba(0,0,0,0.45)]'
            : 'border-[#EBD6C6] bg-[#FFFCF8]/95 text-[#4A352F] shadow-[0_20px_56px_rgba(74,53,47,0.1)]'
        }`}
      >
        <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12 lg:gap-10 lg:p-12">
          {/* Left / Main Birthday Letter */}
          <div className="lg:col-span-7">
            <p
              className={`text-xs font-medium tracking-wider transition-colors duration-700 ${
                candlesBlown ? 'text-[#F6D59D]' : 'text-[#D9776C]'
              }`}
            >
              {BIRTHDAY_LETTER.dateLine}
            </p>

            <h2
              className={`mt-2 font-serif text-2xl leading-snug font-semibold text-balance sm:text-3xl ${
                candlesBlown ? 'text-[#FFF8F0]' : 'text-[#4A352F]'
              }`}
            >
              {BIRTHDAY_LETTER.salutation}
            </h2>

            <div
              className={`mt-5 space-y-4 text-sm leading-[1.85] sm:text-[15.5px] ${
                candlesBlown ? 'text-[#F5E7DC]' : 'text-[#4A352F]/90'
              }`}
            >
              {BIRTHDAY_LETTER.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div
              className={`mt-6 border-t pt-4 ${
                candlesBlown ? 'border-[#FFF8F0]/15' : 'border-[#EFE0D3]'
              }`}
            >
              <p
                className={`font-serif text-base italic ${
                  candlesBlown ? 'text-[#F6D59D]' : 'text-[#D9776C]'
                }`}
              >
                {BIRTHDAY_LETTER.closing}
              </p>
              <p
                className={`mt-1 text-xs ${
                  candlesBlown ? 'text-[#EAD7CA]/80' : 'text-[#7A6058]'
                }`}
              >
                {BIRTHDAY_LETTER.signature}
              </p>
            </div>
          </div>

          {/* Right / Birthday Cake & Blow Candles Ritual */}
          <div className="flex flex-col items-center text-center lg:col-span-5">
            <BirthdayCakeIllustration candlesBlown={candlesBlown} />

            {!candlesBlown ? (
              <div className="mt-4 flex w-full flex-col items-center gap-3">
                <p className="max-w-xs text-xs leading-relaxed text-[#7A6058]">
                  Mười ngọn nến đã thắp sáng cùng 10 lời chúc dành cho tuổi 20 của cậu.
                </p>
                <button
                  type="button"
                  onClick={onBlowCandles}
                  className="inline-flex min-h-[48px] w-full max-w-[260px] cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#D9776C] px-6 py-3 text-sm font-medium text-[#FFF8F0] shadow-[0_8px_22px_rgba(217,119,108,0.3)] transition-all hover:bg-[#C6655A] active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E8A856] focus-visible:ring-offset-2 whitespace-nowrap"
                >
                  <Flame className="h-4 w-4 shrink-0" />
                  <span>Thổi nến ước nguyện</span>
                </button>
              </div>
            ) : (
              <div className="animate-fade-up mt-4 flex w-full flex-col items-center gap-3">
                <div className="flex items-center gap-1.5 text-[#F6D59D]">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  <span className="font-serif text-lg font-medium">
                    Chúc Mừng Sinh Nhật Tuổi 20!
                  </span>
                </div>
                <p className="max-w-xs text-xs leading-relaxed text-[#F5E7DC]/90 sm:text-sm">
                  Điều ước của {RECIPIENT_NAME} đã khẽ gửi vào ánh sao đêm 28.11.2026. Chúc mọi mong ước của cậu đều sớm hóa thành hiện thực.
                </p>
                <button
                  type="button"
                  onClick={onRelightCandles}
                  className="mt-1 inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#F6D59D]/35 bg-[#FFF8F0]/10 px-4 py-2 text-xs font-medium text-[#FFF8F0] transition-colors hover:bg-[#FFF8F0]/18 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D59D] whitespace-nowrap"
                >
                  <Flame className="h-3.5 w-3.5 text-[#F6D59D]" />
                  <span>Thắp lại nến</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Compact Actions */}
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
        <button
          type="button"
          onClick={onOpenGallery}
          className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] whitespace-nowrap ${
            candlesBlown
              ? 'border-[#F6D59D]/35 bg-[#3B2823]/90 text-[#FFF8F0] hover:bg-[#49322C]'
              : 'border-[#E6C5B2] bg-[#FFFCF8] text-[#4A352F] hover:bg-[#FCECE0]'
          }`}
        >
          <BookOpen className="h-4 w-4 shrink-0 text-[#D9776C]" />
          <span>Xem lại toàn bộ 10 lời chúc</span>
        </button>

        <button
          type="button"
          onClick={onRestart}
          className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9776C] whitespace-nowrap ${
            candlesBlown
              ? 'text-[#EAD7CA] hover:bg-[#FFF8F0]/10 hover:text-[#FFF8F0]'
              : 'text-[#7A6058] hover:bg-[#FCECE0]/80 hover:text-[#4A352F]'
          }`}
        >
          <RotateCcw className="h-4 w-4 shrink-0" />
          <span>Đọc lại từ đầu</span>
        </button>
      </div>
    </section>
  );
}
