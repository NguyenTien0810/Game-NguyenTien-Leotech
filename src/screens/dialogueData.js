/**
 * dialogueData.js
 * Cầu nối ĐỌC-CHỈ tới src/data/: nạp `dialog_<workshopId>.js`, tìm hội thoại của một NPC theo uid,
 * chuẩn hóa lời thoại và gom từ vựng cho thử thách mù nghĩa. Không bao giờ ghi vào src/data/.
 *
 * Cấu trúc dialog_<workshopId>.js được dò tự động (không cần đổi file dữ liệu):
 *  - Hội thoại của NPC nằm trong default export hoặc bất kỳ export nào, tra theo uid đầy đủ ("ep_thai")
 *    hoặc tên ngắn ("thai"), dạng object khóa theo NPC hoặc mảng phần tử có uid/npc/npcId/id.
 *    Có thể lồng trong khóa npcs / byNpc / dialogs / dialogues / conversations.
 *  - Một hội thoại là mảng dòng hoặc object có lines / dialog / dialogue / script / nodes / conversation.
 *  - Một dòng là chuỗi hoặc object { speaker, text|line|content|vi|message|say, choices|options|answers }.
 *    Lựa chọn: chuỗi hoặc { text|label, correct|isCorrect|right|ok, itemId } (có thể dùng correctIndex/answerIndex/answer ở cấp dòng).
 *  - Từ vựng: mọi object có term|word|headword KÈM nghĩa (meaning|nghia|vi|vietnamese|translation), ở bất kỳ đâu trong file.
 *    Thiếu id thì id = "<workshopId>:<term không dấu>".
 */

import { BLIND_CONFIG, assertKnownNpcUid, describeNpc, hasNpcDirectory, listNpcUids } from '../systems/index.js';
import { createSystemError, isPlainObject } from '../systems/util.js';

const SCOPE = 'dialogueData';
const moduleCache = new Map();

const LINE_TEXT_KEYS = ['text', 'line', 'content', 'vi', 'message', 'say'];
const LINE_SPEAKER_KEYS = ['speaker', 'who', 'from', 'name'];
const CHOICE_TEXT_KEYS = ['text', 'label', 'content', 'vi', 'answer'];
const CORRECT_KEYS = ['correct', 'isCorrect', 'right', 'ok'];
const LINES_KEYS = ['lines', 'dialog', 'dialogue', 'script', 'nodes', 'conversation'];
const NEST_KEYS = ['npcs', 'byNpc', 'dialogs', 'dialogues', 'conversations'];
const ENTRY_ID_KEYS = ['uid', 'npc', 'npcId', 'npcUid', 'id', 'speakerUid'];
const STRICT_TERM_KEYS = ['term', 'word', 'headword'];
const PLAYER_SPEAKERS = new Set(['player', 'you', 'pc', 'me', 'user', 'bạn', 'ban', 'người chơi']);
const MAX_SCAN_DEPTH = 6;

function assertWorkshopId(workshopId) {
  if (typeof workshopId !== 'string' || !/^[a-z0-9]+$/.test(workshopId)) {
    throw createSystemError(SCOPE, 'INVALID_WORKSHOP_ID', `workshopId "${String(workshopId)}" không hợp lệ (chỉ chữ thường và số).`);
  }
}

function firstString(source, keys) {
  for (const key of keys) {
    if (typeof source[key] === 'string' && source[key].trim() !== '') {
      return source[key];
    }
  }
  return null;
}

function hasContent(value) {
  if (value === undefined || value === null) {
    return false;
  }
  return Array.isArray(value) ? value.length > 0 : String(value).trim() !== '';
}

function slug(text) {
  return String(text)
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/đ/g, 'd')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

/** Nạp (và nhớ) module src/data/dialog_<workshopId>.js. Ném lỗi có mã nếu không có file. */
export function loadDialogModule(workshopId) {
  assertWorkshopId(workshopId);
  if (!moduleCache.has(workshopId)) {
    const promise = import(`../data/dialog_${workshopId}.js`).catch((error) => {
      moduleCache.delete(workshopId);
      throw createSystemError(SCOPE, 'DIALOG_FILE_NOT_FOUND', `Không nạp được src/data/dialog_${workshopId}.js: ${error.message}`);
    });
    moduleCache.set(workshopId, promise);
  }
  return moduleCache.get(workshopId);
}

export function clearDialogCache() {
  moduleCache.clear();
}

/** Ghép workshopId + npcId thành uid. npcId có thể là uid đầy đủ ("ep_thai") hoặc tên ngắn ("thai"). */
export function resolveNpcUid(workshopId, npcId) {
  assertWorkshopId(workshopId);
  if (typeof npcId !== 'string' || npcId.trim() === '') {
    throw createSystemError(SCOPE, 'INVALID_NPC_ID', 'npcId phải là chuỗi không rỗng.');
  }
  const raw = npcId.trim();
  const uid = raw.startsWith(`${workshopId}_`) ? raw : `${workshopId}_${raw}`;
  assertKnownNpcUid(uid, SCOPE);
  return uid;
}

function prettifyUid(uid) {
  return uid
    .split('_')
    .slice(1)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/** Tên hiển thị của NPC: lấy từ npcs.js nếu có, không thì suy ra từ uid. */
export function npcDisplayName(uid) {
  const info = describeNpc(uid);
  return (info && info.name) || prettifyUid(uid) || uid;
}

/** NPC của một xưởng (uid bắt đầu bằng "<workshopId>_"), theo thứ tự chữ cái. */
export function listWorkshopNpcs(workshopId) {
  assertWorkshopId(workshopId);
  if (!hasNpcDirectory()) {
    return [];
  }
  return listNpcUids()
    .filter((uid) => uid.startsWith(`${workshopId}_`))
    .sort()
    .map((uid) => ({ uid, name: npcDisplayName(uid), workshopId }));
}

/* ----------------------------- tìm hội thoại ----------------------------- */

function findIn(container, keys) {
  if (!container || typeof container !== 'object') {
    return undefined;
  }
  if (Array.isArray(container)) {
    return container.find((entry) => isPlainObject(entry) && ENTRY_ID_KEYS.some((key) => keys.includes(entry[key])));
  }
  for (const key of keys) {
    if (Object.prototype.hasOwnProperty.call(container, key) && container[key] !== undefined) {
      return container[key];
    }
  }
  for (const nest of NEST_KEYS) {
    if (container[nest]) {
      const found = findIn(container[nest], keys);
      if (found !== undefined) {
        return found;
      }
    }
  }
  return undefined;
}

function isPlayerSpeaker(label) {
  return typeof label === 'string' && PLAYER_SPEAKERS.has(label.trim().toLowerCase());
}

function normalizeChoices(rawChoices, rawLine) {
  if (!Array.isArray(rawChoices)) {
    return [];
  }
  const correctIndex = [rawLine.correctIndex, rawLine.answerIndex].find((value) => Number.isInteger(value));
  const answerText = typeof rawLine.answer === 'string' ? rawLine.answer : null;
  return rawChoices
    .map((choice, index) => {
      if (typeof choice === 'string') {
        return {
          text: choice,
          correct: index === correctIndex || (answerText !== null && choice === answerText),
          itemId: null,
        };
      }
      if (!isPlainObject(choice)) {
        return null;
      }
      const text = firstString(choice, CHOICE_TEXT_KEYS);
      if (text === null) {
        return null;
      }
      return {
        text,
        correct: CORRECT_KEYS.some((key) => choice[key] === true) || index === correctIndex,
        itemId: choice.itemId !== undefined && choice.itemId !== null ? String(choice.itemId) : null,
      };
    })
    .filter(Boolean);
}

function normalizeLine(raw, index, npcName) {
  if (typeof raw === 'string') {
    return { index, kind: 'npc', speaker: npcName, text: raw, choices: [], graded: false, itemId: null };
  }
  if (!isPlainObject(raw)) {
    return null;
  }
  const text = firstString(raw, LINE_TEXT_KEYS);
  const speakerLabel = firstString(raw, LINE_SPEAKER_KEYS);
  const choices = normalizeChoices(raw.choices || raw.options || raw.answers, raw);
  if (text === null && choices.length === 0) {
    return null;
  }
  const kind = isPlayerSpeaker(speakerLabel) ? 'player' : 'npc';
  const graded = choices.some((choice) => choice.correct);
  let itemId = null;
  if (raw.itemId !== undefined && raw.itemId !== null) {
    itemId = String(raw.itemId);
  } else if (choices.length > 0 && raw.id !== undefined && raw.id !== null) {
    itemId = String(raw.id);
  }
  return {
    index,
    kind,
    speaker: kind === 'player' ? 'Bạn' : speakerLabel || npcName,
    text: text || '',
    choices,
    graded,
    itemId,
  };
}

/**
 * Tìm và chuẩn hóa hội thoại của NPC `uid` trong module dialog.
 * @returns {{found: boolean, lines: object[]}}
 */
export function resolveDialog(dialogModule, uid, workshopId) {
  const short = uid.startsWith(`${workshopId}_`) ? uid.slice(workshopId.length + 1) : uid;
  const keys = [uid, short];
  const containers = [dialogModule.default, ...Object.values(dialogModule)];
  let entry;
  for (const container of containers) {
    entry = findIn(container, keys);
    if (entry !== undefined) {
      break;
    }
  }
  if (entry === undefined) {
    return { found: false, lines: [] };
  }
  let rawLines;
  if (Array.isArray(entry)) {
    rawLines = entry;
  } else if (typeof entry === 'string') {
    rawLines = [entry];
  } else if (isPlainObject(entry)) {
    const key = LINES_KEYS.find((candidate) => Array.isArray(entry[candidate]));
    rawLines = key ? entry[key] : [];
  } else {
    rawLines = [];
  }
  const npcName = npcDisplayName(uid);
  const lines = rawLines.map((raw, index) => normalizeLine(raw, index, npcName)).filter(Boolean);
  lines.forEach((line, position) => {
    line.index = position;
  });
  return { found: lines.length > 0, lines };
}

/* ----------------------------- từ vựng ----------------------------- */

function toVocabItem(object, workshopId) {
  const termKey = STRICT_TERM_KEYS.find((key) => typeof object[key] === 'string' && object[key].trim() !== '');
  const meaningKey = BLIND_CONFIG.MEANING_KEYS.find((key) => hasContent(object[key]));
  if (!termKey || !meaningKey) {
    return null;
  }
  const idKey = BLIND_CONFIG.ID_KEYS.find((key) => hasContent(object[key]));
  const id = idKey ? String(object[idKey]).trim() : `${workshopId}:${slug(object[termKey])}`;
  return { ...object, id, term: object[termKey], meaning: object[meaningKey] };
}

function collectVocabulary(node, workshopId, found, seen, depth) {
  if (node === null || typeof node !== 'object' || depth > MAX_SCAN_DEPTH || seen.has(node)) {
    return;
  }
  seen.add(node);
  if (Array.isArray(node)) {
    for (const child of node) {
      collectVocabulary(child, workshopId, found, seen, depth + 1);
    }
    return;
  }
  const item = toVocabItem(node, workshopId);
  if (item) {
    if (!found.has(item.id)) {
      found.set(item.id, item);
    }
    return;
  }
  for (const child of Object.values(node)) {
    collectVocabulary(child, workshopId, found, seen, depth + 1);
  }
}

/** Gom mọi mục từ vựng (term + nghĩa) trong module dialog của xưởng. Mỗi mục đã có `id`, `term`, `meaning`. */
export function extractVocabulary(dialogModule, workshopId) {
  const found = new Map();
  const seen = new WeakSet();
  collectVocabulary(dialogModule.default, workshopId, found, seen, 0);
  for (const [name, value] of Object.entries(dialogModule)) {
    if (name !== 'default') {
      collectVocabulary(value, workshopId, found, seen, 0);
    }
  }
  return [...found.values()];
}

/** Tiện ích: nạp module rồi trả về từ vựng; thiếu file dialog thì trả mảng rỗng (không ném lỗi). */
export async function loadVocabulary(workshopId) {
  try {
    return extractVocabulary(await loadDialogModule(workshopId), workshopId);
  } catch (error) {
    if (error && error.code === 'DIALOG_FILE_NOT_FOUND') {
      console.warn(error.message);
      return [];
    }
    throw error;
  }
}
