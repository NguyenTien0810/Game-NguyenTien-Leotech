/**
 * diagnostics.js
 * Công cụ chẩn đoán ("chốt kiểm tra") cho lớp màn hình. Phần thuần dữ liệu (listRequiredSlots, auditSlots,
 * auditDialogs) không cần DOM nên chạy được cả trong Node (tools/preflight.mjs) lẫn trong trình duyệt;
 * collectDiagnostics gom thêm trạng thái runtime: coreBridge.describe(), storageBridge, NPC, asset, tim.
 *
 * Mức độ: "error" = chắc chắn lỗi cần sửa trước khi đẩy; "warn" = nên đối chiếu; "info" = thông tin.
 */

import { BLIND_CONFIG, getBackendInfo, hasNpcDirectory, listNpcUids } from '../systems/index.js';
import { listWorkshopNpcs, loadDialogModule, resolveDialog, extractVocabulary } from './dialogueData.js';

/**
 * Mọi slot asset mà mã của lớp màn hình sẽ hỏi manifest.json.
 * @param {object} config kết quả resolveScreensConfig()
 * @param {string[]} [npcUids] uid NPC (mỗi NPC một slot chân dung)
 * @returns {{slot: string, kind: string, ref: string}[]}
 */
export function listRequiredSlots(config, npcUids = []) {
  const slots = config.SLOT_NAMES;
  const list = [
    { slot: slots.logo, kind: 'logo', ref: 'intro' },
    { slot: slots.mapBackground, kind: 'mapBackground', ref: 'worldMap' },
  ];
  for (const workshop of config.WORKSHOPS) {
    list.push({ slot: slots.workshop(workshop.id), kind: 'workshop', ref: workshop.id });
  }
  for (const level of config.LEVELS) {
    list.push({ slot: level.avatarSlot, kind: 'levelAvatar', ref: level.id });
    list.push({ slot: level.badgeSlot, kind: 'levelBadge', ref: level.id });
  }
  for (const area of config.AREAS || []) {
    list.push({ slot: slots.area(area.id), kind: 'area', ref: area.id });
  }
  for (const uid of npcUids) {
    list.push({ slot: slots.npc(uid), kind: 'npc', ref: uid });
  }
  const seen = new Set();
  return list.filter((entry) => (seen.has(entry.slot) ? false : (seen.add(entry.slot), true)));
}

/**
 * Đối chiếu slot mã cần với slot có trong manifest.
 * `missing`: mã cần nhưng manifest không có (giao diện sẽ hiện MISSING ASSET).
 * `unused`: manifest có nhưng mã không hỏi (thường là lệch tên slot: đổi qua config.SLOT_NAMES / LEVELS[].avatarSlot).
 */
export function auditSlots(required, manifestSlots) {
  const have = new Set(manifestSlots);
  const need = new Set(required.map((entry) => entry.slot));
  const missing = required.filter((entry) => !have.has(entry.slot));
  const unused = [...have].filter((slot) => !need.has(slot));
  return {
    required: required.length,
    manifest: have.size,
    matched: required.length - missing.length,
    missing,
    unused,
  };
}

/**
 * Kiểm tra dữ liệu hội thoại theo từng xưởng: file dialog_<id>.js nạp được không, mỗi NPC có hội thoại không,
 * số từ vựng (cho mù nghĩa), và NPC mồ côi (uid có tiền tố không thuộc xưởng nào đã cấu hình).
 */
export async function auditDialogs(config) {
  const workshops = [];
  for (const workshop of config.WORKSHOPS) {
    const npcs = listWorkshopNpcs(workshop.id);
    const entry = { workshopId: workshop.id, npcCount: npcs.length, fileOk: false, error: null, vocabCount: 0, npcs: [] };
    let dialogModule = null;
    try {
      dialogModule = await loadDialogModule(workshop.id);
      entry.fileOk = true;
      entry.vocabCount = extractVocabulary(dialogModule, workshop.id).length;
    } catch (error) {
      entry.error = error.message;
    }
    for (const npc of npcs) {
      const resolved = dialogModule ? resolveDialog(dialogModule, npc.uid, workshop.id) : { found: false, lines: [] };
      entry.npcs.push({ uid: npc.uid, hasDialog: resolved.found, lines: resolved.lines.length });
    }
    workshops.push(entry);
  }
  const prefixes = new Set(config.WORKSHOPS.map((workshop) => `${workshop.id}_`));
  const orphans = hasNpcDirectory() ? listNpcUids().filter((uid) => ![...prefixes].some((prefix) => uid.startsWith(prefix))) : [];
  return { workshops, orphans };
}

function pushIssue(issues, level, code, message) {
  issues.push({ level, code, message });
}

/** Biến kết quả auditDialogs + auditSlots thành danh sách vấn đề (dùng chung cho runtime và preflight). */
export function issuesFromAudits({ config, slotAudit, dialogAudit, expectedSlots = null }) {
  const issues = [];
  if (slotAudit) {
    if (Number.isInteger(expectedSlots) && slotAudit.manifest !== expectedSlots) {
      pushIssue(issues, 'warn', 'SLOT_COUNT', `Manifest có ${slotAudit.manifest} slot, kỳ vọng ${expectedSlots}.`);
    }
    for (const entry of slotAudit.missing) {
      pushIssue(issues, 'warn', 'SLOT_MISSING', `Mã cần slot "${entry.slot}" (${entry.kind}: ${entry.ref}) nhưng manifest.json không có -> hiện MISSING ASSET.`);
    }
    for (const slot of slotAudit.unused) {
      pushIssue(issues, 'warn', 'SLOT_UNUSED', `Manifest có slot "${slot}" mà mã không dùng -> có thể lệch tên; đổi bằng config.SLOT_NAMES hoặc LEVELS[].avatarSlot/badgeSlot.`);
    }
  }
  if (dialogAudit) {
    for (const workshop of dialogAudit.workshops) {
      const label = config.WORKSHOPS.find((entry) => entry.id === workshop.workshopId);
      const name = label ? label.name : workshop.workshopId;
      if (!workshop.fileOk) {
        pushIssue(issues, 'error', 'DIALOG_FILE', `Xưởng ${name}: ${workshop.error}`);
      }
      if (workshop.npcCount === 0) {
        pushIssue(issues, 'warn', 'WORKSHOP_NO_NPC', `Xưởng ${name} không có NPC nào (uid ${workshop.workshopId}_<tên>) trong npcs.js.`);
      }
      if (workshop.fileOk && workshop.vocabCount === 0) {
        pushIssue(issues, 'warn', 'NO_VOCAB', `dialog_${workshop.workshopId}.js không có từ vựng (term + nghĩa) -> không có thử thách mù nghĩa / hạt giống ở xưởng ${name}.`);
      }
      for (const npc of workshop.npcs) {
        if (workshop.fileOk && !npc.hasDialog) {
          pushIssue(issues, 'warn', 'NPC_NO_DIALOG', `NPC ${npc.uid} chưa có hội thoại trong dialog_${workshop.workshopId}.js.`);
        }
      }
    }
    for (const uid of dialogAudit.orphans) {
      pushIssue(issues, 'warn', 'NPC_ORPHAN', `NPC ${uid} có tiền tố không thuộc xưởng nào trong cấu hình -> không mở được hội thoại bằng openDialogueWithNpc.`);
    }
  }
  return issues;
}

/**
 * Chẩn đoán runtime. `api` là kết quả của createScreens().
 * @param {object} api
 * @param {{expectedSlots?: number|null, expectedHearts?: number|null}} [options]
 */
export async function collectDiagnostics(api, { expectedSlots = 21, expectedHearts = null } = {}) {
  const issues = [];
  const bridge = api.bridge.describe();
  const storage = getBackendInfo();
  const assets = api.assets.report();
  const npcUids = hasNpcDirectory() ? listNpcUids() : [];
  const slotAudit = auditSlots(listRequiredSlots(api.config, npcUids), api.assets.listSlots());
  const dialogAudit = await auditDialogs(api.config);
  const mistakeState = api.systems.mistakeLog.getState();

  if (!bridge.router) {
    pushIssue(issues, 'info', 'BRIDGE_NO_ROUTER', 'Chưa dò được router của src/core: đang dùng điều hướng nội bộ của coreBridge (vẫn hoạt động đầy đủ).');
  } else if (!bridge.routerActive) {
    pushIssue(issues, 'warn', 'BRIDGE_ROUTER_INACTIVE', `Dò thấy router ${bridge.router} nhưng đăng ký không thành công; dùng điều hướng nội bộ.`);
  }
  for (const note of bridge.notes) {
    pushIssue(issues, 'warn', 'BRIDGE_NOTE', note);
  }
  if (!storage.externalAttached) {
    pushIssue(issues, 'warn', 'STORAGE_NOT_ATTACHED', 'storage.js chưa được gắn (storageModule): đang lưu trực tiếp bằng localStorage.');
  }
  if (storage.externalDisabled) {
    pushIssue(issues, 'error', 'STORAGE_DISABLED', 'storage.js đã bị tắt vì lỗi liên tiếp: đang lưu bằng localStorage, kiểm tra API storage.js.');
  }
  if (!storage.localStorageAvailable) {
    pushIssue(issues, 'error', 'STORAGE_VOLATILE', 'localStorage không dùng được (chế độ riêng tư?): tiến độ chỉ nằm trong bộ nhớ phiên và mất khi tải lại.');
  }
  if (!hasNpcDirectory()) {
    pushIssue(issues, 'error', 'NPC_DIRECTORY_EMPTY', 'Không đọc được NPC nào từ src/data/npcs.js -> uid không được kiểm tra. Gọi setNpcSource(<mảng/object NPC>) trước createScreens (startGame({ npcSource })).');
  }
  if (assets.manifest !== 'ok') {
    pushIssue(issues, 'error', 'MANIFEST', `manifest.json: ${assets.manifest} -> mọi ảnh báo MISSING ASSET.`);
  }
  for (const problem of assets.problems) {
    pushIssue(issues, 'warn', 'ASSET_PROBLEM', `Slot "${problem.slot}": ${problem.status}${problem.reason ? ` (${problem.reason})` : ''}.`);
  }
  if (assets.unverified > 0) {
    pushIssue(issues, 'warn', 'ASSET_UNVERIFIED', `${assets.unverified} slot chưa kiểm tra được SHA-256 (thiếu hash trong manifest, hoặc trang không chạy trên HTTPS/localhost).`);
  }
  if (Number.isInteger(expectedHearts) && mistakeState.hearts !== expectedHearts) {
    pushIssue(
      issues,
      'warn',
      'HEARTS_MISMATCH',
      `HUD đang có ${mistakeState.hearts} tim, kỳ vọng ${expectedHearts}. Đặt tim ban đầu bằng startGame({ initialHearts: ${expectedHearts} }) (chỉ có hiệu lực với save mới) và dùng đúng MỘT bộ systems (xem hướng dẫn).`,
    );
  }
  issues.push(...issuesFromAudits({ config: api.config, slotAudit, dialogAudit, expectedSlots }));

  return {
    ok: !issues.some((issue) => issue.level === 'error'),
    bridge,
    storage,
    assets,
    npc: { directory: hasNpcDirectory(), count: npcUids.length },
    hearts: { hearts: mistakeState.hearts, heartsEarned: mistakeState.heartsEarned, progress: mistakeState.progress },
    slots: slotAudit,
    dialogs: dialogAudit,
    blindMeaningKeys: [...BLIND_CONFIG.MEANING_KEYS],
    issues,
  };
}

/** Định dạng báo cáo thành văn bản để in ra console. */
export function formatDiagnostics(report) {
  const lines = [];
  lines.push(`== Chẩn đoán Leotech: ${report.ok ? 'KHÔNG có lỗi chặn' : 'CÓ LỖI CẦN SỬA'} ==`);
  lines.push(`Bridge: router=${report.bridge.router || 'không dò được'} (active=${report.bridge.routerActive}), root=${report.bridge.root}, input=${report.bridge.input}, cảm ứng=${report.bridge.touchControls}`);
  lines.push(`Storage: module=${report.storage.externalAttached ? 'đã gắn' : 'chưa gắn'}, localStorage=${report.storage.localStorageAvailable}, ghi gần nhất=${report.storage.lastWriteTargets.join('+') || '(chưa ghi)'}`);
  lines.push(`NPC: ${report.npc.count} (đọc được danh bạ: ${report.npc.directory})`);
  lines.push(`Asset: manifest=${report.assets.manifest}, ok=${report.assets.ok}, chưa kiểm tra=${report.assets.unverified}, thiếu=${report.assets.missing}, sai hash=${report.assets.hashMismatch}, lỗi=${report.assets.error}`);
  lines.push(`Slot: mã cần ${report.slots.required}, manifest có ${report.slots.manifest}, khớp ${report.slots.matched}, thiếu ${report.slots.missing.length}, thừa ${report.slots.unused.length}`);
  lines.push(`Tim: ${report.hearts.hearts} (mục mới ${report.hearts.progress.towardNextHeart}/${report.hearts.progress.perHeart})`);
  for (const issue of report.issues) {
    lines.push(`[${issue.level.toUpperCase()}] ${issue.code}: ${issue.message}`);
  }
  return lines.join('\n');
}
