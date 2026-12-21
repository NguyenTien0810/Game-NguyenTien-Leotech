/**
 * trust.js
 * Độ tin cậy của từng NPC, tra cứu CHỈ qua uid (ví dụ ep_thai, lap_phuong_anh).
 *
 *  - Thang 0..100, mặc định 50 cho mọi uid chưa có dữ liệu.
 *  - Trả lời đúng +3, sai -5; thử thách mù nghĩa sai -8 (đúng +3).
 *  - Giá trị luôn bị chặn trong [MIN, MAX]. uid phải hợp lệ về định dạng và (nếu đọc được
 *    danh bạ từ src/data/npcs.js) phải tồn tại trong đó; src/data/ không bao giờ bị sửa.
 *
 * Sự kiện: change (mỗi lần trust của một uid đổi), reset.
 */

import { QC_CONFIG, STORAGE_KEYS, TRUST_CONFIG } from './constants.js';
import { assertKnownNpcUid, isValidUidFormat, listNpcUids } from './npcLookup.js';
import { readState, writeState } from './storageBridge.js';
import { clamp, createEmitter, createSystemError, isFiniteNumber, isPlainObject, mergeConfig } from './util.js';

const SCOPE = 'trust';

export const TRUST_EVENTS = Object.freeze(['change', 'reset']);

/**
 * @param {object} [options]
 * @param {object} [options.config] ghi đè TRUST_CONFIG
 * @param {number} [options.lowThreshold] ngưỡng "thấp" cho isLow (mặc định QC_CONFIG.LOW_TRUST_THRESHOLD)
 * @param {(uid:string)=>void} [options.assertUid] hàm kiểm tra uid thay cho mặc định
 * @param {() => string[]} [options.listUids] hàm liệt kê uid thay cho mặc định
 * @param {boolean} [options.persist=true] false: không đọc/ghi lưu trữ
 */
export function createTrust(options = {}) {
  const config = mergeConfig(TRUST_CONFIG, options.config);
  for (const key of ['MIN', 'MAX', 'DEFAULT', 'CORRECT_DELTA', 'WRONG_DELTA', 'BLIND_WRONG_DELTA', 'BLIND_CORRECT_DELTA']) {
    if (!isFiniteNumber(config[key])) {
      throw createSystemError(SCOPE, 'INVALID_CONFIG', `${key} phải là số hữu hạn.`);
    }
  }
  if (config.MIN >= config.MAX) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'MIN phải nhỏ hơn MAX.');
  }
  if (config.DEFAULT < config.MIN || config.DEFAULT > config.MAX) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'DEFAULT phải nằm trong [MIN, MAX].');
  }

  const lowThreshold = isFiniteNumber(options.lowThreshold) ? options.lowThreshold : QC_CONFIG.LOW_TRUST_THRESHOLD;
  const assertUid = typeof options.assertUid === 'function' ? options.assertUid : (uid) => assertKnownNpcUid(uid, SCOPE);
  const listUids = typeof options.listUids === 'function' ? options.listUids : listNpcUids;
  const persistEnabled = options.persist !== false;
  const emitter = createEmitter(TRUST_EVENTS, SCOPE);

  function sanitize(raw) {
    const values = {};
    const stored = raw && isPlainObject(raw.values) ? raw.values : {};
    for (const [uid, value] of Object.entries(stored)) {
      if (isValidUidFormat(uid) && isFiniteNumber(value)) {
        values[uid] = clamp(value, config.MIN, config.MAX);
      }
    }
    return { values };
  }

  let state = sanitize(persistEnabled ? readState(STORAGE_KEYS.trust, { values: {} }) : { values: {} });

  function persist() {
    if (persistEnabled) {
      writeState(STORAGE_KEYS.trust, { values: { ...state.values } });
    }
  }

  function currentValue(uid) {
    return Object.prototype.hasOwnProperty.call(state.values, uid) ? state.values[uid] : config.DEFAULT;
  }

  /** Độ tin cậy hiện tại của uid (mặc định 50 nếu chưa có dữ liệu). */
  function getTrust(uid) {
    assertUid(uid);
    return currentValue(uid);
  }

  /** uid có đang ở mức thấp (<= ngưỡng QC) không. */
  function isLow(uid) {
    return getTrust(uid) <= lowThreshold;
  }

  function deltaFor(correct, blind) {
    if (correct) {
      return blind ? config.BLIND_CORRECT_DELTA : config.CORRECT_DELTA;
    }
    return blind ? config.BLIND_WRONG_DELTA : config.WRONG_DELTA;
  }

  /**
   * Áp dụng kết quả một câu trả lời cho NPC `uid`.
   * @param {string} uid
   * @param {{correct: boolean, blind?: boolean}} answer
   */
  function applyAnswer(uid, answer) {
    assertUid(uid);
    if (!answer || typeof answer.correct !== 'boolean') {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer.correct phải là true hoặc false.');
    }
    const blind = answer.blind === true;
    const before = currentValue(uid);
    const rawDelta = deltaFor(answer.correct, blind);
    const after = clamp(before + rawDelta, config.MIN, config.MAX);
    state.values[uid] = after;
    persist();
    const result = {
      uid,
      correct: answer.correct,
      blind,
      before,
      after,
      rawDelta,
      delta: after - before,
      low: after <= lowThreshold,
    };
    emitter.emit('change', result);
    return result;
  }

  /** Đặt trực tiếp trust của một uid (ví dụ do sự kiện cốt truyện). Giá trị bị chặn trong [MIN, MAX]. */
  function setTrust(uid, value) {
    assertUid(uid);
    if (!isFiniteNumber(value)) {
      throw createSystemError(SCOPE, 'INVALID_VALUE', 'Giá trị trust phải là số hữu hạn.');
    }
    const before = currentValue(uid);
    const after = clamp(value, config.MIN, config.MAX);
    state.values[uid] = after;
    persist();
    const result = {
      uid,
      correct: null,
      blind: false,
      before,
      after,
      rawDelta: value - before,
      delta: after - before,
      low: after <= lowThreshold,
    };
    emitter.emit('change', result);
    return result;
  }

  /** Các uid đã có dữ liệu riêng (khác mặc định hoặc đã từng được cập nhật). */
  function getAll() {
    return { ...state.values };
  }

  /** Giá trị của mọi NPC đã biết từ npcs.js (kèm uid đã có dữ liệu), uid chưa có dữ liệu nhận giá trị mặc định. */
  function snapshot() {
    const result = {};
    for (const uid of listUids()) {
      result[uid] = currentValue(uid);
    }
    for (const uid of Object.keys(state.values)) {
      result[uid] = state.values[uid];
    }
    return result;
  }

  /**
   * Đưa trust về mặc định.
   * @param {string} [uid] bỏ trống để đặt lại toàn bộ
   */
  function reset(uid) {
    if (uid === undefined) {
      state = { values: {} };
    } else {
      assertUid(uid);
      delete state.values[uid];
    }
    persist();
    emitter.emit('reset', { uid: uid === undefined ? null : uid });
  }

  return {
    getTrust,
    isLow,
    applyAnswer,
    setTrust,
    getAll,
    snapshot,
    reset,
    persist,
    getConfig: () => ({ ...config, LOW_THRESHOLD: lowThreshold }),
    on: emitter.on,
    off: emitter.off,
    destroy: () => emitter.clear(),
  };
}
