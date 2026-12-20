// src/core/dataLoader.js
// Nạp lazy vocab_*.js + dialog_*.js theo xưởng, cache theo workshopId,
// tự nối các gói *_v2.js (không đè ID trùng). Thiếu file v2 → bỏ qua nhẹ.

import { WORKSHOPS, DATA_VERSION, getWorkshopConfig } from '../data/manifest_data.js';

const MAX_CACHED = 3;
const cache = new Map();   // id ngắn -> Promise<WorkshopData>  (thứ tự = LRU)

const abs = (p) => `${new URL(p, document.baseURI).href}?v=${DATA_VERSION}`;
const isObj = (x) => x && typeof x === 'object' && !Array.isArray(x);
const keyOf = (it) => (isObj(it) ? it.id ?? it.zh : it);

/** Nối b vào a, giữ nguyên giá trị đã có trong a (không đè trùng ID). Không sửa dữ liệu gốc. */
export function mergeNoOverride(a, b) {
  if (a == null) return b;
  if (b == null) return a;
  if (Array.isArray(a) && Array.isArray(b)) {
    const out = [...a];
    const seen = new Set(a.map(keyOf).filter((k) => k !== undefined));
    for (const it of b) {
      const k = keyOf(it);
      if (k !== undefined) { if (seen.has(k)) continue; seen.add(k); }
      out.push(it);
    }
    return out;
  }
  if (isObj(a) && isObj(b)) {
    const out = { ...a };
    for (const k of Object.keys(b)) out[k] = k in a ? mergeNoOverride(a[k], b[k]) : b[k];
    return out;
  }
  return a;
}

async function importPack(path, name) {
  try {
    const mod = await import(/* @vite-ignore */ abs(path));
    return { path, data: mod.default ?? mod[name] ?? null };
  } catch {
    return { path, data: null }; // file chưa có / lỗi → bỏ qua
  }
}

async function build(cfg) {
  const [vocabBase, dialogBase, vocabPacks, dialogPacks] = await Promise.all([
    importPack(cfg.vocab, 'vocab'),
    importPack(cfg.dialog, 'dialog'),
    Promise.all(cfg.vocabPacks.map((p) => importPack(p, 'vocab'))),
    Promise.all(cfg.dialogPacks.map((p) => importPack(p, 'dialog'))),
  ]);
  const merge = (base, packs, empty) =>
    packs.reduce((acc, p) => mergeNoOverride(acc, p.data), base.data ?? empty);
  return {
    id: cfg.id,
    vocab: merge(vocabBase, vocabPacks, []),
    dialog: merge(dialogBase, dialogPacks, {}),
    loaded: [vocabBase, dialogBase, ...vocabPacks, ...dialogPacks].filter((p) => p.data).map((p) => p.path),
  };
}

/**
 * Nạp dữ liệu xưởng (dùng chung một lần nạp, có cache).
 * @param {string} workshopId  'ep'|'son'|'in'|'lap'|'goi' hoặc id manifest ('ep-nhua'…)
 * @returns {Promise<{id:string, vocab:Array, dialog:object|Array, loaded:string[]}>}
 */
export function loadWorkshopData(workshopId) {
  const cfg = getWorkshopConfig(workshopId);
  if (!cfg) return Promise.reject(new Error(`Không có xưởng "${workshopId}"`));
  if (cache.has(cfg.id)) {
    const p = cache.get(cfg.id);
    cache.delete(cfg.id); cache.set(cfg.id, p); // đánh dấu vừa dùng
    return p;
  }
  const p = build(cfg);
  cache.set(cfg.id, p);
  while (cache.size > MAX_CACHED) cache.delete(cache.keys().next().value);
  return p;
}

/** Hội thoại của một NPC (dialog có thể là object theo npcId hoặc mảng có trường npc/npcId). */
export async function getNpcDialog(workshopId, npcId) {
  const { dialog } = await loadWorkshopData(workshopId);
  if (Array.isArray(dialog)) return dialog.filter((d) => (d.npc ?? d.npcId) === npcId);
  return dialog?.[npcId] ?? null;
}

export const prefetchWorkshopData = (workshopId) => { loadWorkshopData(workshopId).catch(() => {}); };

export function clearWorkshopData(workshopId) {
  if (workshopId === undefined) return cache.clear();
  const cfg = getWorkshopConfig(workshopId);
  if (cfg) cache.delete(cfg.id);
}

export const listDataWorkshops = () => WORKSHOPS;
