/**
 * index.js (src/screens)
 * Điểm vào của lớp màn hình: Mở đầu, Chọn cấp độ, Bản đồ tổng thể, 5 xưởng (ep, son, in, lap, goi) và Hội thoại.
 *
 * Khởi động (một lần, ví dụ trong main.js — KHÔNG cần sửa file nào của src/core/ hay src/data/):
 *
 *   import * as storage from './storage.js';
 *   import * as core from './core/index.js';          // gom 4 mục của src/core/ thành một namespace
 *   import { createScreens } from './screens/index.js';
 *
 *   const screens = await createScreens({ core, storageModule: storage });
 *   // screens.openDialogueWithNpc('ep', 'ep_thai');    // mở hội thoại (khớp uid trong src/data/npcs.js)
 *
 * Tùy chọn của createScreens:
 *   core, root, adapters, preferCoreInput, embedded, touchControls  -> chuyển cho coreBridge (xem coreBridge.js)
 *   systems | storageModule | systemsOptions                        -> dùng bộ systems có sẵn hoặc tạo bằng createGameSystems
 *   config                                                          -> ghi đè screensConfig (WORKSHOPS, LEVELS, SLOT_NAMES...)
 *   fetch, baseUrl, loadAssets                                      -> tải manifest.json (mặc định ./manifest.json)
 *   initialScreen='intro', autoStart=true, exposeGlobal=false       -> màn hình đầu tiên, tự khởi động, gán window.openDialogueWithNpc
 *   config.AREAS / config.AREA_RULES                                -> điểm trên bản đồ và luật Vườn Rau / Căng Tin (xem areas/areasConfig.js)
 * Khu Vườn Rau (screens.openGarden()) và Căng Tin (screens.openCanteen()) cũng mở được từ hai điểm trên bản đồ tổng thể.
 */

import { createGameSystems } from '../systems/index.js';
import { createSystemError } from '../systems/util.js';
import { registerAreaScreens } from './areas/index.js';
import { createAssetLoader } from './assetLoader.js';
import { createCoreBridge } from './coreBridge.js';
import { loadVocabulary, resolveNpcUid } from './dialogueData.js';
import { createDialogueScreen } from './dialogueScreen.js';
import { createIntroScreen } from './introScreen.js';
import { createLevelSelectScreen } from './levelSelectScreen.js';
import { createProfileStore } from './profileStore.js';
import { resolveScreensConfig } from './screensConfig.js';
import { SHIFT_STATUS } from '../systems/index.js';
import { createWorkshopScreen } from './workshopScreen.js';
import { createWorldMapScreen } from './worldMapScreen.js';

const SCOPE = 'screens';

export const SCREEN_IDS = Object.freeze(['intro', 'levelSelect', 'worldMap', 'workshop', 'dialogue', 'garden', 'canteen']);

export { createIntroScreen } from './introScreen.js';
export { createLevelSelectScreen } from './levelSelectScreen.js';
export { createWorldMapScreen } from './worldMapScreen.js';
export { createWorkshopScreen } from './workshopScreen.js';
export { createDialogueScreen } from './dialogueScreen.js';
export {
  registerAreaScreens,
  createGardenStore,
  createCanteenStore,
  createGardenScreen,
  createCanteenScreen,
  resolveAreasConfig,
} from './areas/index.js';
export { createCoreBridge } from './coreBridge.js';
export { createAssetLoader, MISSING_ASSET_LABEL } from './assetLoader.js';
export { createProfileStore } from './profileStore.js';
export { createBlindChallengePanel, pickChallengeItem } from './blindChallengePanel.js';
export { resolveScreensConfig, WORKSHOPS, LEVELS, SLOT_NAMES } from './screensConfig.js';
export {
  loadDialogModule,
  resolveDialog,
  extractVocabulary,
  listWorkshopNpcs,
  resolveNpcUid,
  clearDialogCache,
} from './dialogueData.js';

let activeScreens = null;

/**
 * Mở hội thoại với một NPC. `npcId` là uid đầy đủ ("ep_thai") hoặc tên ngắn ("thai") và phải khớp uid trong
 * src/data/npcs.js. Cần gọi createScreens() trước.
 */
export function openDialogueWithNpc(workshopId, npcId) {
  if (!activeScreens) {
    throw createSystemError(SCOPE, 'NOT_STARTED', 'Hãy gọi createScreens() trước khi mở hội thoại.');
  }
  return activeScreens.openDialogueWithNpc(workshopId, npcId);
}

/**
 * Tạo toàn bộ lớp màn hình và (mặc định) hiển thị màn hình Mở đầu.
 * @param {object} [options] xem mô tả ở đầu file
 */
export async function createScreens(options = {}) {
  if (activeScreens) {
    throw createSystemError(SCOPE, 'ALREADY_STARTED', 'createScreens() đã được gọi; hãy gọi destroy() của phiên cũ trước.');
  }
  const config = resolveScreensConfig(options.config);
  const persist = options.persist !== false;
  const ownsSystems = !options.systems;
  const systems =
    options.systems ||
    createGameSystems({
      storageModule: options.storageModule,
      persist,
      ...(options.systemsOptions || {}),
    });

  const assets = createAssetLoader({
    manifestUrl: config.ASSET_CONFIG.MANIFEST_URL,
    verify: config.ASSET_CONFIG.VERIFY_HASH,
    fetch: options.fetch,
    baseUrl: options.baseUrl,
  });
  if (options.loadAssets !== false) {
    await assets.load();
  }

  const profile = createProfileStore({
    levels: config.LEVELS,
    defaultLevelId: config.DEFAULT_LEVEL_ID,
    workshopIds: config.WORKSHOPS.map((workshop) => workshop.id),
    persist,
  });

  const bridge = createCoreBridge({
    core: options.core,
    root: options.root,
    adapters: options.adapters,
    preferCoreInput: options.preferCoreInput === true,
    embedded: options.embedded === true,
    touchControls: options.touchControls,
    inputConfig: config.INPUT_CONFIG,
  });

  const vocabularyCache = new Map();
  function getVocabulary(workshopId) {
    if (!vocabularyCache.has(workshopId)) {
      vocabularyCache.set(
        workshopId,
        loadVocabulary(workshopId).catch((error) => {
          vocabularyCache.delete(workshopId);
          throw error;
        }),
      );
    }
    return vocabularyCache.get(workshopId);
  }

  function toggleShift() {
    const status = systems.shiftClock.getState().status;
    if (status === SHIFT_STATUS.RUNNING) {
      return systems.shiftClock.pause();
    }
    if (status === SHIFT_STATUS.PAUSED) {
      return systems.shiftClock.resume();
    }
    return systems.startShift();
  }

  function openDialogue(workshopId, npcId) {
    if (!config.WORKSHOPS.some((workshop) => workshop.id === workshopId)) {
      throw createSystemError(SCOPE, 'UNKNOWN_WORKSHOP', `Không có xưởng "${String(workshopId)}". Hợp lệ: ${config.WORKSHOPS.map((workshop) => workshop.id).join(', ')}.`);
    }
    const uid = resolveNpcUid(workshopId, npcId);
    bridge.navigate('dialogue', { workshopId, uid });
    return uid;
  }

  const ctx = {
    config,
    systems,
    profile,
    assets,
    bridge,
    navigate: (id, params, navigateOptions) => bridge.navigate(id, params, navigateOptions),
    goBack: () => bridge.goBack(),
    toast: (text, toastOptions) => bridge.toast(text, toastOptions),
    toggleShift,
    getVocabulary,
    startBlindChallenge: (challenge) => systems.startBlindChallenge(challenge),
    openDialogueWithNpc: openDialogue,
  };

  bridge.registerScreen('intro', () => createIntroScreen(ctx));
  bridge.registerScreen('levelSelect', () => createLevelSelectScreen(ctx));
  bridge.registerScreen('worldMap', () => createWorldMapScreen(ctx));
  bridge.registerScreen('workshop', () => createWorkshopScreen(ctx));
  bridge.registerScreen('dialogue', () => createDialogueScreen(ctx));
  const areas = registerAreaScreens(ctx, { persist });
  bridge.setGlobalActionHandler((action) => {
    if (action === 'shift') {
      toggleShift();
      return true;
    }
    return false;
  });

  let destroyed = false;
  function destroy() {
    if (destroyed) {
      return;
    }
    destroyed = true;
    bridge.destroy();
    areas.destroy();
    profile.destroy();
    assets.dispose();
    if (ownsSystems) {
      systems.destroy();
    }
    if (options.exposeGlobal === true && globalThis.openDialogueWithNpc === openDialogue) {
      delete globalThis.openDialogueWithNpc;
    }
    if (activeScreens === api) {
      activeScreens = null;
    }
  }

  const api = {
    ctx,
    config,
    systems,
    profile,
    assets,
    bridge,
    navigate: ctx.navigate,
    goBack: ctx.goBack,
    start: (screenId = 'intro', params = {}) => bridge.navigate(screenId, params, { replace: true }),
    openDialogueWithNpc: openDialogue,
    openGarden: () => bridge.navigate('garden'),
    openCanteen: () => bridge.navigate('canteen'),
    garden: ctx.garden,
    canteen: ctx.canteen,
    toggleShift,
    getVocabulary,
    describe: () => ({ bridge: bridge.describe(), assets: assets.report() }),
    destroy,
  };

  activeScreens = api;
  if (options.exposeGlobal === true) {
    globalThis.openDialogueWithNpc = openDialogue;
  }
  if (options.autoStart !== false) {
    api.start(options.initialScreen || 'intro');
  }
  return api;
}
