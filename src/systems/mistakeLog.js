/**
 * mistakeLog.js
 * 1) Nhật ký mục sai: mỗi mục (itemId) giữ số lần sai, lần sai gần nhất, đáp án đúng, đáp án đã gõ...
 * 2) Mục mới: lần đầu một itemId xuất hiện được tính là "mục mới"; cứ 15 mục mới thì +1 tim.
 * 3) Thử thách mù nghĩa: ẩn nghĩa tiếng Việt của mục khi kiểm tra/ôn tập, chấm đúng/sai theo đáp án.
 *
 * Trạng thái (tim, mục đã thấy, mục sai, lịch sử, thống kê mù nghĩa) lưu qua storageBridge.
 * Thử thách đang mở chỉ nằm trong bộ nhớ phiên (không lưu): nạp lại trang thì thử thách mới được tạo lại.
 *
 * Sự kiện: heart (nhận tim), mistake (ghi nhận một lần sai), newItem (mục mới), change (mọi thay đổi).
 */

import { BLIND_CONFIG, MISTAKE_CONFIG, STORAGE_KEYS } from './constants.js';
import { readState, writeState } from './storageBridge.js';
import { createEmitter, createSystemError, isFiniteNumber, isPlainObject, mergeConfig } from './util.js';

const SCOPE = 'mistakeLog';

export const MISTAKE_EVENTS = Object.freeze(['heart', 'mistake', 'newItem', 'change']);

/* ------------------------------------------------------------------ */
/* Hàm thuần dùng chung (có thể dùng riêng ngoài factory)              */
/* ------------------------------------------------------------------ */

/** Quy tên chế độ (kể cả tiếng Việt: "kiểm tra", "ôn tập") về dạng chuẩn "check" / "review". */
export function normalizeMode(mode, aliases = BLIND_CONFIG.MODE_ALIASES) {
  if (mode === undefined || mode === null || mode === '') {
    return 'check';
  }
  const key = String(mode).normalize('NFC').trim().toLowerCase();
  return aliases[key] || key;
}

/** Kiểm tra và chuẩn hóa mã mục thành chuỗi. */
export function assertItemId(itemId) {
  if (typeof itemId === 'number' && Number.isFinite(itemId)) {
    return String(itemId);
  }
  if (typeof itemId === 'string' && itemId.trim() !== '') {
    return itemId.trim();
  }
  throw createSystemError(SCOPE, 'INVALID_ITEM_ID', 'itemId phải là chuỗi không rỗng hoặc số hữu hạn.');
}

/**
 * Chuẩn hóa chuỗi đáp án để so sánh: NFC, chữ thường, bỏ dấu câu, gộp khoảng trắng.
 * ignoreDiacritics=true: bỏ cả dấu tiếng Việt (đ -> d).
 */
export function normalizeAnswer(value, ignoreDiacritics = BLIND_CONFIG.IGNORE_DIACRITICS) {
  if (value === undefined || value === null) {
    return '';
  }
  let text = String(value).normalize('NFC').toLowerCase();
  if (ignoreDiacritics) {
    text = text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  }
  return text.replace(/[^\p{L}\p{N}\s]/gu, ' ').replace(/\s+/g, ' ').trim();
}

function toAnswerList(value) {
  if (value === undefined || value === null) {
    return [];
  }
  return (Array.isArray(value) ? value : [value]).map((entry) => String(entry)).filter((entry) => entry.trim() !== '');
}

function buildAcceptedSet(expected, extraAccepted, ignoreDiacritics, separators) {
  const accepted = new Set();
  for (const answer of [...toAnswerList(expected), ...toAnswerList(extraAccepted)]) {
    const whole = normalizeAnswer(answer, ignoreDiacritics);
    if (whole) {
      accepted.add(whole);
    }
    for (const part of answer.split(separators)) {
      const normalized = normalizeAnswer(part, ignoreDiacritics);
      if (normalized) {
        accepted.add(normalized);
      }
    }
  }
  return accepted;
}

/**
 * Chấm đúng/sai một đáp án mù nghĩa.
 * @param {string|string[]} expected nghĩa đúng (nhiều nghĩa có thể ngăn bằng ; , / | hoặc đưa vào mảng)
 * @param {string} given đáp án người chơi gõ
 * @param {{extraAccepted?: string|string[], ignoreDiacritics?: boolean, separators?: RegExp}} [gradeOptions]
 */
export function gradeBlindAnswer(expected, given, gradeOptions = {}) {
  const ignoreDiacritics =
    typeof gradeOptions.ignoreDiacritics === 'boolean' ? gradeOptions.ignoreDiacritics : BLIND_CONFIG.IGNORE_DIACRITICS;
  const separators = gradeOptions.separators || BLIND_CONFIG.ANSWER_SEPARATORS;
  const normalizedGiven = normalizeAnswer(given, ignoreDiacritics);
  if (!normalizedGiven) {
    return false;
  }
  return buildAcceptedSet(expected, gradeOptions.extraAccepted, ignoreDiacritics, separators).has(normalizedGiven);
}

function firstPresentKey(source, keys) {
  for (const key of keys) {
    const value = source[key];
    if (value === undefined || value === null) {
      continue;
    }
    if (Array.isArray(value) ? value.length > 0 : String(value).trim() !== '') {
      return key;
    }
  }
  return null;
}

/* ------------------------------------------------------------------ */
/* Factory                                                             */
/* ------------------------------------------------------------------ */

/**
 * @param {object} [options]
 * @param {object} [options.config] ghi đè MISTAKE_CONFIG
 * @param {object} [options.blindConfig] ghi đè BLIND_CONFIG
 * @param {() => number} [options.now] đồng hồ (mặc định Date.now)
 * @param {boolean} [options.persist=true] false: không đọc/ghi lưu trữ
 */
export function createMistakeLog(options = {}) {
  const config = mergeConfig(MISTAKE_CONFIG, options.config);
  const blind = mergeConfig(BLIND_CONFIG, options.blindConfig);

  for (const key of ['NEW_ITEMS_PER_HEART', 'HEARTS_PER_REWARD', 'MAX_HISTORY', 'RESOLVE_AFTER_CORRECT']) {
    if (!Number.isInteger(config[key]) || config[key] < 1) {
      throw createSystemError(SCOPE, 'INVALID_CONFIG', `${key} phải là số nguyên >= 1.`);
    }
  }
  if (!Number.isInteger(config.INITIAL_HEARTS) || config.INITIAL_HEARTS < 0) {
    throw createSystemError(SCOPE, 'INVALID_CONFIG', 'INITIAL_HEARTS phải là số nguyên >= 0.');
  }

  const now = typeof options.now === 'function' ? options.now : Date.now;
  const persistEnabled = options.persist !== false;
  const emitter = createEmitter(MISTAKE_EVENTS, SCOPE);
  const activeChallenges = new Map();
  let challengeSeq = 0;

  function nonNegativeInt(value, fallback = 0) {
    return Number.isInteger(value) && value >= 0 ? value : fallback;
  }

  function defaults() {
    return {
      hearts: config.INITIAL_HEARTS,
      heartsEarned: 0,
      heartsSpent: 0,
      newItemsTotal: 0,
      seen: {},
      mistakes: {},
      history: [],
      blindStats: { attempts: 0, correct: 0, wrong: 0 },
    };
  }

  function sanitizeMistake(itemId, raw) {
    if (!isPlainObject(raw)) {
      return null;
    }
    return {
      itemId,
      wrongCount: nonNegativeInt(raw.wrongCount),
      blindWrongCount: nonNegativeInt(raw.blindWrongCount),
      firstWrongAt: isFiniteNumber(raw.firstWrongAt) ? raw.firstWrongAt : 0,
      lastWrongAt: isFiniteNumber(raw.lastWrongAt) ? raw.lastWrongAt : 0,
      lastCorrectAt: isFiniteNumber(raw.lastCorrectAt) ? raw.lastCorrectAt : null,
      correctSinceLastWrong: nonNegativeInt(raw.correctSinceLastWrong),
      resolved: raw.resolved === true,
      uid: typeof raw.uid === 'string' ? raw.uid : null,
      prompt: typeof raw.prompt === 'string' ? raw.prompt : null,
      expected: typeof raw.expected === 'string' ? raw.expected : null,
      lastGiven: typeof raw.lastGiven === 'string' ? raw.lastGiven : null,
      lastMode: typeof raw.lastMode === 'string' ? raw.lastMode : 'check',
    };
  }

  function sanitize(raw) {
    const merged = { ...defaults(), ...raw };
    const seen = {};
    for (const [itemId, stamp] of Object.entries(isPlainObject(merged.seen) ? merged.seen : {})) {
      seen[itemId] = isFiniteNumber(stamp) ? stamp : 0;
    }
    const mistakes = {};
    for (const [itemId, entry] of Object.entries(isPlainObject(merged.mistakes) ? merged.mistakes : {})) {
      const clean = sanitizeMistake(itemId, entry);
      if (clean) {
        mistakes[itemId] = clean;
      }
    }
    const history = (Array.isArray(merged.history) ? merged.history : [])
      .filter((entry) => isPlainObject(entry) && typeof entry.itemId === 'string')
      .slice(-config.MAX_HISTORY);
    const stats = isPlainObject(merged.blindStats) ? merged.blindStats : {};
    const newItemsTotal = Math.max(nonNegativeInt(merged.newItemsTotal), Object.keys(seen).length);
    const heartsEarned = nonNegativeInt(merged.heartsEarned);
    const heartsSpent = nonNegativeInt(merged.heartsSpent);
    return {
      hearts: nonNegativeInt(merged.hearts, config.INITIAL_HEARTS),
      heartsEarned,
      heartsSpent,
      newItemsTotal,
      seen,
      mistakes,
      history,
      blindStats: {
        attempts: nonNegativeInt(stats.attempts),
        correct: nonNegativeInt(stats.correct),
        wrong: nonNegativeInt(stats.wrong),
      },
    };
  }

  let state = sanitize(persistEnabled ? readState(STORAGE_KEYS.mistakeLog, defaults()) : defaults());

  function persist() {
    if (persistEnabled) {
      writeState(STORAGE_KEYS.mistakeLog, JSON.parse(JSON.stringify(state)));
    }
  }

  function copyMistake(entry) {
    return { ...entry };
  }

  /* ----------------------------- tim / mục mới ----------------------------- */

  function newItemProgress() {
    const towardNextHeart = state.newItemsTotal % config.NEW_ITEMS_PER_HEART;
    return {
      newItemsTotal: state.newItemsTotal,
      perHeart: config.NEW_ITEMS_PER_HEART,
      towardNextHeart,
      remainingToNextHeart: config.NEW_ITEMS_PER_HEART - towardNextHeart,
    };
  }

  /** Cộng tim còn thiếu theo số mục mới (cứ NEW_ITEMS_PER_HEART mục mới được HEARTS_PER_REWARD tim). Trả về số tim vừa nhận. */
  function awardHearts() {
    const milestones = Math.floor(state.newItemsTotal / config.NEW_ITEMS_PER_HEART);
    const shouldHaveEarned = milestones * config.HEARTS_PER_REWARD;
    const gained = shouldHaveEarned - state.heartsEarned;
    if (gained <= 0) {
      return 0;
    }
    state.heartsEarned += gained;
    state.hearts += gained;
    return gained;
  }

  /**
   * Đăng ký một mục là "mới" (lần đầu xuất hiện). Gọi riêng khi người chơi mới được học mục đó;
   * recordAnswer cũng tự gọi. Trả về {isNewItem, heartsGained, hearts, progress}.
   */
  function registerNewItem(itemId) {
    const id = assertItemId(itemId);
    if (Object.prototype.hasOwnProperty.call(state.seen, id)) {
      return { itemId: id, isNewItem: false, heartsGained: 0, hearts: state.hearts, progress: newItemProgress() };
    }
    state.seen[id] = now();
    state.newItemsTotal += 1;
    const heartsGained = awardHearts();
    persist();
    const result = { itemId: id, isNewItem: true, heartsGained, hearts: state.hearts, progress: newItemProgress() };
    emitter.emit('newItem', result);
    if (heartsGained > 0) {
      emitter.emit('heart', { gained: heartsGained, hearts: state.hearts, heartsEarned: state.heartsEarned });
    }
    emitter.emit('change', { type: 'newItem', itemId: id });
    return result;
  }

  function spendHeart(count = 1) {
    if (!Number.isInteger(count) || count < 1) {
      throw createSystemError(SCOPE, 'INVALID_COUNT', 'Số tim tiêu phải là số nguyên >= 1.');
    }
    if (state.hearts < count) {
      return false;
    }
    state.hearts -= count;
    state.heartsSpent += count;
    persist();
    emitter.emit('change', { type: 'heartSpent', count });
    return true;
  }

  /* ----------------------------- ghi nhận câu trả lời ----------------------------- */

  /**
   * Ghi nhận kết quả một câu hỏi.
   * @param {object} answer
   * @param {string|number} answer.itemId mã mục
   * @param {boolean} answer.correct đúng/sai
   * @param {string} [answer.mode='check'] chế độ ("check" | "review" hoặc tên tiếng Việt)
   * @param {string} [answer.uid] uid NPC liên quan
   * @param {string} [answer.prompt] nội dung câu hỏi (thường là từ cần đoán nghĩa)
   * @param {string} [answer.expected] đáp án đúng
   * @param {string} [answer.given] đáp án người chơi đã chọn/gõ
   * @param {boolean} [answer.blind=false] true nếu đây là thử thách mù nghĩa
   */
  function recordAnswer(answer) {
    if (!isPlainObject(answer)) {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer phải là object.');
    }
    const itemId = assertItemId(answer.itemId);
    if (typeof answer.correct !== 'boolean') {
      throw createSystemError(SCOPE, 'INVALID_ANSWER', 'answer.correct phải là true hoặc false.');
    }
    const mode = normalizeMode(answer.mode, blind.MODE_ALIASES);
    const isBlind = answer.blind === true;
    const stamp = now();
    const text = (value) => (value === undefined || value === null ? null : String(value));

    const newItem = registerNewItem(itemId);

    if (isBlind) {
      state.blindStats.attempts += 1;
      if (answer.correct) {
        state.blindStats.correct += 1;
      } else {
        state.blindStats.wrong += 1;
      }
    }

    let entry = state.mistakes[itemId] || null;
    if (answer.correct) {
      if (entry) {
        entry.lastCorrectAt = stamp;
        entry.correctSinceLastWrong += 1;
        if (entry.correctSinceLastWrong >= config.RESOLVE_AFTER_CORRECT) {
          entry.resolved = true;
        }
      }
    } else {
      if (!entry) {
        entry = sanitizeMistake(itemId, { firstWrongAt: stamp });
        state.mistakes[itemId] = entry;
      }
      entry.wrongCount += 1;
      if (isBlind) {
        entry.blindWrongCount += 1;
      }
      entry.lastWrongAt = stamp;
      entry.correctSinceLastWrong = 0;
      entry.resolved = false;
      entry.lastMode = mode;
      if (typeof answer.uid === 'string') {
        entry.uid = answer.uid;
      }
      if (text(answer.prompt) !== null) {
        entry.prompt = text(answer.prompt);
      }
      if (text(answer.expected) !== null) {
        entry.expected = text(answer.expected);
      }
      if (text(answer.given) !== null) {
        entry.lastGiven = text(answer.given);
      }
      state.history.push({
        at: stamp,
        itemId,
        uid: typeof answer.uid === 'string' ? answer.uid : null,
        mode,
        blind: isBlind,
        given: text(answer.given),
        expected: text(answer.expected),
      });
      if (state.history.length > config.MAX_HISTORY) {
        state.history.splice(0, state.history.length - config.MAX_HISTORY);
      }
    }

    persist();
    const result = {
      itemId,
      correct: answer.correct,
      blind: isBlind,
      mode,
      isNewItem: newItem.isNewItem,
      heartsGained: newItem.heartsGained,
      hearts: state.hearts,
      progress: newItemProgress(),
      mistake: entry ? copyMistake(entry) : null,
    };
    if (!answer.correct) {
      emitter.emit('mistake', result);
    }
    emitter.emit('change', { type: 'answer', itemId, correct: answer.correct });
    return result;
  }

  /* ----------------------------- thử thách mù nghĩa ----------------------------- */

  /**
   * Mở một thử thách mù nghĩa cho `item` (object có id và trường nghĩa tiếng Việt).
   * Chỉ cho phép ở chế độ kiểm tra ("check") và ôn tập ("review").
   * Trả về bản hiển thị đã ẩn nghĩa; đáp án đúng chỉ được lộ sau khi chấm.
   *
   * @param {object} item mục học, ví dụ { id: 'w01', term: 'inspect', meaning: 'kiểm tra, xem xét' }
   * @param {{mode?: string, uid?: string}} [challengeOptions]
   */
  function startBlindChallenge(item, challengeOptions = {}) {
    if (!isPlainObject(item)) {
      throw createSystemError(SCOPE, 'INVALID_ITEM', 'item phải là object.');
    }
    const mode = normalizeMode(challengeOptions.mode, blind.MODE_ALIASES);
    if (!blind.ALLOWED_MODES.includes(mode)) {
      throw createSystemError(
        SCOPE,
        'BLIND_MODE_NOT_ALLOWED',
        `Thử thách mù nghĩa chỉ dùng ở chế độ ${blind.ALLOWED_MODES.join(' / ')}, nhận được "${mode}".`,
      );
    }
    const idKey = firstPresentKey(item, blind.ID_KEYS);
    if (idKey === null) {
      throw createSystemError(SCOPE, 'INVALID_ITEM', `item cần có mã mục trong một trường: ${blind.ID_KEYS.join(', ')}.`);
    }
    const itemId = assertItemId(item[idKey]);
    const meaningKey = firstPresentKey(item, blind.MEANING_KEYS);
    if (meaningKey === null) {
      throw createSystemError(
        SCOPE,
        'MISSING_MEANING',
        `Mục "${itemId}" không có nghĩa tiếng Việt trong các trường: ${blind.MEANING_KEYS.join(', ')}.`,
      );
    }
    const termKey = firstPresentKey(item, blind.TERM_KEYS);
    const term = termKey === null ? itemId : String(item[termKey]);

    const expected = toAnswerList(item[meaningKey]);
    const extraAccepted = [];
    for (const key of blind.ACCEPTED_KEYS) {
      extraAccepted.push(...toAnswerList(item[key]));
    }

    const display = { ...item };
    for (const key of blind.MEANING_KEYS) {
      if (key in display) {
        display[key] = blind.MASK;
      }
    }
    for (const key of blind.ACCEPTED_KEYS) {
      delete display[key];
    }

    challengeSeq += 1;
    const challengeId = `blind_${now().toString(36)}_${challengeSeq}`;
    activeChallenges.set(challengeId, {
      challengeId,
      itemId,
      uid: typeof challengeOptions.uid === 'string' ? challengeOptions.uid : null,
      mode,
      term,
      expected,
      extraAccepted,
      startedAt: now(),
    });
    while (activeChallenges.size > blind.MAX_ACTIVE_CHALLENGES) {
      activeChallenges.delete(activeChallenges.keys().next().value);
    }

    return {
      challengeId,
      itemId,
      uid: typeof challengeOptions.uid === 'string' ? challengeOptions.uid : null,
      mode,
      term,
      masked: true,
      display,
    };
  }

  /**
   * Chấm và đóng thử thách (mỗi thử thách chỉ trả lời một lần), KHÔNG ghi vào nhật ký.
   * Dùng khi cần chấm trước rồi tự điều phối (xem submitAnswer ở index.js).
   */
  function gradeBlindChallenge(challengeId, givenAnswer) {
    const challenge = activeChallenges.get(challengeId);
    if (!challenge) {
      throw createSystemError(
        SCOPE,
        'BLIND_CHALLENGE_NOT_FOUND',
        `Không có thử thách mù nghĩa đang mở với mã "${String(challengeId)}" (đã trả lời hoặc đã bị bỏ).`,
      );
    }
    activeChallenges.delete(challengeId);
    const correct = gradeBlindAnswer(challenge.expected, givenAnswer, {
      extraAccepted: challenge.extraAccepted,
      ignoreDiacritics: blind.IGNORE_DIACRITICS,
      separators: blind.ANSWER_SEPARATORS,
    });
    return {
      challengeId,
      itemId: challenge.itemId,
      uid: challenge.uid,
      mode: challenge.mode,
      term: challenge.term,
      correct,
      given: givenAnswer === undefined || givenAnswer === null ? '' : String(givenAnswer),
      expected: challenge.expected.join(' / '),
    };
  }

  /** Chấm thử thách và ghi ngay vào nhật ký (dùng khi không đi qua bộ điều phối index.js). */
  function answerBlindChallenge(challengeId, givenAnswer) {
    const graded = gradeBlindChallenge(challengeId, givenAnswer);
    const recorded = recordAnswer({
      itemId: graded.itemId,
      correct: graded.correct,
      mode: graded.mode,
      uid: graded.uid === null ? undefined : graded.uid,
      prompt: graded.term,
      expected: graded.expected,
      given: graded.given,
      blind: true,
    });
    return { ...graded, record: recorded };
  }

  /** Hủy một thử thách đang mở mà không chấm. */
  function cancelBlindChallenge(challengeId) {
    return activeChallenges.delete(challengeId);
  }

  /* ----------------------------- truy vấn ----------------------------- */

  function getMistake(itemId) {
    const id = assertItemId(itemId);
    return state.mistakes[id] ? copyMistake(state.mistakes[id]) : null;
  }

  /**
   * Danh sách mục sai, mới sai gần đây nhất lên trước.
   * @param {{unresolvedOnly?: boolean, limit?: number}} [queryOptions]
   */
  function getMistakes(queryOptions = {}) {
    let list = Object.values(state.mistakes);
    if (queryOptions.unresolvedOnly === true) {
      list = list.filter((entry) => !entry.resolved);
    }
    list.sort((a, b) => b.lastWrongAt - a.lastWrongAt);
    if (Number.isInteger(queryOptions.limit) && queryOptions.limit >= 0) {
      list = list.slice(0, queryOptions.limit);
    }
    return list.map(copyMistake);
  }

  function getHistory(limit) {
    const list = Number.isInteger(limit) && limit >= 0 ? state.history.slice(-limit) : state.history;
    return list.map((entry) => ({ ...entry }));
  }

  function isItemSeen(itemId) {
    return Object.prototype.hasOwnProperty.call(state.seen, assertItemId(itemId));
  }

  /** Xóa một mục khỏi danh sách mục sai (ví dụ người chơi tự đánh dấu đã thuộc). */
  function clearMistake(itemId) {
    const id = assertItemId(itemId);
    if (!state.mistakes[id]) {
      return false;
    }
    delete state.mistakes[id];
    persist();
    emitter.emit('change', { type: 'clearMistake', itemId: id });
    return true;
  }

  function getState() {
    return {
      hearts: state.hearts,
      heartsEarned: state.heartsEarned,
      heartsSpent: state.heartsSpent,
      progress: newItemProgress(),
      seenCount: Object.keys(state.seen).length,
      mistakeCount: Object.keys(state.mistakes).length,
      unresolvedMistakeCount: Object.values(state.mistakes).filter((entry) => !entry.resolved).length,
      blindStats: { ...state.blindStats },
      activeChallenges: activeChallenges.size,
    };
  }

  /**
   * Xóa dữ liệu nhật ký.
   * @param {{keepHearts?: boolean}} [resetOptions] keepHearts=true: giữ nguyên số tim và số tim đã nhận
   */
  function reset(resetOptions = {}) {
    const fresh = defaults();
    if (resetOptions.keepHearts === true) {
      fresh.hearts = state.hearts;
      fresh.heartsEarned = state.heartsEarned;
      fresh.heartsSpent = state.heartsSpent;
      fresh.newItemsTotal = state.newItemsTotal;
      fresh.seen = state.seen;
    }
    state = fresh;
    activeChallenges.clear();
    persist();
    emitter.emit('change', { type: 'reset' });
  }

  return {
    recordAnswer,
    registerNewItem,
    spendHeart,
    getHearts: () => state.hearts,
    getNewItemProgress: newItemProgress,
    startBlindChallenge,
    gradeBlindChallenge,
    answerBlindChallenge,
    cancelBlindChallenge,
    getMistake,
    getMistakes,
    getHistory,
    isItemSeen,
    clearMistake,
    getState,
    reset,
    persist,
    on: emitter.on,
    off: emitter.off,
    destroy: () => {
      activeChallenges.clear();
      emitter.clear();
    },
  };
}
