/**
 * gardenStore.js
 * Tiến độ khu Vườn Rau (luống A–D), lưu qua storageBridge của bộ systems (khóa "areaGarden").
 * Một luống chứa tối đa một hạt giống = một mục từ vựng {itemId, workshopId, term}. Mỗi lần tưới đúng
 * (câu mù nghĩa trả lời đúng) cây lớn thêm; đủ WATERINGS_TO_RIPE lần đúng thì chín và thu hoạch được.
 *
 * Sự kiện: change (mọi thay đổi), plant, water, harvest, clear.
 */

import { readState, writeState } from '../../systems/index.js';
import { clamp, createEmitter, createSystemError, isPlainObject } from '../../systems/util.js';

const SCOPE = 'gardenStore';
const STORAGE_NAME = 'areaGarden';

export const GARDEN_EVENTS = Object.freeze(['change', 'plant', 'water', 'harvest', 'clear']);

/**
 * @param {object} options
 * @param {object} options.config cấu hình GARDEN đã resolve (BEDS, WATERINGS_TO_RIPE...)
 * @param {boolean} [options.persist=true]
 * @param {() => number} [options.now]
 */
export function createGardenStore({ config, persist = true, now = Date.now }) {
  const beds = [...config.BEDS];
  const needed = config.WATERINGS_TO_RIPE;
  const emitter = createEmitter(GARDEN_EVENTS, SCOPE);

  function stageFor(waterings) {
    return clamp(1 + Math.floor((waterings * 3) / needed), 1, 4);
  }

  function nonNegativeInt(value) {
    return Number.isInteger(value) && value >= 0 ? value : 0;
  }

  function defaults() {
    const empty = {};
    for (const id of beds) {
      empty[id] = null;
    }
    return { beds: empty, totalPlanted: 0, totalHarvested: 0, totalWilts: 0 };
  }

  function sanitizeBed(raw) {
    if (
      !isPlainObject(raw) ||
      typeof raw.itemId !== 'string' ||
      raw.itemId === '' ||
      typeof raw.workshopId !== 'string' ||
      raw.workshopId === ''
    ) {
      return null;
    }
    const waterings = clamp(nonNegativeInt(raw.waterings), 0, needed);
    return {
      itemId: raw.itemId,
      workshopId: raw.workshopId,
      term: typeof raw.term === 'string' ? raw.term : raw.itemId,
      waterings,
      wilts: nonNegativeInt(raw.wilts),
      plantedAt: Number.isFinite(raw.plantedAt) ? raw.plantedAt : 0,
      lastWateredAt: Number.isFinite(raw.lastWateredAt) ? raw.lastWateredAt : null,
    };
  }

  function sanitize(raw) {
    const base = defaults();
    const stored = raw && isPlainObject(raw.beds) ? raw.beds : {};
    for (const id of beds) {
      base.beds[id] = sanitizeBed(stored[id]);
    }
    base.totalPlanted = nonNegativeInt(raw && raw.totalPlanted);
    base.totalHarvested = nonNegativeInt(raw && raw.totalHarvested);
    base.totalWilts = nonNegativeInt(raw && raw.totalWilts);
    return base;
  }

  let state = sanitize(persist ? readState(STORAGE_NAME, defaults()) : defaults());

  function save() {
    if (persist) {
      writeState(STORAGE_NAME, JSON.parse(JSON.stringify(state)));
    }
  }

  function assertBed(bedId) {
    if (!beds.includes(bedId)) {
      throw createSystemError(SCOPE, 'UNKNOWN_BED', `Không có luống "${String(bedId)}". Hợp lệ: ${beds.join(', ')}.`);
    }
    return bedId;
  }

  function viewOf(bedId) {
    const bed = state.beds[bedId];
    const stage = bed ? stageFor(bed.waterings) : 0;
    return {
      id: bedId,
      bed: bed ? { ...bed } : null,
      stage,
      ripe: stage === 4,
      progress: bed ? bed.waterings / needed : 0,
    };
  }

  function notify(type, payload) {
    save();
    emitter.emit(type, payload);
    emitter.emit('change', { type, ...payload });
  }

  function getBeds() {
    return beds.map(viewOf);
  }

  function getBed(bedId) {
    return viewOf(assertBed(bedId));
  }

  /** Gieo một hạt giống vào luống trống. */
  function plant(bedId, seed) {
    assertBed(bedId);
    if (state.beds[bedId]) {
      throw createSystemError(SCOPE, 'BED_OCCUPIED', `Luống ${bedId} đã có cây.`);
    }
    if (!isPlainObject(seed) || typeof seed.itemId !== 'string' || seed.itemId === '' || typeof seed.workshopId !== 'string' || seed.workshopId === '') {
      throw createSystemError(SCOPE, 'INVALID_SEED', 'seed cần có itemId và workshopId (chuỗi không rỗng).');
    }
    for (const other of beds) {
      if (state.beds[other] && state.beds[other].itemId === seed.itemId) {
        throw createSystemError(SCOPE, 'SEED_ALREADY_PLANTED', `Mục "${seed.itemId}" đang được trồng ở luống ${other}.`);
      }
    }
    state.beds[bedId] = sanitizeBed({
      itemId: seed.itemId,
      workshopId: seed.workshopId,
      term: typeof seed.term === 'string' ? seed.term : seed.itemId,
      waterings: 0,
      wilts: 0,
      plantedAt: now(),
    });
    state.totalPlanted += 1;
    const view = viewOf(bedId);
    notify('plant', { bedId, view });
    return view;
  }

  /** Ghi nhận kết quả một lần tưới. correct=false: cây không lớn thêm (đếm lần héo). */
  function water(bedId, correct) {
    assertBed(bedId);
    if (typeof correct !== 'boolean') {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'correct phải là true hoặc false.');
    }
    const bed = state.beds[bedId];
    if (!bed) {
      throw createSystemError(SCOPE, 'BED_EMPTY', `Luống ${bedId} đang trống.`);
    }
    const before = viewOf(bedId);
    if (before.ripe) {
      throw createSystemError(SCOPE, 'BED_RIPE', `Cây ở luống ${bedId} đã chín, hãy thu hoạch.`);
    }
    if (correct) {
      bed.waterings += 1;
    } else {
      bed.wilts += 1;
      state.totalWilts += 1;
    }
    bed.lastWateredAt = now();
    const after = viewOf(bedId);
    const result = {
      bedId,
      correct,
      previousStage: before.stage,
      stage: after.stage,
      grew: after.stage > before.stage,
      ripe: after.ripe,
      waterings: bed.waterings,
      wilts: bed.wilts,
      view: after,
    };
    notify('water', result);
    return result;
  }

  /** Thu hoạch cây chín: luống trở lại trống. Trả về mục đã trồng. */
  function harvest(bedId) {
    assertBed(bedId);
    const view = viewOf(bedId);
    if (!view.bed) {
      throw createSystemError(SCOPE, 'BED_EMPTY', `Luống ${bedId} đang trống.`);
    }
    if (!view.ripe) {
      throw createSystemError(SCOPE, 'NOT_RIPE', `Cây ở luống ${bedId} chưa chín.`);
    }
    const { itemId, workshopId, term } = view.bed;
    state.beds[bedId] = null;
    state.totalHarvested += 1;
    const result = { bedId, itemId, workshopId, term, totalHarvested: state.totalHarvested };
    notify('harvest', result);
    return result;
  }

  /** Nhổ bỏ cây (kể cả chưa chín). Trả về mục đã nhổ hoặc null nếu luống trống. */
  function clear(bedId) {
    assertBed(bedId);
    const bed = state.beds[bedId];
    if (!bed) {
      return null;
    }
    state.beds[bedId] = null;
    const result = { bedId, itemId: bed.itemId, workshopId: bed.workshopId, term: bed.term };
    notify('clear', result);
    return result;
  }

  function getStats() {
    const views = getBeds();
    return {
      beds: beds.length,
      planted: views.filter((view) => view.bed).length,
      ripe: views.filter((view) => view.ripe).length,
      totalPlanted: state.totalPlanted,
      totalHarvested: state.totalHarvested,
      totalWilts: state.totalWilts,
    };
  }

  function reset() {
    state = defaults();
    notify('clear', { bedId: null, itemId: null, workshopId: null, term: null });
  }

  return {
    getBeds,
    getBed,
    plant,
    water,
    harvest,
    clear,
    getStats,
    reset,
    persist: save,
    on: emitter.on,
    off: emitter.off,
    destroy: () => emitter.clear(),
  };
}
