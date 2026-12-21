/**
 * qcAlert.js
 * Cảnh báo QC. Một cảnh báo được bật cho một NPC (theo uid) khi:
 *   - CONSECUTIVE_WRONG: người chơi sai liên tiếp từ 2 câu trở lên (chuỗi sai tính chung mọi NPC), hoặc
 *   - LOW_TRUST: trust của NPC <= 25.
 * Một cảnh báo có thể mang cả hai lý do và tự gỡ khi mọi lý do đã hết
 * (trả lời đúng làm chuỗi sai về 0; trust hồi lên trên ngưỡng).
 *
 * uid được kiểm tra qua src/data/npcs.js (chỉ đọc). Trạng thái cảnh báo lưu qua storageBridge.
 *
 * Sự kiện: raise (cảnh báo mới), update (đổi lý do/số liệu), resolve (hết lý do), dismiss (người chơi bỏ qua).
 */

import { QC_CONFIG, STORAGE_KEYS } from './constants.js';
import { assertKnownNpcUid, describeNpc, isValidUidFormat } from './npcLookup.js';
import { readState, writeState } from './storageBridge.js';
import { createEmitter, createSystemError, isFiniteNumber, isPlainObject, mergeConfig } from './util.js';

const SCOPE = 'qcAlert';

export const QC_REASONS = Object.freeze({
  CONSECUTIVE_WRONG: 'CONSECUTIVE_WRONG',
  LOW_TRUST: 'LOW_TRUST',
});

export const QC_EVENTS = Object.freeze(['raise', 'update', 'resolve', 'dismiss']);

/**
 * @param {object} [options]
 * @param {object} [options.config] ghi đè QC_CONFIG
 * @param {() => number} [options.now] đồng hồ (mặc định Date.now)
 * @param {(uid:string)=>void} [options.assertUid] hàm kiểm tra uid thay cho mặc định
 * @param {(uid:string)=>{uid:string,workshop:string|null,name:string|null}} [options.describeNpc] mô tả NPC thay cho mặc định
 * @param {boolean} [options.persist=true] false: không đọc/ghi lưu trữ
 */
export function createQcAlert(options = {}) {
  const config = mergeConfig(QC_CONFIG, options.config);
  if (!Number.isInteger(config.CONSECUTIVE_WRONG_THRESHOLD) || config.CONSECUTIVE_WRONG_THRESHOLD < 1) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'CONSECUTIVE_WRONG_THRESHOLD phải là số nguyên >= 1.');
  }
  if (!isFiniteNumber(config.LOW_TRUST_THRESHOLD)) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'LOW_TRUST_THRESHOLD phải là số hữu hạn.');
  }

  const now = typeof options.now === 'function' ? options.now : Date.now;
  const assertUid = typeof options.assertUid === 'function' ? options.assertUid : (uid) => assertKnownNpcUid(uid, SCOPE);
  const describe = typeof options.describeNpc === 'function' ? options.describeNpc : describeNpc;
  const persistEnabled = options.persist !== false;
  const emitter = createEmitter(QC_EVENTS, SCOPE);
  const validReasons = Object.values(QC_REASONS);

  function defaults() {
    return { streak: 0, totalRaised: 0, alerts: {} };
  }

  function sanitize(raw) {
    const merged = { ...defaults(), ...raw };
    const alerts = {};
    const stored = isPlainObject(merged.alerts) ? merged.alerts : {};
    for (const [uid, alert] of Object.entries(stored)) {
      if (!isValidUidFormat(uid) || !isPlainObject(alert) || !Array.isArray(alert.reasons)) {
        continue;
      }
      const reasons = alert.reasons.filter((reason) => validReasons.includes(reason));
      if (reasons.length === 0) {
        continue;
      }
      alerts[uid] = {
        uid,
        workshop: typeof alert.workshop === 'string' ? alert.workshop : uid.split('_')[0],
        name: typeof alert.name === 'string' ? alert.name : null,
        reasons,
        streak: Number.isInteger(alert.streak) && alert.streak >= 0 ? alert.streak : 0,
        trust: isFiniteNumber(alert.trust) ? alert.trust : null,
        raisedAt: isFiniteNumber(alert.raisedAt) ? alert.raisedAt : 0,
        updatedAt: isFiniteNumber(alert.updatedAt) ? alert.updatedAt : 0,
      };
    }
    return {
      streak: Number.isInteger(merged.streak) && merged.streak >= 0 ? merged.streak : 0,
      totalRaised: Number.isInteger(merged.totalRaised) && merged.totalRaised >= 0 ? merged.totalRaised : 0,
      alerts,
    };
  }

  let state = sanitize(persistEnabled ? readState(STORAGE_KEYS.qcAlert, defaults()) : defaults());

  function persist() {
    if (persistEnabled) {
      writeState(STORAGE_KEYS.qcAlert, {
        streak: state.streak,
        totalRaised: state.totalRaised,
        alerts: JSON.parse(JSON.stringify(state.alerts)),
      });
    }
  }

  function copyAlert(alert) {
    return { ...alert, reasons: [...alert.reasons] };
  }

  function createAlert(uid, reason, context) {
    const info = describe(uid) || { uid, workshop: uid.split('_')[0], name: null };
    const stamp = now();
    return {
      uid,
      workshop: info.workshop === undefined ? uid.split('_')[0] : info.workshop,
      name: info.name === undefined ? null : info.name,
      reasons: [reason],
      streak: context.streak,
      trust: context.trust,
      raisedAt: stamp,
      updatedAt: stamp,
    };
  }

  function refresh(alert, context) {
    alert.streak = context.streak;
    if (context.trust !== null) {
      alert.trust = context.trust;
    }
    alert.updatedAt = now();
  }

  /**
   * Bật/tắt một lý do cho uid. Trả về mô tả thay đổi ({type, alert}) hoặc null nếu không đổi gì đáng kể.
   * Cảnh báo hết lý do sẽ bị gỡ (type = resolve).
   */
  function setReason(uid, reason, active, context) {
    const existing = state.alerts[uid];
    if (active) {
      if (!existing) {
        const created = createAlert(uid, reason, context);
        state.alerts[uid] = created;
        state.totalRaised += 1;
        return { type: 'raise', alert: copyAlert(created) };
      }
      if (!existing.reasons.includes(reason)) {
        existing.reasons.push(reason);
        refresh(existing, context);
        return { type: 'update', alert: copyAlert(existing) };
      }
      refresh(existing, context);
      return null;
    }
    if (!existing || !existing.reasons.includes(reason)) {
      return null;
    }
    existing.reasons = existing.reasons.filter((item) => item !== reason);
    if (existing.reasons.length === 0) {
      delete state.alerts[uid];
      return { type: 'resolve', alert: copyAlert(existing) };
    }
    refresh(existing, context);
    return { type: 'update', alert: copyAlert(existing) };
  }

  function flush(changes) {
    persist();
    for (const change of changes) {
      emitter.emit(change.type, change.alert);
    }
    return {
      raised: changes.filter((change) => change.type === 'raise').map((change) => change.alert),
      updated: changes.filter((change) => change.type === 'update').map((change) => change.alert),
      resolved: changes.filter((change) => change.type === 'resolve').map((change) => change.alert),
      active: getActiveAlerts(),
      streak: state.streak,
    };
  }

  /**
   * Ghi nhận một câu trả lời và đánh giá lại cảnh báo.
   * @param {{uid: string, correct: boolean, trust: number}} answer
   *   `trust` là độ tin cậy của NPC SAU khi đã áp dụng câu trả lời này.
   */
  function recordAnswer(answer) {
    if (!isPlainObject(answer)) {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer phải là object {uid, correct, trust}.');
    }
    const { uid, correct, trust } = answer;
    assertUid(uid);
    if (typeof correct !== 'boolean') {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer.correct phải là true hoặc false.');
    }
    if (!isFiniteNumber(trust)) {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer.trust phải là số hữu hạn.');
    }

    state.streak = correct ? 0 : state.streak + 1;
    const context = { streak: state.streak, trust };
    const wrongStreak = state.streak >= config.CONSECUTIVE_WRONG_THRESHOLD;
    const lowTrust = trust <= config.LOW_TRUST_THRESHOLD;
    const changes = [];
    const push = (change) => {
      if (change) {
        changes.push(change);
      }
    };

    if (correct) {
      // Chuỗi sai đã về 0: mọi cảnh báo mất lý do CONSECUTIVE_WRONG.
      for (const alertUid of Object.keys(state.alerts)) {
        push(setReason(alertUid, QC_REASONS.CONSECUTIVE_WRONG, false, { streak: 0, trust: null }));
      }
      // Cảnh báo của NPC vừa trả lời đúng chỉ giữ lại nếu trust vẫn còn thấp (không bật mới khi trả lời đúng).
      if (state.alerts[uid] && !lowTrust) {
        push(setReason(uid, QC_REASONS.LOW_TRUST, false, context));
      } else if (state.alerts[uid]) {
        refresh(state.alerts[uid], context);
      }
    } else {
      push(setReason(uid, QC_REASONS.CONSECUTIVE_WRONG, wrongStreak, context));
      push(setReason(uid, QC_REASONS.LOW_TRUST, lowTrust, context));
    }

    return flush(changes);
  }

  /**
   * Đồng bộ trust đổi ngoài luồng trả lời (ví dụ trust.setTrust do cốt truyện):
   * trust <= ngưỡng thì bật/giữ LOW_TRUST, ngược lại gỡ lý do này.
   */
  function syncTrust(uid, trust) {
    assertUid(uid);
    if (!isFiniteNumber(trust)) {
      throw createSystemError(SCOPE, 'INVALID_TRUST', 'trust phải là số hữu hạn.');
    }
    const context = { streak: state.streak, trust };
    const change = setReason(uid, QC_REASONS.LOW_TRUST, trust <= config.LOW_TRUST_THRESHOLD, context);
    return flush(change ? [change] : []);
  }

  /** Người chơi bỏ qua cảnh báo của uid. Trả về false nếu uid không có cảnh báo. */
  function dismiss(uid) {
    assertUid(uid);
    const existing = state.alerts[uid];
    if (!existing) {
      return false;
    }
    delete state.alerts[uid];
    persist();
    emitter.emit('dismiss', copyAlert(existing));
    return true;
  }

  function getActiveAlerts() {
    return Object.values(state.alerts)
      .map(copyAlert)
      .sort((a, b) => a.raisedAt - b.raisedAt);
  }

  function getAlert(uid) {
    assertUid(uid);
    return state.alerts[uid] ? copyAlert(state.alerts[uid]) : null;
  }

  function isActive(uid) {
    assertUid(uid);
    return Boolean(state.alerts[uid]);
  }

  function getState() {
    return {
      streak: state.streak,
      totalRaised: state.totalRaised,
      activeCount: Object.keys(state.alerts).length,
      alerts: getActiveAlerts(),
      consecutiveWrongThreshold: config.CONSECUTIVE_WRONG_THRESHOLD,
      lowTrustThreshold: config.LOW_TRUST_THRESHOLD,
    };
  }

  /** Xóa mọi cảnh báo và chuỗi sai (ví dụ khi bắt đầu ca mới). */
  function reset() {
    state = defaults();
    persist();
  }

  return {
    recordAnswer,
    syncTrust,
    dismiss,
    getActiveAlerts,
    getAlert,
    isActive,
    getState,
    reset,
    persist,
    on: emitter.on,
    off: emitter.off,
    destroy: () => emitter.clear(),
  };
}
