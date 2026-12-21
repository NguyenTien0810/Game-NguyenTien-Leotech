/**
 * combo.js
 * Chuỗi combo: mỗi câu đúng +1, câu sai reset về 0.
 * Hệ số điểm theo bậc: x1 / x1.2 / x1.5 / x2 (ngưỡng bậc nằm trong COMBO_CONFIG.TIERS).
 * Trạng thái (chuỗi hiện tại, kỷ lục, tổng đúng/sai) được lưu qua storageBridge.
 *
 * Sự kiện: change (mọi thay đổi), tier (đổi bậc hệ số), break (chuỗi bị ngắt khi sai).
 */

import { COMBO_CONFIG, STORAGE_KEYS } from './constants.js';
import { readState, writeState } from './storageBridge.js';
import { createEmitter, createSystemError, isFiniteNumber, mergeConfig } from './util.js';

const SCOPE = 'combo';

export const COMBO_EVENTS = Object.freeze(['change', 'tier', 'break']);

function normalizeTiers(tiers) {
  if (!Array.isArray(tiers) || tiers.length === 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'TIERS phải là mảng có ít nhất một bậc.');
  }
  const sorted = tiers
    .map((tier) => ({ min: tier && tier.min, multiplier: tier && tier.multiplier }))
    .sort((a, b) => a.min - b.min);
  for (const tier of sorted) {
    if (!Number.isInteger(tier.min) || tier.min < 0 || !isFiniteNumber(tier.multiplier) || tier.multiplier <= 0) {
      throw createSystemError(
        SCOPE,
        'INVALID_CONFIG',
        'Mỗi bậc phải có min là số nguyên >= 0 và multiplier là số dương.',
        tier,
      );
    }
  }
  if (sorted[0].min !== 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'Bậc đầu tiên phải có min = 0.');
  }
  for (let index = 1; index < sorted.length; index += 1) {
    if (sorted[index].min === sorted[index - 1].min) {
      throw createSystemError(SCOPE, 'INVALID_CONFIG', `Hai bậc trùng min = ${sorted[index].min}.`);
    }
  }
  return sorted;
}

/**
 * @param {object} [options]
 * @param {object} [options.config] ghi đè COMBO_CONFIG
 * @param {boolean} [options.persist=true] false: không đọc/ghi lưu trữ
 */
export function createCombo(options = {}) {
  const config = mergeConfig(COMBO_CONFIG, options.config);
  if (!Number.isInteger(config.INCREMENT_PER_CORRECT) || config.INCREMENT_PER_CORRECT <= 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'INCREMENT_PER_CORRECT phải là số nguyên dương.');
  }
  const tiers = normalizeTiers(config.TIERS);
  const persistEnabled = options.persist !== false;
  const emitter = createEmitter(COMBO_EVENTS, SCOPE);

  function defaults() {
    return { count: 0, best: 0, totalCorrect: 0, totalWrong: 0 };
  }

  function nonNegativeInt(value) {
    return Number.isInteger(value) && value >= 0 ? value : 0;
  }

  function sanitize(raw) {
    const merged = { ...defaults(), ...raw };
    const count = nonNegativeInt(merged.count);
    return {
      count,
      best: Math.max(nonNegativeInt(merged.best), count),
      totalCorrect: nonNegativeInt(merged.totalCorrect),
      totalWrong: nonNegativeInt(merged.totalWrong),
    };
  }

  let state = sanitize(persistEnabled ? readState(STORAGE_KEYS.combo, defaults()) : defaults());

  function tierIndexFor(count) {
    let found = 0;
    for (let index = 0; index < tiers.length; index += 1) {
      if (count >= tiers[index].min) {
        found = index;
      }
    }
    return found;
  }

  function multiplierFor(count) {
    return tiers[tierIndexFor(count)].multiplier;
  }

  function persist() {
    if (persistEnabled) {
      writeState(STORAGE_KEYS.combo, { ...state });
    }
  }

  function snapshot() {
    const tierIndex = tierIndexFor(state.count);
    const next = tiers[tierIndex + 1] || null;
    return {
      count: state.count,
      best: state.best,
      totalCorrect: state.totalCorrect,
      totalWrong: state.totalWrong,
      multiplier: tiers[tierIndex].multiplier,
      tierIndex,
      nextTierAt: next ? next.min : null,
      toNextTier: next ? next.min - state.count : null,
    };
  }

  /** Ghi nhận một câu đúng. */
  function registerCorrect() {
    const before = snapshot();
    state.count += config.INCREMENT_PER_CORRECT;
    state.totalCorrect += 1;
    if (state.count > state.best) {
      state.best = state.count;
    }
    persist();
    const after = snapshot();
    const result = {
      ...after,
      correct: true,
      previousMultiplier: before.multiplier,
      tierUp: after.tierIndex > before.tierIndex,
      broken: false,
      brokenCount: 0,
    };
    emitter.emit('change', result);
    if (result.tierUp) {
      emitter.emit('tier', result);
    }
    return result;
  }

  /** Ghi nhận một câu sai: chuỗi về 0. */
  function registerWrong() {
    const before = snapshot();
    const brokenCount = state.count;
    state.count = 0;
    state.totalWrong += 1;
    persist();
    const after = snapshot();
    const result = {
      ...after,
      correct: false,
      previousMultiplier: before.multiplier,
      tierUp: false,
      broken: brokenCount > 0,
      brokenCount,
    };
    emitter.emit('change', result);
    if (result.broken) {
      emitter.emit('break', result);
    }
    return result;
  }

  /** Nhân điểm gốc với hệ số hiện tại, làm tròn về số nguyên. */
  function applyToScore(basePoints) {
    if (!isFiniteNumber(basePoints)) {
      throw createSystemError(SCOPE, 'INVALID_SCORE', 'basePoints phải là số hữu hạn.');
    }
    return Math.round(basePoints * multiplierFor(state.count));
  }

  /**
   * Đặt lại chuỗi hiện tại về 0 (ví dụ khi bắt đầu ca mới).
   * @param {{clearBest?: boolean, clearTotals?: boolean}} [resetOptions]
   */
  function reset(resetOptions = {}) {
    state.count = 0;
    if (resetOptions.clearBest === true) {
      state.best = 0;
    }
    if (resetOptions.clearTotals === true) {
      state.totalCorrect = 0;
      state.totalWrong = 0;
    }
    persist();
    const view = snapshot();
    emitter.emit('change', { ...view, correct: null, previousMultiplier: view.multiplier, tierUp: false, broken: false, brokenCount: 0 });
    return view;
  }

  return {
    registerCorrect,
    registerWrong,
    applyToScore,
    getMultiplier: () => multiplierFor(state.count),
    getMultiplierFor: multiplierFor,
    getState: snapshot,
    reset,
    persist,
    on: emitter.on,
    off: emitter.off,
    destroy: () => emitter.clear(),
  };
}
