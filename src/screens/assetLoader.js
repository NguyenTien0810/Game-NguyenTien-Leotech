/**
 * assetLoader.js
 * Đọc manifest.json (khóa các slot asset, đường dẫn ./..., SHA-256), tải từng ảnh, kiểm tra SHA-256
 * rồi cấp URL dùng được cho màn hình. Slot thiếu / hỏng hash / lỗi tải sẽ không bao giờ làm game dừng:
 * `get(slot)` trả về trạng thái kèm nhãn ("MISSING ASSET"...) để giao diện vẽ khung thay thế.
 *
 * Định dạng manifest được chấp nhận (dò tự động, không sửa manifest):
 *   { "slots": { "logo": { "path": "./assets/logo.png", "sha256": "<hex>" }, ... } }
 *   { "assets": [ { "slot": "logo", "path": "./assets/logo.png", "sha256": "<hex>" }, ... ] }
 *   hoặc object phẳng { "logo": { ... } } / { "logo": "./assets/logo.png" } (khi đó không có hash để kiểm tra).
 *   Trường đường dẫn: path | src | file | url. Trường hash: sha256 | hash | integrity | checksum
 *   (hex 64 ký tự, "sha256:<hex>" hoặc "sha256-<base64>").
 */

import { createSystemError, isPlainObject } from '../systems/util.js';
import { ASSET_CONFIG } from './screensConfig.js';

const SCOPE = 'assetLoader';

export const MISSING_ASSET_LABEL = 'MISSING ASSET';

export const ASSET_STATUS = Object.freeze({
  OK: 'ok',
  UNVERIFIED: 'unverified',
  MISSING: 'missing',
  HASH_MISMATCH: 'hash-mismatch',
  ERROR: 'error',
});

const STATUS_LABELS = Object.freeze({
  [ASSET_STATUS.MISSING]: MISSING_ASSET_LABEL,
  [ASSET_STATUS.HASH_MISMATCH]: 'ASSET HASH MISMATCH',
  [ASSET_STATUS.ERROR]: 'ASSET ERROR',
});

const NON_SLOT_KEYS = new Set(['version', 'name', 'description', 'generatedAt', 'schema', 'algorithm', 'baseUrl']);
const MIME_BY_EXTENSION = Object.freeze({
  png: 'image/png',
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  webp: 'image/webp',
  gif: 'image/gif',
  svg: 'image/svg+xml',
  avif: 'image/avif',
});

/** Chuẩn hóa hash về hex chữ thường 64 ký tự; trả null nếu không nhận ra. */
export function normalizeHash(value) {
  if (typeof value !== 'string') {
    return null;
  }
  const text = value.trim();
  if (/^[0-9a-f]{64}$/i.test(text)) {
    return text.toLowerCase();
  }
  const prefixed = text.match(/^sha-?256[:-](.+)$/i);
  if (!prefixed) {
    return null;
  }
  const body = prefixed[1].trim();
  if (/^[0-9a-f]{64}$/i.test(body)) {
    return body.toLowerCase();
  }
  try {
    const binary = globalThis.atob(body.replace(/-/g, '+').replace(/_/g, '/'));
    if (binary.length !== 32) {
      return null;
    }
    let hex = '';
    for (let index = 0; index < binary.length; index += 1) {
      hex += binary.charCodeAt(index).toString(16).padStart(2, '0');
    }
    return hex;
  } catch (error) {
    return null;
  }
}

function firstValue(source, keys) {
  for (const key of keys) {
    if (source[key] !== undefined && source[key] !== null && String(source[key]).trim() !== '') {
      return source[key];
    }
  }
  return null;
}

/** Biến manifest JSON thành danh sách {slot, path, sha256}. Mục không có đường dẫn bị bỏ qua. */
export function parseManifest(json) {
  const entries = [];
  const pushEntry = (slot, raw) => {
    if (typeof slot !== 'string' || slot.trim() === '') {
      return;
    }
    const entry = typeof raw === 'string' ? { path: raw } : raw;
    if (!isPlainObject(entry)) {
      return;
    }
    const path = firstValue(entry, ['path', 'src', 'file', 'url']);
    if (path === null) {
      return;
    }
    entries.push({
      slot: slot.trim(),
      path: String(path),
      sha256: normalizeHash(firstValue(entry, ['sha256', 'hash', 'integrity', 'checksum'])),
    });
  };

  const source = isPlainObject(json) ? json.slots || json.assets || json.files || json : json;
  if (Array.isArray(source)) {
    for (const entry of source) {
      if (isPlainObject(entry)) {
        pushEntry(firstValue(entry, ['slot', 'id', 'name', 'key']), entry);
      }
    }
  } else if (isPlainObject(source)) {
    for (const [key, value] of Object.entries(source)) {
      if (NON_SLOT_KEYS.has(key)) {
        continue;
      }
      if (typeof value === 'string') {
        pushEntry(key, value);
      } else if (isPlainObject(value)) {
        pushEntry(firstValue(value, ['slot']) || key, value);
      }
    }
  }
  return entries;
}

async function sha256Hex(buffer) {
  const subtle = globalThis.crypto && globalThis.crypto.subtle;
  if (!subtle) {
    return null;
  }
  const digest = await subtle.digest('SHA-256', buffer);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, '0')).join('');
}

function guessMime(path, headerType) {
  if (headerType && headerType.startsWith('image/')) {
    return headerType;
  }
  const extension = String(path).split('?')[0].split('.').pop().toLowerCase();
  return MIME_BY_EXTENSION[extension] || 'application/octet-stream';
}

/**
 * @param {object} [options]
 * @param {string} [options.manifestUrl] mặc định ASSET_CONFIG.MANIFEST_URL
 * @param {string} [options.baseUrl] gốc để giải đường dẫn (mặc định document.baseURI)
 * @param {Function} [options.fetch] hàm fetch (mặc định globalThis.fetch)
 * @param {boolean} [options.verify] kiểm tra SHA-256 (mặc định ASSET_CONFIG.VERIFY_HASH)
 */
export function createAssetLoader(options = {}) {
  const manifestUrl = options.manifestUrl || ASSET_CONFIG.MANIFEST_URL;
  const verify = options.verify === undefined ? ASSET_CONFIG.VERIFY_HASH : options.verify === true;
  const results = new Map();
  const objectUrls = [];
  let manifestStatus = 'not-loaded';
  let loaded = false;

  function result(slot, status, extra = {}) {
    return Object.freeze({
      slot,
      status,
      url: extra.url || null,
      label: STATUS_LABELS[status] || null,
      reason: extra.reason || null,
    });
  }

  function fetchFn() {
    if (typeof options.fetch === 'function') {
      return options.fetch;
    }
    if (typeof globalThis.fetch === 'function') {
      return globalThis.fetch.bind(globalThis);
    }
    throw createSystemError(SCOPE, 'NO_FETCH', 'Môi trường không có fetch để tải manifest.json.');
  }

  function baseUrl() {
    return options.baseUrl || (globalThis.document && globalThis.document.baseURI) || import.meta.url;
  }

  async function loadEntry(entry, manifestAbsolute) {
    const { slot } = entry;
    try {
      const target = new URL(entry.path, manifestAbsolute).href;
      const response = await fetchFn()(target);
      if (!response.ok) {
        results.set(slot, result(slot, ASSET_STATUS.MISSING, { reason: `HTTP ${response.status} khi tải ${entry.path}` }));
        return;
      }
      const buffer = await response.arrayBuffer();
      let status = ASSET_STATUS.UNVERIFIED;
      if (verify && entry.sha256) {
        const actual = await sha256Hex(buffer);
        if (actual === null) {
          console.warn(`[${SCOPE}] Không có crypto.subtle (cần HTTPS/localhost): bỏ qua kiểm tra SHA-256 cho "${slot}".`);
        } else if (actual !== entry.sha256) {
          results.set(
            slot,
            result(slot, ASSET_STATUS.HASH_MISMATCH, { reason: `SHA-256 không khớp manifest cho ${entry.path}` }),
          );
          return;
        } else {
          status = ASSET_STATUS.OK;
        }
      } else if (verify && !entry.sha256) {
        console.warn(`[${SCOPE}] Slot "${slot}" không có SHA-256 trong manifest: dùng không kiểm tra.`);
      }
      const headerType = response.headers && typeof response.headers.get === 'function' ? response.headers.get('content-type') : null;
      const blob = new Blob([buffer], { type: guessMime(entry.path, headerType) });
      const url = URL.createObjectURL(blob);
      objectUrls.push(url);
      results.set(slot, result(slot, status, { url }));
    } catch (error) {
      results.set(slot, result(slot, ASSET_STATUS.ERROR, { reason: error.message }));
    }
  }

  /** Tải manifest và toàn bộ slot. Không bao giờ ném lỗi: manifest thiếu/hỏng thì mọi slot báo MISSING ASSET. */
  async function load() {
    results.clear();
    let entries = [];
    let manifestAbsolute;
    try {
      manifestAbsolute = new URL(manifestUrl, baseUrl()).href;
      const response = await fetchFn()(manifestAbsolute);
      if (!response.ok) {
        manifestStatus = 'missing';
        console.warn(`[${SCOPE}] Không tải được ${manifestUrl} (HTTP ${response.status}); mọi ảnh sẽ báo ${MISSING_ASSET_LABEL}.`);
      } else {
        entries = parseManifest(await response.json());
        manifestStatus = 'ok';
      }
    } catch (error) {
      manifestStatus = 'error';
      console.warn(`[${SCOPE}] Manifest lỗi: ${error.message}; mọi ảnh sẽ báo ${MISSING_ASSET_LABEL}.`);
    }
    await Promise.all(entries.map((entry) => loadEntry(entry, manifestAbsolute)));
    loaded = true;
    return report();
  }

  /** Kết quả cho một slot. Slot không có trong manifest -> MISSING ASSET. */
  function get(slot) {
    const found = results.get(slot);
    if (found) {
      return found;
    }
    return result(slot, ASSET_STATUS.MISSING, { reason: loaded ? 'Slot không có trong manifest.json' : 'Manifest chưa được tải' });
  }

  function listSlots() {
    return [...results.keys()];
  }

  function report() {
    const counts = { ok: 0, unverified: 0, missing: 0, 'hash-mismatch': 0, error: 0 };
    const problems = [];
    for (const entry of results.values()) {
      counts[entry.status] += 1;
      if (entry.status !== ASSET_STATUS.OK && entry.status !== ASSET_STATUS.UNVERIFIED) {
        problems.push({ slot: entry.slot, status: entry.status, reason: entry.reason });
      }
    }
    return {
      manifest: manifestStatus,
      total: results.size,
      ok: counts.ok,
      unverified: counts.unverified,
      missing: counts.missing,
      hashMismatch: counts['hash-mismatch'],
      error: counts.error,
      problems,
    };
  }

  function dispose() {
    for (const url of objectUrls.splice(0)) {
      URL.revokeObjectURL(url);
    }
    results.clear();
    loaded = false;
  }

  return { load, get, listSlots, report, dispose };
}
