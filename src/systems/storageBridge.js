/**
 * storageBridge.js
 * Cầu nối lưu trữ duy nhất cho bộ systems.
 *
 * Thứ tự ưu tiên khi ghi: module storage.js của game (nếu được gắn bằng `useStorageModule`)
 * -> localStorage -> bộ nhớ tạm (khi trình duyệt chặn localStorage, ví dụ chế độ riêng tư).
 * Khi đọc, mọi nguồn đều được đối chiếu và lấy bản mới nhất theo `savedAt`.
 *
 * An toàn dữ liệu:
 *  - JSON lỗi / sai cấu trúc / sai phiên bản: bản hỏng được chép sang `<key>:corrupt` (nếu ghi được),
 *    bị xóa khỏi nguồn đó và hệ thống dùng lại giá trị mặc định (hoặc bản hợp lệ ở nguồn khác).
 *  - Thiếu key: trả về giá trị mặc định.
 *  - storage.js ném lỗi, trả về Promise (bất đồng bộ) hoặc ghi xong đọc lại không khớp: bỏ qua module
 *    cho lần đó và dùng localStorage; sau 3 lần liên tiếp hỏng thì tắt hẳn module.
 *
 * Gắn storage.js của game (một dòng ở nơi khởi động game):
 *   import * as storage from './storage.js';
 *   useStorageModule(storage);
 * Module cần có một hàm đọc (getItem/get/load/read/getJSON/loadJSON) và một hàm ghi
 * (setItem/set/save/write/setJSON/saveJSON); hàm xóa (removeItem/remove/delete/del) là tùy chọn.
 * Bridge luôn ghi giá trị dạng chuỗi JSON và chấp nhận đọc về cả chuỗi lẫn object.
 */

import { STORAGE_NAMESPACE, STORAGE_VERSION } from './constants.js';
import { createSystemError, deepClone, isPlainObject } from './util.js';

const SCOPE = 'storageBridge';
const READ_NAMES = ['getItem', 'get', 'load', 'read', 'getJSON', 'loadJSON'];
const WRITE_NAMES = ['setItem', 'set', 'save', 'write', 'setJSON', 'saveJSON'];
const REMOVE_NAMES = ['removeItem', 'remove', 'delete', 'del'];
const MAX_EXTERNAL_FAILURES = 3;
const MAX_CORRUPT_BACKUP_CHARS = 100000;

let externalModule = null;
let externalDisabled = false;
let externalFailures = 0;
let localHandle = null;
let localChecked = false;
let lastStamp = 0;
let lastWriteTargets = [];
const memoryStore = new Map();

function findMethod(holders, names) {
  for (const name of names) {
    for (const holder of holders) {
      if (holder && typeof holder[name] === 'function') {
        return { holder, name };
      }
    }
  }
  return null;
}

function isThenable(value) {
  return value !== null && value !== undefined && typeof value.then === 'function';
}

function disableExternal(reason) {
  externalDisabled = true;
  console.warn(`[${SCOPE}] Tắt module storage.js, chuyển sang localStorage: ${reason}`);
}

/**
 * Gắn module storage.js của game. Trả về true nếu tìm thấy cặp hàm đọc/ghi phù hợp.
 * Truyền null/undefined để gỡ module.
 */
export function useStorageModule(storageModule) {
  externalFailures = 0;
  externalDisabled = false;
  if (storageModule === null || storageModule === undefined) {
    externalModule = null;
    return false;
  }
  if (typeof storageModule !== 'object' && typeof storageModule !== 'function') {
    throw createSystemError(SCOPE, 'INVALID_STORAGE_MODULE', 'Module lưu trữ phải là object hoặc hàm export.');
  }
  const holders = [storageModule];
  if (
    storageModule.default &&
    (typeof storageModule.default === 'object' || typeof storageModule.default === 'function')
  ) {
    holders.push(storageModule.default);
  }
  const read = findMethod(holders, READ_NAMES);
  const write = findMethod(holders, WRITE_NAMES);
  if (!read || !write) {
    externalModule = null;
    console.warn(
      `[${SCOPE}] storage.js không có cặp hàm đọc/ghi quen thuộc (${READ_NAMES.join('/')} và ${WRITE_NAMES.join('/')}); dùng localStorage trực tiếp.`,
    );
    return false;
  }
  externalModule = { read, write, remove: findMethod(holders, REMOVE_NAMES) };
  return true;
}

/** Đưa bridge về trạng thái ban đầu (gỡ module, xóa bộ nhớ tạm). Chủ yếu dùng cho kiểm thử. */
export function resetStorageBackend() {
  externalModule = null;
  externalDisabled = false;
  externalFailures = 0;
  localHandle = null;
  localChecked = false;
  lastStamp = 0;
  lastWriteTargets = [];
  memoryStore.clear();
}

export function getBackendInfo() {
  return {
    externalAttached: externalModule !== null,
    externalDisabled,
    localStorageAvailable: getLocal() !== null,
    memoryKeys: [...memoryStore.keys()],
    lastWriteTargets: [...lastWriteTargets],
  };
}

function getLocal() {
  if (localChecked) {
    return localHandle;
  }
  localChecked = true;
  try {
    const handle = globalThis.localStorage;
    if (handle) {
      const probeKey = `${STORAGE_NAMESPACE}:__probe__`;
      handle.setItem(probeKey, '1');
      handle.removeItem(probeKey);
      localHandle = handle;
    }
  } catch (error) {
    localHandle = null;
  }
  return localHandle;
}

function buildKey(name) {
  if (typeof name !== 'string' || name.trim() === '') {
    throw createSystemError(SCOPE, 'INVALID_NAME', 'Tên trạng thái phải là chuỗi không rỗng.');
  }
  return `${STORAGE_NAMESPACE}:${name}`;
}

function nextStamp() {
  lastStamp = Math.max(Date.now(), lastStamp + 1);
  return lastStamp;
}

/* ------------------------------------------------------------------ */
/* Đọc / ghi từng nguồn                                                */
/* ------------------------------------------------------------------ */

function callExternal(method, args) {
  const result = method.holder[method.name](...args);
  if (isThenable(result)) {
    if (typeof result.catch === 'function') {
      result.catch(() => {});
    }
    throw new Error('storage.js trả về Promise (bất đồng bộ), bridge chỉ hỗ trợ đồng bộ.');
  }
  return result;
}

function readExternal(key) {
  if (!externalModule || externalDisabled) {
    return undefined;
  }
  try {
    return callExternal(externalModule.read, [key]);
  } catch (error) {
    registerExternalFailure(error.message);
    return undefined;
  }
}

function registerExternalFailure(reason) {
  externalFailures += 1;
  if (externalFailures >= MAX_EXTERNAL_FAILURES) {
    disableExternal(reason);
  }
}

function writeExternal(key, text, stamp) {
  if (!externalModule || externalDisabled) {
    return false;
  }
  try {
    callExternal(externalModule.write, [key, text]);
    const echoed = callExternal(externalModule.read, [key]);
    const parsed = parseEnvelope(echoed);
    if (parsed.status === 'ok' && parsed.envelope.savedAt === stamp) {
      externalFailures = 0;
      return true;
    }
    registerExternalFailure('ghi xong đọc lại không khớp');
    return false;
  } catch (error) {
    registerExternalFailure(error.message);
    return false;
  }
}

function removeExternal(key) {
  if (!externalModule || externalDisabled || !externalModule.remove) {
    return;
  }
  try {
    callExternal(externalModule.remove, [key]);
  } catch (error) {
    registerExternalFailure(error.message);
  }
}

function readLocal(key) {
  const handle = getLocal();
  if (!handle) {
    return undefined;
  }
  try {
    return handle.getItem(key);
  } catch (error) {
    return undefined;
  }
}

function writeLocal(key, text) {
  const handle = getLocal();
  if (!handle) {
    return false;
  }
  try {
    handle.setItem(key, text);
    return true;
  } catch (error) {
    return false;
  }
}

function removeLocal(key) {
  const handle = getLocal();
  if (!handle) {
    return;
  }
  try {
    handle.removeItem(key);
  } catch (error) {
    /* bỏ qua: không xóa được thì lần đọc sau sẽ tự đối chiếu savedAt */
  }
}

/* ------------------------------------------------------------------ */
/* Phân tích bao (envelope)                                            */
/* ------------------------------------------------------------------ */

function parseEnvelope(raw) {
  if (raw === null || raw === undefined) {
    return { status: 'missing' };
  }
  let value = raw;
  if (typeof value === 'string') {
    if (value.trim() === '') {
      return { status: 'missing' };
    }
    try {
      value = JSON.parse(value);
    } catch (error) {
      return { status: 'corrupt', raw };
    }
  }
  if (typeof value === 'string') {
    // module storage.js có thể đã mã hóa JSON thêm một lớp
    try {
      value = JSON.parse(value);
    } catch (error) {
      return { status: 'corrupt', raw };
    }
  }
  if (
    !isPlainObject(value) ||
    !('data' in value) ||
    typeof value.savedAt !== 'number' ||
    value.v !== STORAGE_VERSION
  ) {
    return { status: 'corrupt', raw };
  }
  return { status: 'ok', envelope: value };
}

function quarantine(source, key, raw) {
  const handle = getLocal();
  if (handle) {
    try {
      const text = typeof raw === 'string' ? raw : JSON.stringify(raw);
      handle.setItem(`${key}:corrupt`, String(text).slice(0, MAX_CORRUPT_BACKUP_CHARS));
    } catch (error) {
      /* không sao lưu được thì thôi, vẫn dọn bản hỏng */
    }
  }
  if (source === 'module') {
    removeExternal(key);
  } else if (source === 'localStorage') {
    removeLocal(key);
  } else {
    memoryStore.delete(key);
  }
  console.warn(`[${SCOPE}] Dữ liệu "${key}" ở nguồn ${source} bị hỏng; đã cách ly và bỏ qua.`);
}

function safeValidate(validate, data) {
  try {
    return validate(data) !== false;
  } catch (error) {
    return false;
  }
}

/* ------------------------------------------------------------------ */
/* API công khai                                                       */
/* ------------------------------------------------------------------ */

/**
 * Đọc trạng thái `name`. Luôn trả về bản sao mới.
 * @param {string} name tên trạng thái (xem STORAGE_KEYS)
 * @param {object} defaults giá trị mặc định khi thiếu/hỏng; với object, các trường mới trong defaults được bổ sung vào dữ liệu cũ
 * @param {(data:any)=>boolean} [validate] trả false nếu dữ liệu sai cấu trúc
 */
export function readState(name, defaults, validate = null) {
  const key = buildKey(name);
  const sources = [
    ['module', () => readExternal(key)],
    ['localStorage', () => readLocal(key)],
    ['memory', () => memoryStore.get(key)],
  ];
  const candidates = [];
  for (const [source, reader] of sources) {
    let raw;
    try {
      raw = reader();
    } catch (error) {
      continue;
    }
    const parsed = parseEnvelope(raw);
    if (parsed.status === 'corrupt') {
      quarantine(source, key, parsed.raw);
      continue;
    }
    if (parsed.status !== 'ok') {
      continue;
    }
    if (typeof validate === 'function' && !safeValidate(validate, parsed.envelope.data)) {
      quarantine(source, key, JSON.stringify(parsed.envelope));
      continue;
    }
    candidates.push({ source, envelope: parsed.envelope });
  }
  if (candidates.length === 0) {
    return deepClone(defaults);
  }
  candidates.sort((a, b) => b.envelope.savedAt - a.envelope.savedAt);
  const data = candidates[0].envelope.data;
  if (isPlainObject(defaults) && isPlainObject(data)) {
    return { ...deepClone(defaults), ...deepClone(data) };
  }
  return deepClone(data);
}

/**
 * Ghi trạng thái `name`. Trả về true nếu ghi được vào ít nhất một nơi bền vững
 * (storage.js hoặc localStorage); false nếu chỉ giữ được trong bộ nhớ tạm của phiên.
 */
export function writeState(name, value) {
  const key = buildKey(name);
  const stamp = nextStamp();
  let text;
  try {
    text = JSON.stringify({ v: STORAGE_VERSION, savedAt: stamp, data: value });
  } catch (error) {
    throw createSystemError(SCOPE, 'NOT_SERIALIZABLE', `Trạng thái "${name}" không thể chuyển thành JSON: ${error.message}`);
  }
  const targets = [];
  if (writeExternal(key, text, stamp)) {
    targets.push('module');
  }
  if (writeLocal(key, text)) {
    targets.push('localStorage');
  }
  memoryStore.set(key, text);
  lastWriteTargets = targets.length > 0 ? targets : ['memory'];
  return targets.length > 0;
}

/** Xóa trạng thái `name` ở mọi nguồn (kể cả bản sao lưu dữ liệu hỏng). */
export function removeState(name) {
  const key = buildKey(name);
  removeExternal(key);
  removeLocal(key);
  removeLocal(`${key}:corrupt`);
  memoryStore.delete(key);
}
