/**
 * startGame.js
 * Đoạn khởi tạo chuẩn nối storage.js thật, src/core/ và bộ systems vào lớp màn hình, rồi chạy chẩn đoán.
 *
 *   // main.js (file khởi động của game; ví dụ đặt cạnh src/storage.js)
 *   import * as storage from './storage.js';
 *   import * as core from './core/index.js';          // gom 4 mục của src/core/ thành một namespace
 *   import { startGame } from './screens/startGame.js';
 *
 *   const game = await startGame({ storageModule: storage, core, initialHearts: 3 });
 *   // game.screens.openDialogueWithNpc('ep', 'ep_thai');
 *
 * Quy tắc quan trọng để HUD tim không lệch (0 vs 3): CHỈ MỘT bộ systems trong cả game.
 * startGame dùng getGameSystems() (bản dùng chung) và truyền vào createScreens; mọi chỗ khác (src/core/...)
 * phải lấy tim từ game.systems.mistakeLog (getHearts() / on('heart'|'change')) hoặc gọi getGameSystems() không tham số.
 */

import { destroyGameSystems, getGameSystems, hasNpcDirectory, setNpcSource, useStorageModule } from '../systems/index.js';
import { createSystemError } from '../systems/util.js';
import { formatDiagnostics } from './diagnostics.js';
import { createScreens } from './index.js';

/**
 * @param {object} [options]
 * @param {object} [options.storageModule] namespace của storage.js (import * as storage)
 * @param {object} [options.core] namespace/đối tượng gom module của src/core/
 * @param {object|Array} [options.npcSource] chỉ định nguồn NPC khi tự dò npcs.js không thấy (xem npcLookup.setNpcSource)
 * @param {number} [options.initialHearts] số tim ban đầu (chỉ áp dụng cho save mới); mặc định giữ luật của systems (0)
 * @param {number} [options.expectedHearts] số tim kỳ vọng để chẩn đoán (mặc định = initialHearts)
 * @param {number} [options.expectedSlots=21] số slot kỳ vọng trong manifest.json
 * @param {boolean} [options.strict=false] true: có lỗi chẩn đoán mức "error" thì hủy và ném lỗi
 * @param {object} [options.systems] bộ systems có sẵn (nếu đã tạo ở nơi khác)
 * @param {object} [options.systemsOptions] tùy chọn thêm cho createGameSystems
 * @param {object} [options.logger=console]
 * Các tùy chọn còn lại được chuyển nguyên cho createScreens (root, adapters, config, fetch...).
 */
export async function startGame(options = {}) {
  const {
    storageModule,
    core,
    npcSource,
    initialHearts,
    expectedHearts,
    expectedSlots = 21,
    strict = false,
    logger = console,
    systems: providedSystems,
    systemsOptions = {},
    ...screenOptions
  } = options;

  if (initialHearts !== undefined && (!Number.isInteger(initialHearts) || initialHearts < 0)) {
    throw createSystemError('startGame', 'INVALID_HEARTS', 'initialHearts phải là số nguyên >= 0.');
  }
  if (npcSource !== undefined) {
    setNpcSource(npcSource);
  }

  const ownsSingleton = !providedSystems;
  let systems = providedSystems;
  if (systems) {
    if (storageModule) {
      useStorageModule(storageModule);
    }
  } else {
    const config = { ...(systemsOptions.config || {}) };
    if (initialHearts !== undefined) {
      config.mistakeLog = { ...(config.mistakeLog || {}), INITIAL_HEARTS: initialHearts };
    }
    systems = getGameSystems({ ...systemsOptions, config, storageModule, persist: screenOptions.persist !== false });
  }

  const screens = await createScreens({ ...screenOptions, core, systems });
  const report = await screens.diagnose({
    expectedSlots,
    expectedHearts: expectedHearts !== undefined ? expectedHearts : initialHearts !== undefined ? initialHearts : null,
  });

  const text = formatDiagnostics(report);
  if (!report.ok) {
    logger.error(text);
  } else if (report.issues.some((issue) => issue.level === 'warn')) {
    logger.warn(text);
  } else {
    logger.info(text);
  }
  if (!hasNpcDirectory()) {
    logger.error('[startGame] Không có NPC nào được đọc: truyền startGame({ npcSource }) theo cấu trúc của src/data/npcs.js.');
  }

  function destroy() {
    screens.destroy();
    if (ownsSingleton) {
      destroyGameSystems();
    }
  }

  if (strict && !report.ok) {
    destroy();
    throw createSystemError('startGame', 'DIAGNOSTICS_FAILED', `Chẩn đoán có lỗi:\n${text}`);
  }
  return { screens, systems, report, destroy };
}
