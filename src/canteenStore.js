/**
 * canteenStore.js
 * Tiến độ khu Căng Tin (bàn 1–3), lưu qua storageBridge của bộ systems (khóa "areaCanteen"):
 * NPC đang ngồi ở từng bàn và thống kê mỗi bàn (số lần trò chuyện, số câu phục vụ đúng/sai).
 * Chỉ lưu uid của NPC; tên, ảnh và trust luôn đọc từ src/data/npcs.js và bộ systems.
 *
 * Sự kiện: change (mọi thay đổi), seat, dialogue, serve.
 */

import { readState, writeState } from '../../systems/index.js';
import { createEmitter, createSystemError, isPlainObject } from '../../systems/util.js';

const SCOPE = 'canteenStore';
const STORAGE_NAME = 'areaCanteen';

export const CANTEEN_EVENTS = Object.freeze(['change', 'seat', 'dialogue', 'serve']);

/**
 * @param {object} options
 * @param {object} options.config cấu hình CANTEEN đã resolve (TABLES, SEAT_UIDS...)
 * @param {boolean} [options.persist=true]
 * @param {() => number} [options.now]
 */
export function createCanteenStore({ config, persist = true, now = Date.now }) {
  const tables = [...config.TABLES];
  const emitter = createEmitter(CANTEEN_EVENTS, SCOPE);

  function nonNegativeInt(value) {
    return Number.isInteger(value) && value >= 0 ? value : 0;
  }

  function emptyStats() {
    return { dialogues: 0, served: 0, correct: 0, wrong: 0, lastServedAt: null };
  }

  function defaults() {
    const seats = {};
    const stats = {};
    for (const id of tables) {
      seats[id] = null;
      stats[id] = emptyStats();
    }
    return { seats, stats };
  }

  function sanitize(raw) {
    const base = defaults();
    const seats = raw && isPlainObject(raw.seats) ? raw.seats : {};
    const stats = raw && isPlainObject(raw.stats) ? raw.stats : {};
    for (const id of tables) {
      base.seats[id] = typeof seats[id] === 'string' && seats[id] !== '' ? seats[id] : null;
      const stored = isPlainObject(stats[id]) ? stats[id] : {};
      base.stats[id] = {
        dialogues: nonNegativeInt(stored.dialogues),
        served: nonNegativeInt(stored.served),
        correct: nonNegativeInt(stored.correct),
        wrong: nonNegativeInt(stored.wrong),
        lastServedAt: Number.isFinite(stored.lastServedAt) ? stored.lastServedAt : null,
      };
    }
    return base;
  }

  let state = sanitize(persist ? readState(STORAGE_NAME, defaults()) : defaults());

  function save() {
    if (persist) {
      writeState(STORAGE_NAME, JSON.parse(JSON.stringify(state)));
    }
  }

  function assertTable(tableId) {
    if (!tables.includes(tableId)) {
      throw createSystemError(SCOPE, 'UNKNOWN_TABLE', `Không có bàn "${String(tableId)}". Hợp lệ: ${tables.join(', ')}.`);
    }
    return tableId;
  }

  function notify(type, payload) {
    save();
    emitter.emit(type, payload);
    emitter.emit('change', { type, ...payload });
  }

  function getSeat(tableId) {
    return state.seats[assertTable(tableId)];
  }

  function getSeats() {
    return { ...state.seats };
  }

  function getStats(tableId) {
    return { ...state.stats[assertTable(tableId)] };
  }

  function getTotals() {
    const totals = { dialogues: 0, served: 0, correct: 0, wrong: 0 };
    for (const id of tables) {
      totals.dialogues += state.stats[id].dialogues;
      totals.served += state.stats[id].served;
      totals.correct += state.stats[id].correct;
      totals.wrong += state.stats[id].wrong;
    }
    return totals;
  }

  /**
   * Bảo đảm mỗi bàn có một NPC hợp lệ ngồi (không trùng bàn khác). Ưu tiên SEAT_UIDS trong cấu hình,
   * rồi NPC đang ngồi (nếu vẫn còn trong `candidates`), rồi NPC kế tiếp chưa ngồi. Trả về true nếu có bàn đổi.
   * @param {string[]} candidates danh sách uid được phép, theo thứ tự ưu tiên
   */
  function ensureSeats(candidates) {
    const allowed = new Set(candidates);
    const used = new Set();
    const next = { ...state.seats };
    const pending = [];
    for (const id of tables) {
      const preferred = config.SEAT_UIDS && config.SEAT_UIDS[id];
      let uid = null;
      if (typeof preferred === 'string' && allowed.has(preferred) && !used.has(preferred)) {
        uid = preferred;
      } else if (state.seats[id] && allowed.has(state.seats[id]) && !used.has(state.seats[id])) {
        uid = state.seats[id];
      }
      next[id] = uid;
      if (uid) {
        used.add(uid);
      } else {
        pending.push(id);
      }
    }
    for (const id of pending) {
      const pick = candidates.find((uid) => !used.has(uid));
      if (pick) {
        next[id] = pick;
        used.add(pick);
      }
    }
    const changed = tables.some((id) => next[id] !== state.seats[id]);
    if (changed) {
      state.seats = next;
      notify('seat', { tableId: null, uid: null });
    }
    return changed;
  }

  /** Mời NPC kế tiếp (step=1) hoặc trước đó (step=-1) vào bàn, bỏ qua NPC đang ngồi ở bàn khác. */
  function reseat(tableId, candidates, step = 1) {
    assertTable(tableId);
    const taken = new Set(tables.filter((id) => id !== tableId).map((id) => state.seats[id]).filter(Boolean));
    const options = candidates.filter((uid) => !taken.has(uid));
    if (options.length === 0) {
      return state.seats[tableId];
    }
    const index = options.indexOf(state.seats[tableId]);
    const target = index === -1 ? 0 : (index + step + options.length * 4) % options.length;
    const uid = options[target];
    if (uid !== state.seats[tableId]) {
      state.seats[tableId] = uid;
      notify('seat', { tableId, uid });
    }
    return uid;
  }

  function recordDialogue(tableId) {
    assertTable(tableId);
    state.stats[tableId].dialogues += 1;
    notify('dialogue', { tableId, uid: state.seats[tableId] });
  }

  /** Ghi nhận kết quả một câu phục vụ ở bàn `tableId`. */
  function recordServe(tableId, correct) {
    assertTable(tableId);
    if (typeof correct !== 'boolean') {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'correct phải là true hoặc false.');
    }
    const stats = state.stats[tableId];
    stats.served += 1;
    if (correct) {
      stats.correct += 1;
    } else {
      stats.wrong += 1;
    }
    stats.lastServedAt = now();
    notify('serve', { tableId, uid: state.seats[tableId], correct, stats: { ...stats } });
    return { ...stats };
  }

  function reset() {
    state = defaults();
    notify('seat', { tableId: null, uid: null });
  }

  return {
    tables: () => [...tables],
    getSeat,
    getSeats,
    getStats,
    getTotals,
    ensureSeats,
    reseat,
    recordDialogue,
    recordServe,
    reset,
    persist: save,
    on: emitter.on,
    off: emitter.off,
    destroy: () => emitter.clear(),
  };
}
