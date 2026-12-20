// src/core/audio.js
// Phát âm tiếng Trung (zh-CN) bằng Web Speech API: tốc độ thường (1.0x) và ốc sên (0.65x).
// Không cần file âm thanh, chạy được trên PC và iPhone/Android.

import { getSettings, setSetting } from './storage.js';

const CFG = {
  lang: 'zh-CN',
  rates: { normal: 1.0, slow: 0.65 },
};

const synth = typeof window !== 'undefined' ? window.speechSynthesis : null;
let voice = null;
let unlocked = false;
let current = null; // utterance đang đọc

const norm = (l) => (l || '').replace('_', '-').toLowerCase();

export function configure({ lang, rates } = {}) {
  if (lang) CFG.lang = lang;
  if (rates) Object.assign(CFG.rates, rates);
  pickVoice();
}

export const isSupported = () => !!synth && typeof SpeechSynthesisUtterance !== 'undefined';

// Ưu tiên giọng zh-CN → zh-* ; trong đó ưu tiên các giọng chất lượng cao đã biết.
const PREFERRED = ['tingting', 'ting-ting', 'xiaoxiao', 'huihui', 'google 普通话', 'yaoyao', 'lili', 'meijia'];

function pickVoice() {
  if (!isSupported()) return null;
  const all = synth.getVoices();
  const want = norm(CFG.lang);
  const exact = all.filter((v) => norm(v.lang) === want);
  const loose = all.filter((v) => norm(v.lang).startsWith('zh') && !exact.includes(v));
  const pool = [...exact, ...loose];
  voice =
    pool.find((v) => PREFERRED.some((p) => v.name.toLowerCase().includes(p))) ||
    pool.find((v) => v.localService) ||
    pool[0] ||
    null;
  return voice;
}

if (isSupported()) {
  pickVoice();
  synth.addEventListener?.('voiceschanged', pickVoice); // Chrome/Android nạp giọng bất đồng bộ
}

/** Máy có giọng tiếng Trung không? (iPhone: Cài đặt > Trợ năng > Nội dung được đọc > Giọng nói > Tiếng Trung) */
export const hasChineseVoice = () => !!(voice || pickVoice());

/**
 * Gọi trong lần chạm đầu tiên của người chơi (nút OK…). iOS Safari chỉ cho đọc sau thao tác chạm.
 */
export function unlock() {
  if (unlocked || !isSupported()) return;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  synth.speak(u);
  unlocked = true;
}

// ---------- tắt/bật tiếng ----------
export const isMuted = () => !!getSettings().muted;

export function setMuted(muted) {
  setSetting('muted', !!muted);
  if (muted) stop();
  return !!muted;
}

export const toggleMuted = () => setMuted(!isMuted());

// ---------- phát âm ----------
export function stop() {
  if (!isSupported()) return;
  current = null;
  synth.cancel();
}

/**
 * Đọc một đoạn tiếng Trung.
 * @param {string} text   Hán tự (không đọc Pinyin/nghĩa Việt)
 * @param {{slow?:boolean, rate?:number}} [opts]
 * @returns {Promise<'ended'|'muted'|'unsupported'|'error'|'interrupted'>}
 */
export function speak(text, { slow = false, rate } = {}) {
  if (!isSupported()) return Promise.resolve('unsupported');
  if (isMuted() || !text) return Promise.resolve('muted');
  unlock();

  const wasBusy = synth.speaking || synth.pending;
  if (wasBusy) synth.cancel();

  return new Promise((resolve) => {
    const u = new SpeechSynthesisUtterance(text);
    u.lang = voice?.lang || CFG.lang;
    if (voice) u.voice = voice;
    u.rate = rate ?? (slow ? CFG.rates.slow : CFG.rates.normal);
    u.pitch = 1;
    u.volume = 1;
    u.onend = () => resolve(current === u ? 'ended' : 'interrupted');
    u.onerror = (e) => resolve(e.error === 'interrupted' || e.error === 'canceled' ? 'interrupted' : 'error');
    current = u;
    // Chrome đôi khi nuốt lệnh speak() ngay sau cancel(); chờ một nhịp ngắn.
    if (wasBusy) setTimeout(() => synth.speak(u), 40);
    else synth.speak(u);
  });
}

/** Loa thường (1.0x). */
export const speakNormal = (text) => speak(text, { slow: false });

/** Loa ốc sên (0.65x) để nghe rõ từng âm. */
export const speakSlow = (text) => speak(text, { slow: true });
