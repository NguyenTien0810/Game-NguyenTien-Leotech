// src/core/assetLoader.js
// - Nạp manifest và kiểm tra cứng: đủ 21 slot ảnh gốc.
// - ẢNH GỐC chỉ đọc: kiểm tra SHA-256 trước khi hiển thị, không thể dùng làm sprite/ảnh bổ sung.
// - ẢNH BỔ SUNG (sprite NPC tách riêng, thẻ QC) chỉ được nạp từ assets/extra/.
// - Lazy-load theo xưởng: chỉ nạp xưởng đang vào, giữ tối đa N xưởng trong bộ nhớ.

export class OriginalTamperedError extends Error {
  constructor(id, expected, actual) {
    super(`Ảnh gốc "${id}" bị thay đổi (sha256 lệch). Dừng nạp để bảo vệ ảnh gốc.`);
    this.name = 'OriginalTamperedError';
    this.id = id; this.expected = expected; this.actual = actual;
  }
}

export class ForbiddenAssetError extends Error {
  constructor(path, why) {
    super(`Không được nạp "${path}": ${why}`);
    this.name = 'ForbiddenAssetError';
  }
}

// ---------- tiện ích ----------
const abs = (path) => new URL(path, document.baseURI).href;

function deepFreeze(o) {
  if (o && typeof o === 'object' && !Object.isFrozen(o)) {
    Object.freeze(o);
    Object.values(o).forEach(deepFreeze);
  }
  return o;
}

const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => vars[k]);

async function pool(tasks, limit, signal) {
  let i = 0;
  const worker = async () => {
    while (i < tasks.length) {
      if (signal?.aborted) throw new DOMException('Đã huỷ', 'AbortError');
      const task = tasks[i++];
      await task();
    }
  };
  await Promise.all(Array.from({ length: Math.min(limit, tasks.length) }, worker));
}

async function sha256Hex(buffer) {
  const digest = await crypto.subtle.digest('SHA-256', buffer);
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
const canHash = () => !!(globalThis.crypto && crypto.subtle);

async function decodeImage(src) {
  const img = new Image();
  img.decoding = 'async';
  img.src = src;
  await img.decode();
  return img;
}

// ---------- manifest ----------
let manifest = null;
const originalsById = new Map();
const workshopsById = new Map();

export const getManifest = () => manifest;

function validate(m) {
  const { originalCount, originalDir, extraDir } = m.lock;
  if (m.originals.length !== originalCount) {
    throw new Error(`Manifest phải có đúng ${originalCount} slot ảnh gốc (hiện có ${m.originals.length}).`);
  }
  const seen = new Set();
  for (const o of m.originals) {
    if (seen.has(o.id)) throw new Error(`Trùng id ảnh gốc: ${o.id}`);
    seen.add(o.id);
    if (o.file && !o.file.startsWith(originalDir)) {
      throw new Error(`Ảnh gốc "${o.id}" phải nằm trong ${originalDir}`);
    }
    if (o.status === 'locked' && !o.sha256) throw new Error(`Ảnh gốc "${o.id}" đã khóa nhưng thiếu sha256.`);
  }
  for (const id of m.core) if (!seen.has(id)) throw new Error(`core trỏ tới slot không tồn tại: ${id}`);
  if (extraDir === originalDir || extraDir.startsWith(originalDir) || originalDir.startsWith(extraDir)) {
    throw new Error('Thư mục ảnh bổ sung không được trùng/lồng với thư mục ảnh gốc.');
  }
  for (const w of m.workshops) {
    if (!seen.has(w.roster)) throw new Error(`Xưởng ${w.id}: roster "${w.roster}" không có trong ảnh gốc.`);
    const ids = new Set();
    for (const n of w.npcs) {
      if (ids.has(n.id)) throw new Error(`Xưởng ${w.id}: trùng NPC id "${n.id}"`);
      ids.add(n.id);
    }
  }
}

export async function loadManifest(url = 'assets/manifest.json') {
  if (manifest) return manifest;
  const res = await fetch(abs(url), { cache: 'no-cache' });
  if (!res.ok) throw new Error(`Không đọc được manifest (${res.status})`);
  const m = await res.json();
  validate(m);
  deepFreeze(m);
  m.originals.forEach((o) => originalsById.set(o.id, o));
  m.workshops.forEach((w) => workshopsById.set(w.id, w));
  manifest = m;
  return manifest;
}

// ---------- ẢNH GỐC (khóa cứng) ----------
const originalCache = new Map(); // id -> Promise<{img, url} | null>

export const listOriginals = () => manifest.originals;
export const isOriginalPath = (path) => abs(path).includes(`/${manifest.lock.originalDir}`);

export function getOriginalSlot(id) {
  const o = originalsById.get(id);
  if (!o) throw new Error(`Không có slot ảnh gốc "${id}"`);
  return o;
}

async function fetchOriginalBlob(slot) {
  const res = await fetch(abs(slot.file), { cache: 'force-cache' });
  if (!res.ok) return null; // chưa có file (slot đang pending)
  const buf = await res.arrayBuffer();
  if (slot.sha256) {
    if (canHash()) {
      const actual = await sha256Hex(buf);
      if (actual !== slot.sha256) throw new OriginalTamperedError(slot.id, slot.sha256, actual);
    } else {
      console.warn(`[assetLoader] Không có crypto.subtle (cần https/localhost) – bỏ qua kiểm sha256 cho "${slot.id}".`);
    }
  }
  return new Blob([buf], { type: res.headers.get('content-type') || 'image/png' });
}

/**
 * Nạp một ảnh gốc (đã kiểm sha256). Trả về { img, url } hoặc null nếu slot chưa có file.
 * Ném OriginalTamperedError nếu file bị đổi.
 */
export function loadOriginal(id) {
  if (originalCache.has(id)) return originalCache.get(id);
  const slot = getOriginalSlot(id);
  const p = (async () => {
    if (!slot.file) return null;
    const blob = await fetchOriginalBlob(slot);
    if (!blob) return null;
    const url = URL.createObjectURL(blob);
    try {
      return { img: await decodeImage(url), url };
    } catch (e) {
      URL.revokeObjectURL(url);
      throw e;
    }
  })();
  originalCache.set(id, p);
  p.catch(() => originalCache.delete(id)); // cho phép thử lại nếu lỗi
  return p;
}

function releaseOriginal(id) {
  const p = originalCache.get(id);
  if (!p) return;
  originalCache.delete(id);
  p.then((r) => r && URL.revokeObjectURL(r.url)).catch(() => {});
}

/** Nạp các ảnh gốc "core" (mở đầu, chọn mức độ, bản đồ). Slot chưa có file được bỏ qua. */
export async function preloadCore(onProgress) {
  const ids = manifest.core;
  let done = 0;
  const out = {};
  await pool(ids.map((id) => async () => {
    out[id] = await loadOriginal(id);
    onProgress?.(++done, ids.length, id);
  }), manifest.lazy.concurrency);
  return out;
}

/**
 * Kiểm tra toàn bộ ảnh gốc đã khóa (chạy lúc rảnh / chế độ dev).
 * @returns {Promise<Array<{id:string,status:'ok'|'missing'|'pending'|'skipped'|'tampered'}>>}
 */
export async function verifyOriginals({ strict = false } = {}) {
  const report = [];
  for (const o of manifest.originals) {
    if (!o.file || o.status === 'pending') { report.push({ id: o.id, status: 'pending' }); continue; }
    if (!canHash()) { report.push({ id: o.id, status: 'skipped' }); continue; }
    const res = await fetch(abs(o.file), { cache: 'force-cache' });
    if (!res.ok) { report.push({ id: o.id, status: 'missing' }); continue; }
    const actual = await sha256Hex(await res.arrayBuffer());
    const ok = actual === o.sha256;
    report.push({ id: o.id, status: ok ? 'ok' : 'tampered' });
    if (!ok && strict) throw new OriginalTamperedError(o.id, o.sha256, actual);
  }
  return report;
}

// ---------- ẢNH BỔ SUNG (assets/extra/) ----------
/** Chỉ cho phép nạp ảnh bổ sung nằm trong assets/extra/ – không bao giờ trong assets/original/. */
export function assertExtraPath(path) {
  const { extraDir, originalDir } = manifest.lock;
  if (path.includes('..')) throw new ForbiddenAssetError(path, 'đường dẫn chứa ".."');
  if (path.startsWith(originalDir) || isOriginalPath(path)) {
    throw new ForbiddenAssetError(path, 'ảnh gốc bị khóa, không dùng làm sprite/ảnh bổ sung');
  }
  if (!path.startsWith(extraDir)) throw new ForbiddenAssetError(path, `ảnh bổ sung phải nằm trong ${extraDir}`);
}

/** Trả về HTMLImageElement hoặc null nếu file chưa có (game tự vẽ placeholder). */
export async function loadExtraImage(path) {
  assertExtraPath(path);
  try {
    return await decodeImage(abs(path));
  } catch {
    return null;
  }
}

// ---------- NPC ----------
export const listWorkshops = () => manifest.workshops;
export const getWorkshop = (id) => workshopsById.get(id) ?? null;
export const getNpc = (workshopId, npcId) => getWorkshop(workshopId)?.npcs.find((n) => n.id === npcId) ?? null;

export const spritePath = (workshopId, npcId) => fill(manifest.extra.spritePath, { workshop: workshopId, npc: npcId });
export const qcCardPath = (workshopId, npcId) => fill(manifest.extra.qcCardPath, { workshop: workshopId, npc: npcId });

// ---------- LAZY-LOAD THEO XƯỞNG ----------
/**
 * @typedef {Object} WorkshopBundle
 * @property {string} id
 * @property {{img:HTMLImageElement,url:string}|null} roster  ảnh gốc danh sách cán bộ (chỉ đọc)
 * @property {Map<string, HTMLImageElement|null>} sprites     sprite NPC tách riêng
 * @property {Map<string, HTMLImageElement|null>} qcCards     thẻ QC
 * @property {object|null} data                               từ vựng/mẫu câu/hội thoại của xưởng
 */

const resident = new Map();  // workshopId -> WorkshopBundle (thứ tự = LRU, cũ nhất ở đầu)
const inflight = new Map();  // workshopId -> Promise<WorkshopBundle>

const touch = (id) => { const b = resident.get(id); resident.delete(id); resident.set(id, b); return b; };

export const isWorkshopLoaded = (id) => resident.has(id);
export const getWorkshopBundle = (id) => resident.get(id) ?? null;

function evict(keepId) {
  const max = manifest.lazy.maxResidentWorkshops;
  for (const id of [...resident.keys()]) {
    if (resident.size <= max) break;
    if (id === keepId) continue;
    unloadWorkshop(id);
  }
}

export function unloadWorkshop(id) {
  const b = resident.get(id);
  if (!b) return;
  resident.delete(id);
  const rosterId = getWorkshop(id).roster;
  const sharedByOther = [...resident.keys()].some((o) => getWorkshop(o).roster === rosterId);
  if (!sharedByOther && !manifest.core.includes(rosterId)) releaseOriginal(rosterId);
  b.sprites.clear();
  b.qcCards.clear();
  b.data = null;
}

/**
 * Nạp xưởng theo yêu cầu. Gọi nhiều lần cùng id sẽ dùng chung một lần nạp.
 * @param {string} id
 * @param {{onProgress?:(done:number,total:number)=>void, signal?:AbortSignal}} [opts]
 * @returns {Promise<WorkshopBundle>}
 */
export function loadWorkshop(id, { onProgress, signal } = {}) {
  const w = getWorkshop(id);
  if (!w) return Promise.reject(new Error(`Không có xưởng "${id}"`));
  if (resident.has(id)) return Promise.resolve(touch(id));
  if (inflight.has(id)) return inflight.get(id);

  const p = (async () => {
    /** @type {WorkshopBundle} */
    const bundle = { id, roster: null, sprites: new Map(), qcCards: new Map(), data: null };
    const total = 2 + w.npcs.length * 2;
    let done = 0;
    const step = () => onProgress?.(++done, total);

    const tasks = [
      async () => { bundle.roster = await loadOriginal(w.roster); step(); },
      async () => {
        if (w.data) {
          try {
            const r = await fetch(abs(w.data), { signal });
            if (r.ok) bundle.data = await r.json();
            else if (!w.dataOptional) throw new Error(`Thiếu dữ liệu xưởng ${id}`);
          } catch (e) {
            if (e.name === 'AbortError' || !w.dataOptional) throw e;
          }
        }
        step();
      },
      ...w.npcs.flatMap((n) => [
        async () => { bundle.sprites.set(n.id, await loadExtraImage(spritePath(id, n.id))); step(); },
        async () => { bundle.qcCards.set(n.id, await loadExtraImage(qcCardPath(id, n.id))); step(); },
      ]),
    ];

    await pool(tasks, manifest.lazy.concurrency, signal);
    resident.set(id, bundle);
    evict(id);
    return bundle;
  })();

  inflight.set(id, p);
  p.finally(() => inflight.delete(id)).catch(() => {});
  return p;
}

/** Nạp trước xưởng sắp vào lúc trình duyệt rảnh (bỏ qua nếu bật tiết kiệm dữ liệu). */
export function prefetchWorkshop(id) {
  if (navigator.connection?.saveData || resident.has(id) || inflight.has(id)) return;
  const run = () => loadWorkshop(id).catch(() => {});
  if ('requestIdleCallback' in window) requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 1500);
}

// Sprite/thẻ QC đã nạp (null nếu chưa có file hoặc xưởng chưa nạp)
export const getNpcSprite = (workshopId, npcId) => resident.get(workshopId)?.sprites.get(npcId) ?? null;
export const getNpcQcCard = (workshopId, npcId) => resident.get(workshopId)?.qcCards.get(npcId) ?? null;
