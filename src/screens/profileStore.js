/**
 * profileStore.js
 * Hồ sơ người chơi của lớp màn hình: cấp độ hiện tại (avatar / huy hiệu / tên), đã bắt đầu chưa, xưởng gần nhất.
 * Đổi cấp độ là tự do và có hiệu lực NGAY: mọi người đăng ký qua `subscribe` (header hồ sơ, màn chọn cấp độ...)
 * được gọi lại tức thì, không cần tải lại trang. Trạng thái lưu qua storageBridge của bộ systems.
 */

import { readState, writeState } from '../systems/index.js';
import { createSystemError, isPlainObject } from '../systems/util.js';

const SCOPE = 'profileStore';
const STORAGE_NAME = 'screensProfile';

/**
 * @param {object} options
 * @param {object[]} options.levels danh sách cấp độ đã resolve (có id, name, avatarSlot, badgeSlot...)
 * @param {string} options.defaultLevelId
 * @param {string[]} options.workshopIds
 * @param {boolean} [options.persist=true]
 */
export function createProfileStore({ levels, defaultLevelId, workshopIds = [], persist = true }) {
  if (!Array.isArray(levels) || levels.length === 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'levels phải là mảng không rỗng.');
  }
  const levelById = new Map(levels.map((level) => [level.id, level]));
  if (!levelById.has(defaultLevelId)) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', `defaultLevelId "${defaultLevelId}" không có trong levels.`);
  }
  const listeners = new Set();

  function defaults() {
    return { levelId: defaultLevelId, started: false, lastWorkshopId: null, visited: [] };
  }

  function sanitize(raw) {
    const merged = { ...defaults(), ...(isPlainObject(raw) ? raw : {}) };
    return {
      levelId: levelById.has(merged.levelId) ? merged.levelId : defaultLevelId,
      started: merged.started === true,
      lastWorkshopId: workshopIds.includes(merged.lastWorkshopId) ? merged.lastWorkshopId : null,
      visited: Array.isArray(merged.visited) ? merged.visited.filter((id) => workshopIds.includes(id)) : [],
    };
  }

  let state = sanitize(persist ? readState(STORAGE_NAME, defaults()) : defaults());

  function save() {
    if (persist) {
      writeState(STORAGE_NAME, { ...state, visited: [...state.visited] });
    }
  }

  function notify(change) {
    const view = getState();
    for (const listener of [...listeners]) {
      try {
        listener(view, change);
      } catch (error) {
        console.error(`[${SCOPE}] Lỗi trong trình theo dõi hồ sơ:`, error);
      }
    }
  }

  function getState() {
    return { ...state, visited: [...state.visited] };
  }

  function getLevel() {
    return levelById.get(state.levelId);
  }

  function getLevels() {
    return levels.map((level) => ({ ...level }));
  }

  /** Đổi cấp độ ngay lập tức. Trả về cấp độ mới. */
  function setLevel(levelId) {
    if (!levelById.has(levelId)) {
      throw createSystemError(SCOPE, 'UNKNOWN_LEVEL', `Không có cấp độ "${String(levelId)}".`);
    }
    if (state.levelId === levelId) {
      return getLevel();
    }
    const previous = state.levelId;
    state.levelId = levelId;
    save();
    notify({ type: 'level', previous, current: levelId });
    return getLevel();
  }

  /** Chuyển sang cấp độ kế tiếp/trước đó theo vòng (delta = +1 / -1). */
  function cycleLevel(delta = 1) {
    const index = levels.findIndex((level) => level.id === state.levelId);
    const next = (index + delta + levels.length * 4) % levels.length;
    return setLevel(levels[next].id);
  }

  function markStarted() {
    if (state.started) {
      return;
    }
    state.started = true;
    save();
    notify({ type: 'started' });
  }

  function visitWorkshop(workshopId) {
    if (!workshopIds.includes(workshopId)) {
      throw createSystemError(SCOPE, 'UNKNOWN_WORKSHOP', `Không có xưởng "${String(workshopId)}".`);
    }
    state.lastWorkshopId = workshopId;
    if (!state.visited.includes(workshopId)) {
      state.visited.push(workshopId);
    }
    save();
    notify({ type: 'workshop', workshopId });
  }

  /** Đăng ký nhận thông báo mọi thay đổi. Trả về hàm hủy đăng ký. */
  function subscribe(listener) {
    if (typeof listener !== 'function') {
      throw createSystemError(SCOPE, 'INVALID_LISTENER', 'listener phải là hàm.');
    }
    listeners.add(listener);
    return () => listeners.delete(listener);
  }

  function reset() {
    state = defaults();
    save();
    notify({ type: 'reset' });
  }

  return {
    getState,
    getLevel,
    getLevels,
    setLevel,
    cycleLevel,
    markStarted,
    visitWorkshop,
    subscribe,
    reset,
    destroy: () => listeners.clear(),
  };
}
