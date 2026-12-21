/**
 * index.js
 * Điểm vào duy nhất của src/systems/: export rõ ràng từng system và bộ điều phối `createGameSystems`.
 *
 * Khởi động (một lần, ví dụ ở main.js):
 *   import * as storage from './storage.js';
 *   import { createGameSystems } from './systems/index.js';
 *   const systems = createGameSystems({ storageModule: storage });
 *
 * Luồng một câu trả lời (`submitAnswer`), theo thứ tự:
 *   combo -> trust -> mistakeLog (mục mới / +1 tim mỗi 15 mục mới / nhật ký sai) -> qcAlert.
 * Mọi tham số được kiểm tra TRƯỚC khi đổi bất kỳ trạng thái nào, nên một câu trả lời lỗi không để lại trạng thái dở dang.
 */

import { SYSTEMS_CONFIG } from './constants.js';
import { createCombo } from './combo.js';
import { assertKnownNpcUid } from './npcLookup.js';
import { createMistakeLog, assertItemId, normalizeMode } from './mistakeLog.js';
import { createQcAlert } from './qcAlert.js';
import { createShiftClock, SHIFT_STATUS } from './shiftClock.js';
import { readState, removeState, useStorageModule } from './storageBridge.js';
import { createTrust } from './trust.js';
import { STORAGE_KEYS } from './constants.js';
import { createSystemError, isFiniteNumber, isPlainObject, mergeConfig } from './util.js';

const SCOPE = 'systems';

export * from './constants.js';
export { createShiftClock, formatClock, SHIFT_STATUS, SHIFT_EVENTS } from './shiftClock.js';
export { createQcAlert, QC_REASONS, QC_EVENTS } from './qcAlert.js';
export { createCombo, COMBO_EVENTS } from './combo.js';
export { createTrust, TRUST_EVENTS } from './trust.js';
export {
  createMistakeLog,
  gradeBlindAnswer,
  normalizeAnswer,
  normalizeMode,
  assertItemId,
  MISTAKE_EVENTS,
} from './mistakeLog.js';
export {
  useStorageModule,
  resetStorageBackend,
  getBackendInfo,
  readState,
  writeState,
  removeState,
} from './storageBridge.js';
export {
  UID_PATTERN,
  setNpcSource,
  resetNpcSource,
  hasNpcDirectory,
  listNpcUids,
  isKnownNpcUid,
  isValidUidFormat,
  assertKnownNpcUid,
  describeNpc,
  lookupNpc,
} from './npcLookup.js';

/** Gắn sự kiện lưu trạng thái khi tab ẩn / đóng. Trả về hàm gỡ. */
function bindPageLifecycle(onLeave) {
  const cleanups = [];
  if (typeof globalThis.addEventListener === 'function') {
    globalThis.addEventListener('pagehide', onLeave);
    cleanups.push(() => globalThis.removeEventListener('pagehide', onLeave));
  }
  const doc = globalThis.document;
  if (doc && typeof doc.addEventListener === 'function') {
    const onVisibility = () => {
      if (doc.visibilityState === 'hidden') {
        onLeave();
      }
    };
    doc.addEventListener('visibilitychange', onVisibility);
    cleanups.push(() => doc.removeEventListener('visibilitychange', onVisibility));
  }
  return () => {
    for (const cleanup of cleanups) {
      cleanup();
    }
  };
}

/**
 * Tạo toàn bộ hệ thống và nối chúng với nhau.
 *
 * @param {object} [options]
 * @param {object} [options.storageModule] module storage.js của game (xem storageBridge.js)
 * @param {boolean} [options.persist=true] false: không đọc/ghi lưu trữ (kiểm thử)
 * @param {boolean} [options.requireRunningShift] true: từ chối câu trả lời khi ca chưa chạy
 * @param {boolean} [options.bindPageLifecycle] false: không tự lưu khi tab ẩn/đóng
 * @param {object} [options.config] ghi đè theo từng system: { shiftClock, qcAlert, combo, trust, mistakeLog, blind }
 * @param {() => number} [options.now] đồng hồ dùng chung (mặc định Date.now)
 */
export function createGameSystems(options = {}) {
  const settings = mergeConfig(SYSTEMS_CONFIG, {
    REQUIRE_RUNNING_SHIFT: options.requireRunningShift,
    BIND_PAGE_LIFECYCLE: options.bindPageLifecycle,
  });
  const overrides = isPlainObject(options.config) ? options.config : {};
  const persist = options.persist !== false;
  const now = typeof options.now === 'function' ? options.now : undefined;

  if (options.storageModule !== undefined) {
    useStorageModule(options.storageModule);
  }

  const trust = createTrust({ config: overrides.trust, persist });
  const shiftClock = createShiftClock({ config: overrides.shiftClock, persist, now });
  const combo = createCombo({ config: overrides.combo, persist });
  const qcAlert = createQcAlert({ config: overrides.qcAlert, persist, now });
  const mistakeLog = createMistakeLog({
    config: overrides.mistakeLog,
    blindConfig: overrides.blind,
    persist,
    now,
  });
  let destroyed = false;

  function assertAlive() {
    if (destroyed) {
      throw createSystemError(SCOPE, 'DESTROYED', 'Bộ systems đã bị hủy (destroy), hãy tạo bản mới.');
    }
  }

  /**
   * Gửi một câu trả lời qua toàn bộ hệ thống.
   *
   * @param {object} answer
   * @param {string} answer.uid uid NPC (ví dụ "ep_thai")
   * @param {string|number} answer.itemId mã mục học
   * @param {boolean} answer.correct đúng/sai
   * @param {boolean} [answer.blind=false] true nếu là thử thách mù nghĩa (trust sai -8)
   * @param {string} [answer.mode='check'] chế độ ("check" | "review" hoặc "kiểm tra" | "ôn tập")
   * @param {string} [answer.prompt] nội dung câu hỏi
   * @param {string} [answer.expected] đáp án đúng
   * @param {string} [answer.given] đáp án đã chọn/gõ
   * @param {number} [answer.basePoints] điểm gốc; kết quả trả về `scoreAwarded` = điểm gốc x hệ số combo SAU câu này
   */
  function submitAnswer(answer) {
    assertAlive();
    if (!isPlainObject(answer)) {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer phải là object.');
    }
    // Kiểm tra toàn bộ đầu vào trước khi đổi bất kỳ trạng thái nào.
    assertKnownNpcUid(answer.uid, SCOPE);
    const itemId = assertItemId(answer.itemId);
    if (typeof answer.correct !== 'boolean') {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer.correct phải là true hoặc false.');
    }
    if (answer.basePoints !== undefined && !isFiniteNumber(answer.basePoints)) {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer.basePoints phải là số hữu hạn.');
    }
    if (settings.REQUIRE_RUNNING_SHIFT && shiftClock.getState().status !== SHIFT_STATUS.RUNNING) {
      throw createSystemError(SCOPE, 'SHIFT_NOT_RUNNING', 'Ca làm việc chưa chạy nên không nhận câu trả lời.');
    }

    const isBlind = answer.blind === true;
    const mode = normalizeMode(answer.mode);

    const comboResult = answer.correct ? combo.registerCorrect() : combo.registerWrong();
    const trustResult = trust.applyAnswer(answer.uid, { correct: answer.correct, blind: isBlind });
    const mistakeResult = mistakeLog.recordAnswer({
      itemId,
      correct: answer.correct,
      mode,
      uid: answer.uid,
      prompt: answer.prompt,
      expected: answer.expected,
      given: answer.given,
      blind: isBlind,
    });
    const qcResult = qcAlert.recordAnswer({
      uid: answer.uid,
      correct: answer.correct,
      trust: trustResult.after,
    });

    const scoreAwarded =
      answer.correct && isFiniteNumber(answer.basePoints) ? Math.round(answer.basePoints * comboResult.multiplier) : 0;

    return {
      uid: answer.uid,
      itemId,
      correct: answer.correct,
      blind: isBlind,
      mode,
      scoreAwarded,
      combo: comboResult,
      trust: trustResult,
      mistake: mistakeResult,
      qc: qcResult,
      shift: shiftClock.getState(),
    };
  }

  /**
   * Mở thử thách mù nghĩa cho một mục (chỉ ở chế độ kiểm tra / ôn tập).
   * @param {{item: object, uid: string, mode?: string}} challenge
   */
  function startBlindChallenge(challenge) {
    assertAlive();
    if (!isPlainObject(challenge)) {
      throw createSystemError(SCOPE, 'INVALID_CHALLENGE', 'challenge phải là object {item, uid, mode}.');
    }
    assertKnownNpcUid(challenge.uid, SCOPE);
    return mistakeLog.startBlindChallenge(challenge.item, { mode: challenge.mode, uid: challenge.uid });
  }

  /**
   * Trả lời thử thách mù nghĩa: chấm đúng/sai theo đáp án rồi đi qua submitAnswer (trust sai -8).
   * @param {{challengeId: string, answer: string, basePoints?: number}} reply
   */
  function answerBlindChallenge(reply) {
    assertAlive();
    if (!isPlainObject(reply)) {
      throw createSystemError(SCOPE, 'INVALID_CHALLENGE', 'reply phải là object {challengeId, answer}.');
    }
    if (settings.REQUIRE_RUNNING_SHIFT && shiftClock.getState().status !== SHIFT_STATUS.RUNNING) {
      throw createSystemError(SCOPE, 'SHIFT_NOT_RUNNING', 'Ca làm việc chưa chạy nên không nhận câu trả lời.');
    }
    const graded = mistakeLog.gradeBlindChallenge(reply.challengeId, reply.answer);
    const result = submitAnswer({
      uid: graded.uid,
      itemId: graded.itemId,
      correct: graded.correct,
      blind: true,
      mode: graded.mode,
      prompt: graded.term,
      expected: graded.expected,
      given: graded.given,
      basePoints: reply.basePoints,
    });
    return {
      ...result,
      challengeId: graded.challengeId,
      term: graded.term,
      expected: graded.expected,
      given: graded.given,
    };
  }

  /** Bắt đầu một ca mới: đồng hồ về 480s, chuỗi combo và cảnh báo QC được làm mới. */
  function startShift() {
    assertAlive();
    const status = shiftClock.getState().status;
    if (status === SHIFT_STATUS.RUNNING) {
      return false;
    }
    if (status === SHIFT_STATUS.PAUSED) {
      return shiftClock.resume();
    }
    combo.reset();
    qcAlert.reset();
    return shiftClock.start();
  }

  /** Ảnh chụp trạng thái toàn bộ hệ thống (để vẽ giao diện / gỡ lỗi). */
  function getSnapshot() {
    return {
      shift: shiftClock.getState(),
      combo: combo.getState(),
      qc: qcAlert.getState(),
      mistakes: mistakeLog.getState(),
      trust: trust.snapshot(),
    };
  }

  /** Lưu ngay mọi trạng thái. */
  function persistAll() {
    shiftClock.persist();
    combo.persist();
    trust.persist();
    qcAlert.persist();
    mistakeLog.persist();
  }

  /** Xóa mọi trạng thái đã lưu và đưa các system về ban đầu. Không đụng vào src/data/. */
  function resetAll() {
    assertAlive();
    shiftClock.reset({ clearShiftNumber: true });
    combo.reset({ clearBest: true, clearTotals: true });
    trust.reset();
    qcAlert.reset();
    mistakeLog.reset();
  }

  const unbindLifecycle = settings.BIND_PAGE_LIFECYCLE ? bindPageLifecycle(persistAll) : () => {};

  function destroy() {
    if (destroyed) {
      return;
    }
    persistAll();
    unbindLifecycle();
    shiftClock.destroy();
    combo.destroy();
    trust.destroy();
    qcAlert.destroy();
    mistakeLog.destroy();
    destroyed = true;
  }

  return {
    shiftClock,
    qcAlert,
    combo,
    trust,
    mistakeLog,
    submitAnswer,
    startBlindChallenge,
    answerBlindChallenge,
    startShift,
    getSnapshot,
    persistAll,
    resetAll,
    destroy,
  };
}

let sharedSystems = null;

/** Phiên bản dùng chung (singleton): tạo ở lần gọi đầu, các lần sau trả về cùng đối tượng. */
export function getGameSystems(options) {
  if (sharedSystems === null) {
    sharedSystems = createGameSystems(options);
  }
  return sharedSystems;
}

/** Hủy phiên bản dùng chung (để lần gọi getGameSystems sau tạo lại). */
export function destroyGameSystems() {
  if (sharedSystems !== null) {
    sharedSystems.destroy();
    sharedSystems = null;
  }
}

/** Xóa toàn bộ khóa lưu trữ của bộ systems (không tạo lại hệ thống). */
export function clearSavedSystemsState() {
  for (const name of Object.values(STORAGE_KEYS)) {
    removeState(name);
  }
}

/** Đọc thô một trạng thái đã lưu (chỉ để gỡ lỗi). */
export function peekSavedState(name) {
  return readState(name, null);
}
