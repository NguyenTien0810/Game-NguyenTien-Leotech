/**
 * areas/index.js
 * Điểm vào của hai khu ngoài 5 xưởng: Vườn Rau (luống A–D) và Căng Tin (bàn 1–3).
 * `createScreens` (src/screens/index.js) tự gọi registerAreaScreens, nên thường không cần gọi trực tiếp.
 * Hàm này đăng ký hai màn hình "garden" và "canteen" qua coreBridge (đúng quy ước registerScreen/navigate hiện có)
 * và gắn hai kho tiến độ vào ngữ cảnh: ctx.garden, ctx.canteen.
 */

import { createCanteenScreen } from './canteenScreen.js';
import { createCanteenStore } from './canteenStore.js';
import { createGardenScreen } from './gardenScreen.js';
import { createGardenStore } from './gardenStore.js';

export { AREA_NODES, GARDEN_CONFIG, CANTEEN_CONFIG, resolveAreasConfig } from './areasConfig.js';
export { injectAreaStyles } from './areasStyle.js';
export { createGardenStore } from './gardenStore.js';
export { createCanteenStore } from './canteenStore.js';
export { createGardenScreen } from './gardenScreen.js';
export { createCanteenScreen, buildSeatCandidates } from './canteenScreen.js';

/**
 * @param {object} ctx ngữ cảnh của createScreens (cần config.AREA_RULES, bridge, systems...)
 * @param {{persist?: boolean}} [options]
 */
export function registerAreaScreens(ctx, { persist = true } = {}) {
  const garden = createGardenStore({ config: ctx.config.AREA_RULES.GARDEN, persist });
  const canteen = createCanteenStore({ config: ctx.config.AREA_RULES.CANTEEN, persist });
  ctx.garden = garden;
  ctx.canteen = canteen;
  ctx.bridge.registerScreen('garden', () => createGardenScreen(ctx));
  ctx.bridge.registerScreen('canteen', () => createCanteenScreen(ctx));
  return {
    garden,
    canteen,
    destroy() {
      garden.destroy();
      canteen.destroy();
    },
  };
}
