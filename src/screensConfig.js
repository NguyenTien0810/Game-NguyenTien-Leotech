/**
 * screensConfig.js
 * Mọi hằng số của lớp màn hình nằm ở đây. Có thể ghi đè từng phần bằng
 * `createScreens({ config: { ... } })` (xem resolveScreensConfig) mà không cần sửa file này.
 *
 * LƯU Ý: tên slot asset, danh sách cấp độ và mô tả xưởng bên dưới là giá trị mặc định tự chọn.
 * Hãy đổi cho khớp manifest.json / thiết kế thật bằng `config.SLOT_NAMES`, `config.LEVELS`, `config.WORKSHOPS`.
 */

import { createSystemError } from '../systems/util.js';
import { AREA_NODES, resolveAreasConfig } from './areas/areasConfig.js';

export const SCREEN_TEXT = Object.freeze({
  title: 'Leotech',
  subtitle: 'Học từ vựng nhà máy cùng đồng nghiệp ở 5 xưởng',
  controlsHint: 'WASD / phím mũi tên để chọn · Enter xác nhận · Esc quay lại · T bắt đầu/tạm dừng ca',
});

/**
 * 5 xưởng. `id` chính là workshopId và là tiền tố uid của NPC (ví dụ ep_thai thuộc xưởng ep).
 * `map` là vị trí tương đối (0..100) của xưởng trên bản đồ tổng thể.
 */
export const WORKSHOPS = Object.freeze([
  Object.freeze({ id: 'ep', name: 'Ép Nhựa', description: 'Máy ép, khuôn và nhựa nguyên liệu.', map: Object.freeze({ x: 16, y: 30 }) }),
  Object.freeze({ id: 'son', name: 'Phun Sơn', description: 'Buồng sơn, súng phun và kiểm tra bề mặt.', map: Object.freeze({ x: 50, y: 16 }) }),
  Object.freeze({ id: 'in', name: 'In', description: 'In ấn, tem nhãn và đối chiếu mẫu.', map: Object.freeze({ x: 84, y: 30 }) }),
  Object.freeze({ id: 'lap', name: 'Lắp Ráp', description: 'Dây chuyền lắp ráp và kiểm tra chức năng.', map: Object.freeze({ x: 30, y: 74 }) }),
  Object.freeze({ id: 'goi', name: 'Đóng Gói', description: 'Đóng gói, dán nhãn và xuất hàng.', map: Object.freeze({ x: 70, y: 74 }) }),
]);

/**
 * Cấp độ (giá trị mặc định). Mỗi cấp có avatar, huy hiệu và tên riêng.
 * `avatarSlot` / `badgeSlot` bỏ trống thì suy ra từ SLOT_NAMES.levelAvatar / levelBadge.
 */
export const LEVELS = Object.freeze([
  Object.freeze({ id: 'intern', name: 'Thực tập sinh', title: 'Cấp 1', description: 'Làm quen với xưởng và từ vựng cơ bản.' }),
  Object.freeze({ id: 'operator', name: 'Công nhân', title: 'Cấp 2', description: 'Vận hành thành thạo, trao đổi với đồng nghiệp.' }),
  Object.freeze({ id: 'leader', name: 'Tổ trưởng', title: 'Cấp 3', description: 'Điều phối ca và xử lý sự cố nhỏ.' }),
  Object.freeze({ id: 'manager', name: 'Quản đốc', title: 'Cấp 4', description: 'Chịu trách nhiệm chất lượng toàn xưởng.' }),
]);

export const DEFAULT_LEVEL_ID = 'intern';

/** Tên slot trong manifest.json cho từng loại ảnh. Slot không có trong manifest sẽ hiện "MISSING ASSET". */
export const SLOT_NAMES = Object.freeze({
  logo: 'logo',
  mapBackground: 'map_bg',
  workshop: (workshopId) => `workshop_${workshopId}`,
  npc: (uid) => `npc_${uid}`,
  levelAvatar: (levelId) => `avatar_${levelId}`,
  levelBadge: (levelId) => `badge_${levelId}`,
  area: (areaId) => `area_${areaId}`,
});

export const ASSET_CONFIG = Object.freeze({
  /** Đường dẫn manifest, tính từ trang HTML đang chạy. */
  MANIFEST_URL: './manifest.json',
  /** true: kiểm tra SHA-256 của từng ảnh trước khi dùng. */
  VERIFY_HASH: true,
});

export const CHALLENGE_CONFIG = Object.freeze({
  /** Số câu mù nghĩa ở chế độ kiểm tra / ôn tập mở từ màn hình xưởng. */
  CHECK_ROUNDS: 5,
  REVIEW_ROUNDS: 5,
  /** Số câu mù nghĩa tự bật ở cuối một lượt hội thoại. */
  DIALOGUE_ROUNDS: 1,
  /** Điểm gốc cho mỗi câu đúng (nhân với hệ số combo). */
  BASE_POINTS: 10,
  /** Số mục vừa hỏi được tránh lặp lại trong cùng một phiên. */
  RECENT_EXCLUDE: 8,
});

export const INPUT_CONFIG = Object.freeze({
  /** Phím (theo KeyboardEvent.code) -> hành động. */
  KEY_MAP: Object.freeze({
    KeyW: 'up',
    ArrowUp: 'up',
    KeyS: 'down',
    ArrowDown: 'down',
    KeyA: 'left',
    ArrowLeft: 'left',
    KeyD: 'right',
    ArrowRight: 'right',
    Enter: 'confirm',
    NumpadEnter: 'confirm',
    Space: 'confirm',
    Escape: 'cancel',
    Backspace: 'cancel',
    KeyE: 'interact',
    KeyT: 'shift',
  }),
  /** Dự phòng theo KeyboardEvent.key (bàn phím không phải QWERTY). */
  KEY_FALLBACK: Object.freeze({
    w: 'up',
    s: 'down',
    a: 'left',
    d: 'right',
    e: 'interact',
    t: 'shift',
    ' ': 'confirm',
    Enter: 'confirm',
    Escape: 'cancel',
  }),
  DIRECTIONS: Object.freeze(['up', 'down', 'left', 'right']),
  /** Giữ nút cảm ứng hướng: lặp lại sau độ trễ này (ms) rồi theo chu kỳ kia. */
  REPEAT_DELAY_MS: 350,
  REPEAT_INTERVAL_MS: 120,
});

export const MAP_CONFIG = Object.freeze({
  /** Thứ tự nối các xưởng trên bản đồ (theo dây chuyền sản xuất). */
  ROUTE: Object.freeze(['ep', 'son', 'in', 'lap', 'goi']),
  /** Số cột khi chọn cấp độ. */
  LEVEL_COLUMNS: 2,
});

function ensureUnique(list, label) {
  const seen = new Set();
  for (const entry of list) {
    if (!entry || typeof entry.id !== 'string' || entry.id === '') {
      throw createSystemError('screensConfig', 'INVALID_CONFIG', `Mỗi mục trong ${label} cần có id là chuỗi không rỗng.`);
    }
    if (seen.has(entry.id)) {
      throw createSystemError('screensConfig', 'INVALID_CONFIG', `${label} có id bị trùng: "${entry.id}".`);
    }
    seen.add(entry.id);
  }
}

/**
 * Trộn cấu hình mặc định với phần ghi đè và kiểm tra hợp lệ.
 * @param {object} [overrides] có thể chứa: SCREEN_TEXT, WORKSHOPS, LEVELS, DEFAULT_LEVEL_ID, SLOT_NAMES,
 *   ASSET_CONFIG, CHALLENGE_CONFIG, INPUT_CONFIG, MAP_CONFIG (các object con được trộn nông).
 */
export function resolveScreensConfig(overrides = {}) {
  const source = overrides && typeof overrides === 'object' ? overrides : {};
  const slots = { ...SLOT_NAMES, ...(source.SLOT_NAMES || {}) };
  const workshops = (source.WORKSHOPS || WORKSHOPS).map((workshop) => ({ ...workshop }));
  const levelsRaw = source.LEVELS || LEVELS;
  ensureUnique(workshops, 'WORKSHOPS');
  ensureUnique(levelsRaw, 'LEVELS');
  if (workshops.length === 0) {
    throw createSystemError('screensConfig', 'INVALID_CONFIG', 'WORKSHOPS không được rỗng.');
  }
  if (levelsRaw.length === 0) {
    throw createSystemError('screensConfig', 'INVALID_CONFIG', 'LEVELS không được rỗng.');
  }
  for (const workshop of workshops) {
    if (!/^[a-z0-9]+$/.test(workshop.id)) {
      throw createSystemError(
        'screensConfig',
        'INVALID_CONFIG',
        `workshopId "${workshop.id}" chỉ được gồm chữ thường và số (dùng để ghép tên dialog_<workshopId>.js).`,
      );
    }
  }
  const levels = levelsRaw.map((level) => ({
    ...level,
    avatarSlot: level.avatarSlot || slots.levelAvatar(level.id),
    badgeSlot: level.badgeSlot || slots.levelBadge(level.id),
  }));
  const defaultLevelId = source.DEFAULT_LEVEL_ID || (levels.some((level) => level.id === DEFAULT_LEVEL_ID) ? DEFAULT_LEVEL_ID : levels[0].id);
  if (!levels.some((level) => level.id === defaultLevelId)) {
    throw createSystemError('screensConfig', 'INVALID_CONFIG', `DEFAULT_LEVEL_ID "${defaultLevelId}" không có trong LEVELS.`);
  }
  const areas = (source.AREAS || AREA_NODES).map((area) => ({ ...area }));
  ensureUnique(areas, 'AREAS');
  for (const area of areas) {
    if (workshops.some((workshop) => workshop.id === area.id)) {
      throw createSystemError('screensConfig', 'INVALID_CONFIG', `AREAS có id trùng với xưởng: "${area.id}".`);
    }
    if (typeof area.screen !== 'string' || area.screen === '' || !area.map || typeof area.map.x !== 'number' || typeof area.map.y !== 'number') {
      throw createSystemError('screensConfig', 'INVALID_CONFIG', `Khu "${area.id}" cần có screen (chuỗi) và map {x, y}.`);
    }
  }
  return {
    SCREEN_TEXT: { ...SCREEN_TEXT, ...(source.SCREEN_TEXT || {}) },
    AREAS: areas,
    AREA_RULES: resolveAreasConfig(source.AREA_RULES),
    WORKSHOPS: workshops,
    LEVELS: levels,
    DEFAULT_LEVEL_ID: defaultLevelId,
    SLOT_NAMES: slots,
    ASSET_CONFIG: { ...ASSET_CONFIG, ...(source.ASSET_CONFIG || {}) },
    CHALLENGE_CONFIG: { ...CHALLENGE_CONFIG, ...(source.CHALLENGE_CONFIG || {}) },
    INPUT_CONFIG: { ...INPUT_CONFIG, ...(source.INPUT_CONFIG || {}) },
    MAP_CONFIG: { ...MAP_CONFIG, ...(source.MAP_CONFIG || {}) },
  };
}
