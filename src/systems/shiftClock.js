/**
 * shiftClock.js
 * Đồng hồ ca làm việc: 480 giây, cảnh báo ở 120 giây và 30 giây còn lại.
 *
 * - Thời gian trôi được tính theo chênh lệch đồng hồ (không đếm số tick), mỗi lần chênh lệch
 *   bị chặn ở MAX_TICK_DELTA_MS để tab ẩn / máy ngủ không làm mất cả ca.
 * - Trạng thái lưu qua storageBridge. Nếu trang được nạp lại khi ca đang chạy, ca được khôi phục
 *   ở trạng thái TẠM DỪNG với đúng số giây còn lại; người chơi gọi resume() để chơi tiếp.
 * - Mỗi mốc cảnh báo chỉ phát một lần trong một ca (kể cả sau khi nạp lại trang).
 *
 * Sự kiện: start, tick, warning, pause, resume, end, reset (đăng ký bằng on()).
 */

import { SHIFT_CONFIG, STORAGE_KEYS } from './constants.js';
import { readState, writeState } from './storageBridge.js';
import { clamp, createEmitter, createSystemError, isFiniteNumber, mergeConfig } from './util.js';

const SCOPE = 'shiftClock';

export const SHIFT_STATUS = Object.freeze({
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused',
  ENDED: 'ended',
});

export const SHIFT_EVENTS = Object.freeze(['start', 'tick', 'warning', 'pause', 'resume', 'end', 'reset']);

/** Định dạng số giây thành "mm:ss". */
export function formatClock(totalSec) {
  const seconds = Math.max(0, Math.floor(Number(totalSec) || 0));
  const minutes = String(Math.floor(seconds / 60)).padStart(2, '0');
  const rest = String(seconds % 60).padStart(2, '0');
  return `${minutes}:${rest}`;
}

function validateConfig(config) {
  if (!Number.isInteger(config.DURATION_SEC) || config.DURATION_SEC <= 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'DURATION_SEC phải là số nguyên dương.');
  }
  if (!Array.isArray(config.WARNING_THRESHOLDS_SEC)) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'WARNING_THRESHOLDS_SEC phải là mảng số giây.');
  }
  for (const threshold of config.WARNING_THRESHOLDS_SEC) {
    if (!Number.isInteger(threshold) || threshold <= 0 || threshold >= config.DURATION_SEC) {
      throw createSystemError(
        SCOPE,
        'INVALID_CONFIG',
        `Mốc cảnh báo ${String(threshold)} phải là số nguyên trong khoảng (0, ${config.DURATION_SEC}).`,
      );
    }
  }
  if (!isFiniteNumber(config.TICK_INTERVAL_MS) || config.TICK_INTERVAL_MS <= 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'TICK_INTERVAL_MS phải là số dương.');
  }
  if (!isFiniteNumber(config.MAX_TICK_DELTA_MS) || config.MAX_TICK_DELTA_MS <= 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'MAX_TICK_DELTA_MS phải là số dương.');
  }
}

/**
 * @param {object} [options]
 * @param {object} [options.config] ghi đè SHIFT_CONFIG
 * @param {() => number} [options.now] đồng hồ (mặc định Date.now), dùng để kiểm thử
 * @param {Function} [options.setInterval] hàm đặt bộ lặp, dùng để kiểm thử
 * @param {Function} [options.clearInterval] hàm hủy bộ lặp, dùng để kiểm thử
 * @param {boolean} [options.persist=true] false: không đọc/ghi lưu trữ
 */
export function createShiftClock(options = {}) {
  const config = mergeConfig(SHIFT_CONFIG, options.config);
  validateConfig(config);

  const now = typeof options.now === 'function' ? options.now : Date.now;
  const startInterval =
    typeof options.setInterval === 'function'
      ? options.setInterval
      : (handler, ms) => globalThis.setInterval(handler, ms);
  const stopInterval =
    typeof options.clearInterval === 'function'
      ? options.clearInterval
      : (handle) => globalThis.clearInterval(handle);
  const persistEnabled = options.persist !== false;

  const durationMs = config.DURATION_SEC * 1000;
  const thresholds = [...config.WARNING_THRESHOLDS_SEC].sort((a, b) => b - a);
  const emitter = createEmitter(SHIFT_EVENTS, SCOPE);

  let timerHandle = null;
  let lastTickAt = 0;
  let lastPersistedSec = null;
  let destroyed = false;

  function defaults() {
    return {
      status: SHIFT_STATUS.IDLE,
      remainingMs: durationMs,
      shiftNumber: 0,
      warningsFired: [],
    };
  }

  function sanitize(raw) {
    const next = { ...defaults(), ...raw };
    if (!Object.values(SHIFT_STATUS).includes(next.status)) {
      next.status = SHIFT_STATUS.IDLE;
    }
    next.remainingMs = isFiniteNumber(next.remainingMs) ? clamp(next.remainingMs, 0, durationMs) : durationMs;
    next.shiftNumber = Number.isInteger(next.shiftNumber) && next.shiftNumber >= 0 ? next.shiftNumber : 0;
    next.warningsFired = Array.isArray(next.warningsFired)
      ? next.warningsFired.filter((threshold) => thresholds.includes(threshold))
      : [];
    if (next.status === SHIFT_STATUS.RUNNING) {
      next.status = SHIFT_STATUS.PAUSED;
    }
    if (next.status === SHIFT_STATUS.IDLE) {
      next.remainingMs = durationMs;
      next.warningsFired = [];
    } else if (next.remainingMs <= 0) {
      next.status = SHIFT_STATUS.ENDED;
      next.remainingMs = 0;
    }
    return next;
  }

  let state = sanitize(persistEnabled ? readState(STORAGE_KEYS.shiftClock, defaults()) : defaults());

  function snapshot() {
    const remainingSec = Math.ceil(state.remainingMs / 1000);
    const nextWarning = thresholds.find((threshold) => !state.warningsFired.includes(threshold));
    return {
      status: state.status,
      shiftNumber: state.shiftNumber,
      durationSec: config.DURATION_SEC,
      remainingMs: Math.round(state.remainingMs),
      remainingSec,
      elapsedSec: config.DURATION_SEC - remainingSec,
      progress: clamp(1 - state.remainingMs / durationMs, 0, 1),
      display: formatClock(remainingSec),
      warningsFired: [...state.warningsFired],
      nextWarningSec: nextWarning === undefined ? null : nextWarning,
    };
  }

  function persist() {
    lastPersistedSec = Math.ceil(state.remainingMs / 1000);
    if (!persistEnabled) {
      return;
    }
    writeState(STORAGE_KEYS.shiftClock, {
      status: state.status,
      remainingMs: Math.round(state.remainingMs),
      shiftNumber: state.shiftNumber,
      warningsFired: [...state.warningsFired],
    });
  }

  function assertAlive() {
    if (destroyed) {
      throw createSystemError(SCOPE, 'DESTROYED', 'Đồng hồ ca đã bị hủy (destroy), hãy tạo bản mới.');
    }
  }

  function beginTimer() {
    stopTimer();
    lastTickAt = now();
    timerHandle = startInterval(tick, config.TICK_INTERVAL_MS);
  }

  function stopTimer() {
    if (timerHandle !== null) {
      stopInterval(timerHandle);
      timerHandle = null;
    }
  }

  /** Trừ thời gian đã trôi và trả về các mốc cảnh báo vừa chạm (từ lớn đến nhỏ). */
  function advance() {
    const current = now();
    let delta = current - lastTickAt;
    lastTickAt = current;
    if (!(delta > 0)) {
      delta = 0;
    }
    if (delta > config.MAX_TICK_DELTA_MS) {
      delta = config.MAX_TICK_DELTA_MS;
    }
    state.remainingMs = Math.max(0, state.remainingMs - delta);
    const remainingSec = Math.ceil(state.remainingMs / 1000);
    const fired = [];
    for (const threshold of thresholds) {
      if (remainingSec <= threshold && !state.warningsFired.includes(threshold)) {
        state.warningsFired.push(threshold);
        fired.push(threshold);
      }
    }
    return fired;
  }

  function finish() {
    stopTimer();
    state.status = SHIFT_STATUS.ENDED;
    state.remainingMs = 0;
    persist();
    emitter.emit('end', snapshot());
  }

  function tick() {
    if (state.status !== SHIFT_STATUS.RUNNING) {
      return;
    }
    const fired = advance();
    const view = snapshot();
    for (const threshold of fired) {
      emitter.emit('warning', { ...view, thresholdSec: threshold });
    }
    emitter.emit('tick', view);
    if (state.status !== SHIFT_STATUS.RUNNING) {
      return;
    }
    if (state.remainingMs <= 0) {
      finish();
      return;
    }
    if (view.remainingSec !== lastPersistedSec || fired.length > 0) {
      persist();
    }
  }

  /** Bắt đầu ca mới (từ idle/ended) hoặc tiếp tục nếu đang tạm dừng. Trả về false nếu đang chạy. */
  function start() {
    assertAlive();
    if (state.status === SHIFT_STATUS.RUNNING) {
      return false;
    }
    if (state.status === SHIFT_STATUS.PAUSED) {
      return resume();
    }
    state.status = SHIFT_STATUS.RUNNING;
    state.remainingMs = durationMs;
    state.warningsFired = [];
    state.shiftNumber += 1;
    beginTimer();
    persist();
    emitter.emit('start', snapshot());
    return true;
  }

  function pause() {
    assertAlive();
    if (state.status !== SHIFT_STATUS.RUNNING) {
      return false;
    }
    advance();
    stopTimer();
    state.status = SHIFT_STATUS.PAUSED;
    persist();
    emitter.emit('pause', snapshot());
    if (state.remainingMs <= 0) {
      state.status = SHIFT_STATUS.ENDED;
      persist();
      emitter.emit('end', snapshot());
    }
    return true;
  }

  function resume() {
    assertAlive();
    if (state.status !== SHIFT_STATUS.PAUSED) {
      return false;
    }
    state.status = SHIFT_STATUS.RUNNING;
    beginTimer();
    persist();
    emitter.emit('resume', snapshot());
    return true;
  }

  /**
   * Đưa đồng hồ về trạng thái chờ với đủ thời gian.
   * @param {{clearShiftNumber?: boolean}} [resetOptions] clearShiftNumber=true: đưa số thứ tự ca về 0
   */
  function reset(resetOptions = {}) {
    assertAlive();
    stopTimer();
    const shiftNumber = resetOptions.clearShiftNumber === true ? 0 : state.shiftNumber;
    state = { ...defaults(), shiftNumber };
    persist();
    emitter.emit('reset', snapshot());
    return snapshot();
  }

  function getState() {
    return snapshot();
  }

  function getRemainingSec() {
    return Math.ceil(state.remainingMs / 1000);
  }

  function isRunning() {
    return state.status === SHIFT_STATUS.RUNNING;
  }

  function destroy() {
    if (destroyed) {
      return;
    }
    stopTimer();
    persist();
    emitter.clear();
    destroyed = true;
  }

  return {
    start,
    pause,
    resume,
    reset,
    getState,
    getRemainingSec,
    isRunning,
    persist,
    destroy,
    on: emitter.on,
    off: emitter.off,
  };
}
