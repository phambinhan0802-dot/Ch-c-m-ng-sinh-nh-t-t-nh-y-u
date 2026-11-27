import { BIRTHDAY_WISHES } from '../data/wishes';

export type ExperienceStage = 'unwrapping' | 'celebration';

export interface BirthdayState {
  openedCount: number;
  activeWishIndex: number | null; // 0-based index into BIRTHDAY_WISHES
  stage: ExperienceStage;
  candlesBlown: boolean;
  isGalleryOpen: boolean;
}

export const TOTAL_WISHES = BIRTHDAY_WISHES.length;

export function createInitialState(): BirthdayState {
  return {
    openedCount: 0,
    activeWishIndex: null,
    stage: 'unwrapping',
    candlesBlown: false,
    isGalleryOpen: false,
  };
}

export function canOpenMore(state: BirthdayState): boolean {
  return state.openedCount < TOTAL_WISHES;
}

export function isAllOpened(state: BirthdayState): boolean {
  return state.openedCount >= TOTAL_WISHES;
}

export function openNextWish(state: BirthdayState): BirthdayState {
  if (state.openedCount >= TOTAL_WISHES) {
    return state;
  }
  const nextCount = state.openedCount + 1;
  return {
    ...state,
    openedCount: nextCount,
    activeWishIndex: nextCount - 1,
    stage: 'unwrapping',
  };
}

export function selectOpenedWish(state: BirthdayState, index: number): BirthdayState {
  if (index < 0 || index >= state.openedCount) {
    return state;
  }
  return {
    ...state,
    activeWishIndex: index,
    stage: 'unwrapping',
  };
}

export function stepActiveWish(state: BirthdayState, delta: -1 | 1): BirthdayState {
  if (state.activeWishIndex === null || state.openedCount === 0) {
    return state;
  }
  const target = state.activeWishIndex + delta;
  if (target < 0 || target >= state.openedCount) {
    return state;
  }
  return {
    ...state,
    activeWishIndex: target,
  };
}

export function enterCelebration(state: BirthdayState): BirthdayState {
  if (!isAllOpened(state)) {
    return state;
  }
  return {
    ...state,
    stage: 'celebration',
    isGalleryOpen: false,
  };
}

export function returnToWishes(state: BirthdayState): BirthdayState {
  return {
    ...state,
    stage: 'unwrapping',
    activeWishIndex: state.openedCount > 0 ? state.openedCount - 1 : null,
  };
}

export function blowOutCandles(state: BirthdayState): BirthdayState {
  if (state.stage !== 'celebration') {
    return state;
  }
  return {
    ...state,
    candlesBlown: true,
  };
}

export function relightCandles(state: BirthdayState): BirthdayState {
  if (state.stage !== 'celebration') {
    return state;
  }
  return {
    ...state,
    candlesBlown: false,
  };
}

export function setGalleryOpen(state: BirthdayState, open: boolean): BirthdayState {
  return {
    ...state,
    isGalleryOpen: open,
  };
}

export function resetExperience(): BirthdayState {
  return createInitialState();
}

export function formatProgressLabel(openedCount: number, total: number = TOTAL_WISHES): string {
  const clamped = Math.max(0, Math.min(openedCount, total));
  return `Lời chúc ${clamped} / ${total}`;
}

export function formatWishNumber(indexZeroBased: number): string {
  return String(indexZeroBased + 1).padStart(2, '0');
}
