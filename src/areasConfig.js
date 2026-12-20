/**
 * areasConfig.js
 * Cấu hình hai khu ngoài 5 xưởng: Vườn Rau (luống A–D) và Căng Tin (bàn 1–3).
 * Mọi con số / tên nằm ở đây và có thể ghi đè bằng `createScreens({ config: { AREAS, AREA_RULES } })`.
 *
 * LUẬT MẶC ĐỊNH (tự chọn, chỉnh được):
 *  - Vườn Rau: gieo một mục từ vựng vào luống; mỗi lần "tưới" = một câu mù nghĩa về chính mục đó; trả lời đúng
 *    thì cây lớn thêm một bậc, đủ WATERINGS_TO_RIPE lần đúng thì chín; thu hoạch sẽ khắc phục mục sai tương ứng
 *    trong nhật ký lỗi. Cây không bao giờ chết (sai thì chỉ không lớn thêm, các phạt trust/combo do systems xử lý).
 *  - Căng Tin: mỗi bàn có một NPC ngồi. "Trò chuyện" mở hội thoại với NPC đó; "Phục vụ" là SERVE_ROUNDS câu mù nghĩa
 *    (từ vựng của xưởng NPC đó); "Đổi chỗ" mời NPC khác vào bàn.
 */

import { createSystemError } from '../../systems/util.js';

/** Hai điểm trên bản đồ tổng thể dẫn vào hai khu (vị trí là phần trăm 0..100). */
export const AREA_NODES = Object.freeze([
  Object.freeze({ id: 'garden', screen: 'garden', name: 'Vườn Rau', description: 'Gieo từ vựng, tưới bằng mù nghĩa, thu hoạch để khắc phục mục sai.', map: Object.freeze({ x: 10, y: 52 }) }),
  Object.freeze({ id: 'canteen', screen: 'canteen', name: 'Căng Tin', description: 'Ngồi cùng đồng nghiệp: trò chuyện hoặc phục vụ bằng mù nghĩa.', map: Object.freeze({ x: 90, y: 52 }) }),
]);

export const GARDEN_CONFIG = Object.freeze({
  BEDS: Object.freeze(['A', 'B', 'C', 'D']),
  /** Số lần tưới đúng để cây chín. */
  WATERINGS_TO_RIPE: 3,
  /** Số hạt giống hiện trong bảng chọn. */
  SEED_CHOICES: 6,
  /** Tối đa bao nhiêu hạt ưu tiên lấy từ mục sai chưa khắc phục. */
  MISTAKE_SEEDS: 3,
  /** uid NPC chịu ảnh hưởng trust khi tưới; null = NPC đầu tiên của xưởng chứa mục đó. */
  NPC_UID: null,
  /** Nhấn E lần thứ hai trong khoảng này (ms) mới nhổ bỏ cây. */
  UPROOT_CONFIRM_MS: 2500,
  STAGES: Object.freeze([
    Object.freeze({ id: 'empty', label: 'Luống trống', glyph: '＋' }),
    Object.freeze({ id: 'seed', label: 'Hạt giống', glyph: '🌰' }),
    Object.freeze({ id: 'sprout', label: 'Mầm', glyph: '🌱' }),
    Object.freeze({ id: 'leafy', label: 'Lá xanh', glyph: '🥬' }),
    Object.freeze({ id: 'ripe', label: 'Chín', glyph: '🥕' }),
  ]),
});

export const CANTEEN_CONFIG = Object.freeze({
  TABLES: Object.freeze(['1', '2', '3']),
  /** Số câu mù nghĩa mỗi lần phục vụ. */
  SERVE_ROUNDS: 3,
  SERVE_MODE: 'review',
  /** Xếp sẵn NPC vào bàn, ví dụ { '1': 'ep_thai' }; bàn không khai báo thì tự xếp luân phiên theo xưởng. */
  SEAT_UIDS: Object.freeze({}),
});

function uniqueIds(list, label) {
  if (!Array.isArray(list) || list.length === 0) {
    throw createSystemError('areasConfig', 'INVALID_CONFIG', `${label} phải là mảng không rỗng.`);
  }
  const seen = new Set();
  for (const id of list) {
    if (typeof id !== 'string' || !/^[A-Za-z0-9]+$/.test(id)) {
      throw createSystemError('areasConfig', 'INVALID_CONFIG', `${label} chứa id không hợp lệ: "${String(id)}".`);
    }
    if (seen.has(id)) {
      throw createSystemError('areasConfig', 'INVALID_CONFIG', `${label} có id bị trùng: "${id}".`);
    }
    seen.add(id);
  }
}

/** Trộn cấu hình khu vực với phần ghi đè và kiểm tra hợp lệ. Trả về { GARDEN, CANTEEN }. */
export function resolveAreasConfig(overrides = {}) {
  const source = overrides && typeof overrides === 'object' ? overrides : {};
  const garden = { ...GARDEN_CONFIG, ...(source.GARDEN || {}) };
  const canteen = { ...CANTEEN_CONFIG, ...(source.CANTEEN || {}) };
  uniqueIds(garden.BEDS, 'GARDEN.BEDS');
  uniqueIds(canteen.TABLES, 'CANTEEN.TABLES');
  for (const key of ['WATERINGS_TO_RIPE', 'SEED_CHOICES', 'MISTAKE_SEEDS']) {
    if (!Number.isInteger(garden[key]) || garden[key] < 1) {
      throw createSystemError('areasConfig', 'INVALID_CONFIG', `GARDEN.${key} phải là số nguyên >= 1.`);
    }
  }
  if (!Array.isArray(garden.STAGES) || garden.STAGES.length !== 5) {
    throw createSystemError('areasConfig', 'INVALID_CONFIG', 'GARDEN.STAGES phải có đúng 5 bậc (trống, hạt, mầm, lá, chín).');
  }
  if (!Number.isInteger(canteen.SERVE_ROUNDS) || canteen.SERVE_ROUNDS < 1) {
    throw createSystemError('areasConfig', 'INVALID_CONFIG', 'CANTEEN.SERVE_ROUNDS phải là số nguyên >= 1.');
  }
  if (!['check', 'review'].includes(canteen.SERVE_MODE)) {
    throw createSystemError('areasConfig', 'INVALID_CONFIG', 'CANTEEN.SERVE_MODE phải là "check" hoặc "review".');
  }
  return { GARDEN: garden, CANTEEN: canteen };
}
