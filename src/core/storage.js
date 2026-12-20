// src/core/storage.js
// Lưu tiến độ game vào localStorage. Nếu trình duyệt chặn (Safari chế độ riêng tư,
// hết dung lượng...) thì tự chuyển sang bộ nhớ tạm để game vẫn chạy bình thường.

const KEY = 'leotech-nguyentien:v1';
const SCHEMA = 1;

const RULE = { vocabPerHeart: 15, phrasesPerHeart: 15 };

/** @typedef {'vocab'|'phrases'} LearnKind */

function freshState() {
  const now = Date.now();
  return {
    schema: SCHEMA,
    profile: { name: '', level: 1 },
    settings: { muted: false },
    // progress[workshopId] = { vocab: [itemId], phrases: [itemId] }
    progress: {},
    meta: { createdAt: now, updatedAt: now },
  };
}

// ---------- backend: localStorage hoặc bộ nhớ tạm ----------
let persistent = false;
const mem = new Map();

function probeLocalStorage() {
  try {
    const k = '__leotech_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

function rawGet() {
  if (persistent) {
    try { return window.localStorage.getItem(KEY); } catch { persistent = false; }
  }
  return mem.get(KEY) ?? null;
}

function rawSet(text) {
  if (persistent) {
    try { window.localStorage.setItem(KEY, text); return; } catch { persistent = false; }
  }
  mem.set(KEY, text);
}

// ---------- state ----------
/** @type {ReturnType<typeof freshState>} */
let state = freshState();
let loaded = false;
let timer = 0;

function merge(saved) {
  const base = freshState();
  if (!saved || typeof saved !== 'object') return base;
  return {
    ...base,
    ...saved,
    schema: SCHEMA,
    profile: { ...base.profile, ...(saved.profile || {}) },
    settings: { ...base.settings, ...(saved.settings || {}) },
    progress: saved.progress && typeof saved.progress === 'object' ? saved.progress : {},
    meta: { ...base.meta, ...(saved.meta || {}) },
  };
}

function scheduleSave() {
  clearTimeout(timer);
  timer = setTimeout(flush, 250);
}

/** Ghi ngay xuống bộ nhớ (gọi tự động khi ẩn trang). */
export function flush() {
  clearTimeout(timer);
  state.meta.updatedAt = Date.now();
  rawSet(JSON.stringify(state));
}

/** Nạp tiến độ. Gọi một lần khi khởi động. */
export function init(rule = {}) {
  Object.assign(RULE, rule);
  persistent = probeLocalStorage();
  try {
    const text = rawGet();
    state = merge(text ? JSON.parse(text) : null);
  } catch {
    state = freshState();
  }
  if (!loaded) {
    loaded = true;
    window.addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flush();
    });
  }
  return state;
}

export const isPersistent = () => persistent;
export const getState = () => state;

// ---------- người chơi & cài đặt ----------
export const getPlayer = () => ({ ...state.profile });

export function setPlayer({ name, level } = {}) {
  if (typeof name === 'string') state.profile.name = name.trim().slice(0, 24);
  if (Number.isInteger(level) && level >= 1 && level <= 4) state.profile.level = level;
  scheduleSave();
  return getPlayer();
}

export const getSettings = () => ({ ...state.settings });

export function setSetting(key, value) {
  if (!(key in state.settings)) return false;
  state.settings[key] = value;
  scheduleSave();
  return true;
}

// ---------- tiến độ theo xưởng ----------
function bucket(workshopId) {
  return (state.progress[workshopId] ||= { vocab: [], phrases: [] });
}

export function getWorkshopProgress(workshopId) {
  const b = state.progress[workshopId];
  return { vocab: b ? b.vocab.length : 0, phrases: b ? b.phrases.length : 0 };
}

/** Tim của một xưởng: mỗi 15 từ vựng = +1, mỗi 15 mẫu câu = +1. */
export function heartsOfWorkshop(workshopId) {
  const p = getWorkshopProgress(workshopId);
  return Math.floor(p.vocab / RULE.vocabPerHeart) + Math.floor(p.phrases / RULE.phrasesPerHeart);
}

/** Tim cộng dồn mọi xưởng (hiện ở bản đồ ngoài). */
export function totalHearts() {
  return Object.keys(state.progress).reduce((sum, id) => sum + heartsOfWorkshop(id), 0);
}

/**
 * Đánh dấu đã học một từ/mẫu câu (mỗi mục chỉ tính một lần).
 * @param {string} workshopId
 * @param {LearnKind} kind
 * @param {string} itemId
 * @returns {{added:boolean, heartsGained:number, hearts:number}}
 */
export function markLearned(workshopId, kind, itemId) {
  if (kind !== 'vocab' && kind !== 'phrases') throw new Error(`kind không hợp lệ: ${kind}`);
  const b = bucket(workshopId);
  if (b[kind].includes(itemId)) return { added: false, heartsGained: 0, hearts: totalHearts() };
  const before = heartsOfWorkshop(workshopId);
  b[kind].push(itemId);
  const gained = heartsOfWorkshop(workshopId) - before;
  scheduleSave();
  return { added: true, heartsGained: gained, hearts: totalHearts() };
}

export const isLearned = (workshopId, kind, itemId) =>
  !!state.progress[workshopId]?.[kind]?.includes(itemId);

/** Xoá toàn bộ tiến độ (giữ nguyên cài đặt âm thanh). */
export function resetProgress() {
  const keep = state.settings;
  state = freshState();
  state.settings = keep;
  flush();
}
