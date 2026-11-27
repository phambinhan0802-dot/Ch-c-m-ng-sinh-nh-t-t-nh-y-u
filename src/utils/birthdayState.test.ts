import test from 'node:test';
import assert from 'node:assert/strict';
import { BIRTHDAY_WISHES } from '../data/wishes';
import {
  TOTAL_WISHES,
  blowOutCandles,
  canOpenMore,
  createInitialState,
  enterCelebration,
  formatProgressLabel,
  formatWishNumber,
  isAllOpened,
  openNextWish,
  relightCandles,
  resetExperience,
  returnToWishes,
  selectOpenedWish,
  setGalleryOpen,
  stepActiveWish,
} from './birthdayState';

test('contains all 10 exact wishes in order', () => {
  assert.equal(TOTAL_WISHES, 10);
  assert.equal(BIRTHDAY_WISHES.length, 10);
  assert.ok(BIRTHDAY_WISHES[0].text.startsWith('Chúc cậu tuổi mới tựa hoa xuân vừa độ'));
  assert.ok(BIRTHDAY_WISHES[9].text.startsWith('Chúc Thu Trang của tớ một đời hoa nở'));
  for (let i = 0; i < BIRTHDAY_WISHES.length; i++) {
    assert.equal(BIRTHDAY_WISHES[i].id, i + 1);
  }
});

test('initial state starts at 0 / 10 in unwrapping stage', () => {
  const state = createInitialState();
  assert.equal(state.openedCount, 0);
  assert.equal(state.activeWishIndex, null);
  assert.equal(state.stage, 'unwrapping');
  assert.equal(state.candlesBlown, false);
  assert.equal(canOpenMore(state), true);
  assert.equal(isAllOpened(state), false);
  assert.equal(formatProgressLabel(state.openedCount), 'Lời chúc 0 / 10');
});

test('sequentially opens wishes 1 through 10 and caps at 10', () => {
  let state = createInitialState();
  for (let step = 1; step <= 10; step++) {
    state = openNextWish(state);
    assert.equal(state.openedCount, step);
    assert.equal(state.activeWishIndex, step - 1);
    assert.equal(formatProgressLabel(state.openedCount), `Lời chúc ${step} / 10`);
  }

  assert.equal(canOpenMore(state), false);
  assert.equal(isAllOpened(state), true);

  // Opening past 10 does not exceed 10
  const afterExtraTap = openNextWish(state);
  assert.equal(afterExtraTap.openedCount, 10);
  assert.equal(afterExtraTap.activeWishIndex, 9);
});

test('allows revisiting opened wishes without allowing unopened wishes', () => {
  let state = createInitialState();
  state = openNextWish(state); // 1
  state = openNextWish(state); // 2
  state = openNextWish(state); // 3

  // Jump to first wish
  state = selectOpenedWish(state, 0);
  assert.equal(state.activeWishIndex, 0);

  // Attempt to select unopened wish #4 (index 3) is ignored
  const unchanged = selectOpenedWish(state, 3);
  assert.equal(unchanged.activeWishIndex, 0);

  // Step forward and backward within bounds
  state = stepActiveWish(state, 1);
  assert.equal(state.activeWishIndex, 1);
  state = stepActiveWish(state, -1);
  assert.equal(state.activeWishIndex, 0);
  state = stepActiveWish(state, -1); // clamped at 0
  assert.equal(state.activeWishIndex, 0);
});

test('celebration stage requires all 10 wishes opened and handles candle ritual & reset', () => {
  let state = createInitialState();
  state = openNextWish(state);

  // Cannot enter celebration prematurely
  assert.equal(enterCelebration(state).stage, 'unwrapping');

  // Open remaining 9 wishes
  for (let i = 0; i < 9; i++) {
    state = openNextWish(state);
  }
  assert.equal(state.openedCount, 10);

  state = enterCelebration(state);
  assert.equal(state.stage, 'celebration');
  assert.equal(state.candlesBlown, false);

  state = blowOutCandles(state);
  assert.equal(state.candlesBlown, true);

  state = relightCandles(state);
  assert.equal(state.candlesBlown, false);

  state = setGalleryOpen(state, true);
  assert.equal(state.isGalleryOpen, true);

  state = returnToWishes(state);
  assert.equal(state.stage, 'unwrapping');
  assert.equal(state.activeWishIndex, 9);

  const reset = resetExperience();
  assert.deepEqual(reset, createInitialState());
});

test('formatWishNumber pads single digits cleanly', () => {
  assert.equal(formatWishNumber(0), '01');
  assert.equal(formatWishNumber(8), '09');
  assert.equal(formatWishNumber(9), '10');
});
