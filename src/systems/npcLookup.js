/**
 * npcLookup.js
 * Tra cứu NPC CHỈ qua `uid`. File này chỉ ĐỌC src/data/npcs.js, không sửa gì trong src/data/.
 *
 * Vì không giả định tên export của npcs.js, module quét mọi export (mảng hoặc object)
 * và lập chỉ mục theo uid theo hai cách:
 *   - phần tử có thuộc tính `uid` (chuỗi), hoặc
 *   - object có khóa đúng dạng uid (<xưởng>_<tên_không_dấu>).
 * Nếu npcs.js có cấu trúc khác, gọi `setNpcSource(...)` một lần khi khởi động.
 */

import * as npcModule from '../data/npcs.js';
import { createSystemError, isPlainObject } from './util.js';

const SCOPE = 'npcLookup';

/** Định dạng uid: <xưởng>_<tên_không_dấu>, ví dụ ep_thai, lap_phuong_anh. */
export const UID_PATTERN = /^[a-z0-9]+(?:_[a-z0-9]+)+$/;

const NAME_KEYS = ['name', 'ten', 'displayName', 'fullName', 'label'];
const MAX_SCAN_DEPTH = 2;

let overrideSource = null;
let cachedIndex = null;

function collect(source, index, depth) {
  if (source === null || source === undefined || depth > MAX_SCAN_DEPTH) {
    return;
  }
  if (Array.isArray(source)) {
    for (const entry of source) {
      if (isPlainObject(entry) && typeof entry.uid === 'string') {
        index.set(entry.uid, entry);
      }
    }
    return;
  }
  if (typeof source !== 'object') {
    return;
  }
  for (const [key, value] of Object.entries(source)) {
    if (isPlainObject(value) && typeof value.uid === 'string') {
      index.set(value.uid, value);
    } else if (isPlainObject(value) && UID_PATTERN.test(key)) {
      index.set(key, value);
    } else if (depth < MAX_SCAN_DEPTH && (Array.isArray(value) || isPlainObject(value))) {
      collect(value, index, depth + 1);
    }
  }
}

function buildIndex() {
  const index = new Map();
  collect(overrideSource !== null ? overrideSource : npcModule, index, 0);
  return index;
}

export function getNpcIndex() {
  if (cachedIndex === null) {
    cachedIndex = buildIndex();
  }
  return cachedIndex;
}

/** Chỉ định nguồn NPC thủ công (mảng hoặc object) nếu quét tự động không khớp cấu trúc npcs.js. */
export function setNpcSource(source) {
  overrideSource = source === undefined ? null : source;
  cachedIndex = null;
}

export function resetNpcSource() {
  overrideSource = null;
  cachedIndex = null;
}

/** true nếu đọc được ít nhất một NPC từ npcs.js. */
export function hasNpcDirectory() {
  return getNpcIndex().size > 0;
}

export function listNpcUids() {
  return [...getNpcIndex().keys()];
}

export function isValidUidFormat(uid) {
  return typeof uid === 'string' && UID_PATTERN.test(uid);
}

/** uid hợp lệ về định dạng và (nếu đọc được danh bạ NPC) có tồn tại trong npcs.js. */
export function isKnownNpcUid(uid) {
  if (!isValidUidFormat(uid)) {
    return false;
  }
  const index = getNpcIndex();
  return index.size === 0 ? true : index.has(uid);
}

export function lookupNpc(uid) {
  return getNpcIndex().get(uid) || null;
}

/** Ném lỗi có mã nếu uid sai định dạng hoặc không có trong npcs.js. */
export function assertKnownNpcUid(uid, scope = SCOPE) {
  if (!isValidUidFormat(uid)) {
    throw createSystemError(
      scope,
      'INVALID_NPC_UID',
      `uid "${String(uid)}" không đúng dạng <xưởng>_<tên_không_dấu> (ví dụ ep_thai).`,
    );
  }
  if (!isKnownNpcUid(uid)) {
    throw createSystemError(scope, 'UNKNOWN_NPC_UID', `Không tìm thấy NPC có uid "${uid}" trong src/data/npcs.js.`);
  }
  return uid;
}

/** Thông tin gọn của NPC để gắn vào cảnh báo: uid, xưởng (đoạn đầu uid) và tên nếu có. */
export function describeNpc(uid) {
  const npc = lookupNpc(uid);
  let name = null;
  if (npc) {
    for (const key of NAME_KEYS) {
      if (typeof npc[key] === 'string' && npc[key].trim() !== '') {
        name = npc[key];
        break;
      }
    }
  }
  return {
    uid,
    workshop: typeof uid === 'string' ? uid.split('_')[0] : null,
    name,
  };
}
