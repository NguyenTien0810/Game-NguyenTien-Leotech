/**
 * coreBridge.js
 * Lớp nối trung gian giữa src/screens/ và src/core/. KHÔNG import, sửa hay ghi đè bất kỳ file nào của src/core/:
 * bạn truyền các module core vào (namespace import) và bridge tự dò những gì dùng được.
 *
 *   import * as core from '../core/index.js';           // hoặc { router, input, renderer } tự gom thành object
 *   const bridge = createCoreBridge({ core });
 *
 * Cách bridge dò `core` (quét các export và thuộc tính lồng nhau, sâu tối đa 2 cấp):
 *  - ROUTER:   đối tượng có hàm điều hướng (navigate/goTo/goto/go/changeScene/setScene/switchScene/showScreen/
 *              setScreen/changeScreen) VÀ hàm đăng ký (registerScreen/registerScene/registerRoute/addScreen/addScene/
 *              addRoute/register/define). Mỗi màn hình được đăng ký bằng register(id, adapter), nếu ném lỗi thì thử
 *              register({id, ...adapter}). Adapter có các vòng đời mount/enter/onEnter/init/show/onShow (vào màn hình)
 *              và unmount/exit/onExit/destroy/hide/stop/onHide/leave (rời, không làm gì vì bridge tự dọn).
 *              Khi điều hướng, bridge gọi hàm điều hướng của core; nếu core không dẫn tới màn hình ta vừa yêu cầu,
 *              bridge tự hiển thị màn hình đó (việc hiển thị luôn chỉ xảy ra một lần cho mỗi lần điều hướng).
 *  - RENDERER: phần tử DOM nằm ở thuộc tính root/container/element/canvas/stage/mount/host/parent của một đối tượng
 *              core, hoặc trả về từ getRoot/getContainer/getCanvas/getElement/getStage. Canvas thì lấy phần tử cha.
 *              Lớp giao diện của screens được đặt phủ lên vùng đó (không đụng vào canvas / vòng lặp vẽ của core).
 *  - INPUT:    mặc định bridge tự nghe bàn phím (WASD/phím mũi tên/Enter/Space/Esc/E/T) và nút cảm ứng. Nếu truyền
 *              `preferCoreInput: true` và core có hàm đăng ký phím (onKeyDown/onKey/addKeyListener/subscribeKeys/
 *              onInput/subscribe), bridge đăng ký handler với hàm đó thay cho addEventListener.
 *
 * Ghi đè thủ công khi dò tự động không khớp (mọi trường đều tùy chọn):
 *   createCoreBridge({ core, adapters: {
 *     registerScreen(id, adapter) { ... },   // đăng ký với router của bạn
 *     navigate(id, params) { ... },          // điều hướng bằng router của bạn
 *     getRoot() { return document.querySelector('#game'); },
 *     subscribeKeys(handler) { ...; return unsubscribe; },   // handler nhận KeyboardEvent | {code,key} | tên hành động
 *   }})
 * Không truyền `core` thì bridge chạy độc lập: tự tạo lớp giao diện phủ toàn màn hình và tự điều hướng.
 */

import { createSystemError } from '../systems/util.js';
import { INPUT_CONFIG } from './screensConfig.js';
import { createToaster, createTouchControls, el, injectStyles, isEditableTarget, resolveAction } from './uiKit.js';

const SCOPE = 'coreBridge';

const NAV_NAMES = ['navigate', 'goTo', 'goto', 'go', 'changeScene', 'setScene', 'switchScene', 'showScreen', 'setScreen', 'changeScreen'];
const REG_NAMES = ['registerScreen', 'registerScene', 'registerRoute', 'addScreen', 'addScene', 'addRoute', 'register', 'define'];
const KEY_SUBSCRIBE_NAMES = ['onKeyDown', 'onKey', 'addKeyListener', 'subscribeKeys', 'onInput', 'subscribe'];
const ROOT_PROPS = ['root', 'container', 'element', 'canvas', 'stage', 'mount', 'host', 'parent'];
const ROOT_GETTERS = ['getRoot', 'getContainer', 'getCanvas', 'getElement', 'getStage'];
const ENTER_ALIASES = ['mount', 'enter', 'onEnter', 'init', 'show', 'onShow'];
const EXIT_ALIASES = ['unmount', 'exit', 'onExit', 'destroy', 'hide', 'stop', 'onHide', 'leave'];
const ACTIONS = Object.freeze(['up', 'down', 'left', 'right', 'confirm', 'cancel', 'interact', 'shift']);
const MAX_DETECT_DEPTH = 2;

function isElement(value) {
  return Boolean(value) && typeof value === 'object' && value.nodeType === 1;
}

function isParamsObject(value) {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) {
    return false;
  }
  const prototype = Object.getPrototypeOf(value);
  return prototype === Object.prototype || prototype === null;
}

function sameParams(a, b) {
  try {
    return JSON.stringify(a || {}) === JSON.stringify(b || {});
  } catch (error) {
    return false;
  }
}

/** Gom các đối tượng trong `core` (kể cả chính nó) để dò. */
function collectObjects(core) {
  const found = [];
  if (!core || (typeof core !== 'object' && typeof core !== 'function')) {
    return found;
  }
  const seen = new Set();
  const queue = [{ path: 'core', obj: core, depth: 0 }];
  while (queue.length > 0) {
    const { path, obj, depth } = queue.shift();
    if (seen.has(obj)) {
      continue;
    }
    seen.add(obj);
    found.push({ path, obj });
    if (depth >= MAX_DETECT_DEPTH) {
      continue;
    }
    let entries = [];
    try {
      entries = Object.entries(obj);
    } catch (error) {
      entries = [];
    }
    for (const [key, value] of entries) {
      if (value && (typeof value === 'object' || typeof value === 'function') && !isElement(value) && value.nodeType === undefined) {
        queue.push({ path: `${path}.${key}`, obj: value, depth: depth + 1 });
      }
    }
  }
  return found;
}

function findMethod(obj, names) {
  return names.find((name) => typeof obj[name] === 'function') || null;
}

function detectRouter(candidates) {
  for (const { path, obj } of candidates) {
    const nav = findMethod(obj, NAV_NAMES);
    const reg = findMethod(obj, REG_NAMES);
    if (nav && reg) {
      return { path, obj, nav, reg };
    }
  }
  return null;
}

function detectRoot(candidates) {
  for (const { path, obj } of candidates) {
    for (const prop of ROOT_PROPS) {
      let value;
      try {
        value = obj[prop];
      } catch (error) {
        value = undefined;
      }
      if (isElement(value)) {
        const host = String(value.tagName).toUpperCase() === 'CANVAS' && value.parentElement ? value.parentElement : value;
        return { path: `${path}.${prop}`, element: host };
      }
    }
    for (const getter of ROOT_GETTERS) {
      if (typeof obj[getter] === 'function') {
        try {
          const value = obj[getter]();
          if (isElement(value)) {
            const host = String(value.tagName).toUpperCase() === 'CANVAS' && value.parentElement ? value.parentElement : value;
            return { path: `${path}.${getter}()`, element: host };
          }
        } catch (error) {
          /* getter chưa sẵn sàng, thử tiếp */
        }
      }
    }
  }
  return null;
}

function detectInput(candidates) {
  for (const { path, obj } of candidates) {
    const name = findMethod(obj, KEY_SUBSCRIBE_NAMES);
    if (name) {
      return { path, obj, name };
    }
  }
  return null;
}

function toAction(payload) {
  if (typeof payload === 'string') {
    return ACTIONS.includes(payload) ? payload : resolveAction({ code: payload, key: payload });
  }
  if (payload && typeof payload === 'object') {
    if (typeof payload.action === 'string' && ACTIONS.includes(payload.action)) {
      return payload.action;
    }
    return resolveAction(payload);
  }
  return null;
}

/**
 * @param {object} [options]
 * @param {object} [options.core] namespace/đối tượng gom các module của src/core/
 * @param {HTMLElement|string} [options.root] phần tử (hoặc selector) chứa lớp giao diện
 * @param {object} [options.adapters] ghi đè thủ công (xem đầu file)
 * @param {boolean} [options.preferCoreInput=false]
 * @param {boolean} [options.embedded=false] true: lớp giao diện đặt absolute trong root thay vì phủ toàn màn hình
 * @param {boolean} [options.touchControls=true]
 */
export function createCoreBridge(options = {}) {
  const doc = globalThis.document;
  if (!doc) {
    throw createSystemError(SCOPE, 'NO_DOCUMENT', 'coreBridge cần môi trường trình duyệt (document).');
  }
  injectStyles();

  const adapters = options.adapters && typeof options.adapters === 'object' ? options.adapters : {};
  const candidates = collectObjects(options.core);
  const notes = [];

  /* ----------------------------- renderer / root ----------------------------- */

  function resolveRootHost() {
    if (isElement(options.root)) {
      return { element: options.root, source: 'options.root' };
    }
    if (typeof options.root === 'string') {
      const found = doc.querySelector(options.root);
      if (found) {
        return { element: found, source: `selector ${options.root}` };
      }
      notes.push(`Không tìm thấy selector root "${options.root}".`);
    }
    if (typeof adapters.getRoot === 'function') {
      const value = adapters.getRoot();
      if (isElement(value)) {
        return { element: value, source: 'adapters.getRoot' };
      }
    }
    const detected = detectRoot(candidates);
    if (detected) {
      return { element: detected.element, source: detected.path };
    }
    for (const selector of ['#app', '#game', '#root']) {
      const found = doc.querySelector(selector);
      if (found) {
        return { element: found, source: selector };
      }
    }
    return { element: doc.body, source: 'document.body' };
  }

  const host = resolveRootHost();
  const layer = el('div', { class: `leo-root${options.embedded === true ? ' leo-root--embedded' : ''}`, 'data-touch': 'off' });
  host.element.appendChild(layer);
  const toaster = createToaster(layer);

  /* ----------------------------- quản lý màn hình ----------------------------- */

  const factories = new Map();
  const history = [];
  let current = null;
  let globalActionHandler = null;
  let destroyed = false;

  function showError(container, error, id) {
    container.appendChild(
      el('div', { class: 'leo-card leo-error', role: 'alert' }, [
        el('div', { class: 'leo-h2', text: `Không mở được màn hình "${id}"` }),
        el('div', { text: error && error.message ? error.message : String(error) }),
      ]),
    );
  }

  function unmountCurrent() {
    if (!current) {
      return;
    }
    try {
      if (typeof current.instance.unmount === 'function') {
        current.instance.unmount();
      }
    } catch (error) {
      console.error(`[${SCOPE}] Lỗi khi đóng màn hình "${current.id}":`, error);
    }
    current.container.remove();
    current = null;
  }

  /** Hiển thị màn hình `id`. Gọi lại với cùng id và cùng tham số thì không làm gì (tránh mount hai lần). */
  function show(id, params = {}, showOptions = {}) {
    if (destroyed) {
      throw createSystemError(SCOPE, 'DESTROYED', 'coreBridge đã bị hủy.');
    }
    const factory = factories.get(id);
    if (!factory) {
      throw createSystemError(SCOPE, 'UNKNOWN_SCREEN', `Chưa đăng ký màn hình "${String(id)}". Đã đăng ký: ${[...factories.keys()].join(', ')}.`);
    }
    if (!showOptions.force && current && current.id === id && sameParams(current.params, params)) {
      return current.instance;
    }
    if (current && !showOptions.replace && !showOptions.skipHistory) {
      history.push({ id: current.id, params: current.params });
    }
    unmountCurrent();
    const container = el('div', { class: 'leo-screen', 'data-screen': id });
    layer.insertBefore(container, layer.firstChild);
    const instance = factory();
    current = { id, params: { ...params }, instance, container };
    try {
      const outcome = instance.mount(container, { ...params });
      if (outcome && typeof outcome.then === 'function') {
        outcome.catch((error) => {
          console.error(`[${SCOPE}] Lỗi khi mở màn hình "${id}":`, error);
          if (current && current.instance === instance) {
            showError(container, error, id);
          }
        });
      }
    } catch (error) {
      console.error(`[${SCOPE}] Lỗi khi mở màn hình "${id}":`, error);
      showError(container, error, id);
    }
    return instance;
  }

  function goBack() {
    const previous = history.pop();
    if (!previous) {
      return false;
    }
    show(previous.id, previous.params, { skipHistory: true });
    return true;
  }

  /* ----------------------------- router của core ----------------------------- */

  const router = detectRouter(candidates);
  let routerActive = false;

  function extractParams(args) {
    for (const arg of args) {
      if (isParamsObject(arg)) {
        return isParamsObject(arg.params) ? arg.params : arg;
      }
    }
    return {};
  }

  function makeCoreAdapter(id) {
    const adapter = { id, name: id };
    const enter = (...args) => {
      show(id, extractParams(args));
    };
    for (const alias of ENTER_ALIASES) {
      adapter[alias] = enter;
    }
    for (const alias of EXIT_ALIASES) {
      adapter[alias] = () => {};
    }
    return adapter;
  }

  function registerWithCore(id) {
    const adapter = makeCoreAdapter(id);
    if (typeof adapters.registerScreen === 'function') {
      adapters.registerScreen(id, adapter);
      routerActive = true;
      return;
    }
    if (!router) {
      return;
    }
    try {
      router.obj[router.reg](id, adapter);
      routerActive = true;
    } catch (firstError) {
      try {
        router.obj[router.reg]({ ...adapter });
        routerActive = true;
      } catch (secondError) {
        notes.push(`Đăng ký "${id}" với ${router.path}.${router.reg} thất bại: ${secondError.message}. Dùng điều hướng nội bộ.`);
      }
    }
  }

  /** Đăng ký một màn hình. factory() phải trả về {mount(container, params), unmount?, onAction?}. */
  function registerScreen(id, factory) {
    if (typeof id !== 'string' || id === '' || typeof factory !== 'function') {
      throw createSystemError(SCOPE, 'INVALID_SCREEN', 'registerScreen cần (id: chuỗi, factory: hàm).');
    }
    factories.set(id, factory);
    registerWithCore(id);
  }

  /** Điều hướng tới màn hình `id`: qua router của core nếu có, rồi bảo đảm màn hình thực sự được hiển thị. */
  function navigate(id, params = {}, navigateOptions = {}) {
    if (!factories.has(id)) {
      throw createSystemError(SCOPE, 'UNKNOWN_SCREEN', `Chưa đăng ký màn hình "${String(id)}".`);
    }
    if (routerActive) {
      try {
        if (typeof adapters.navigate === 'function') {
          adapters.navigate(id, params);
        } else if (router) {
          router.obj[router.nav](id, params);
        }
      } catch (error) {
        notes.push(`Điều hướng core tới "${id}" thất bại: ${error.message}.`);
      }
    }
    return show(id, params, navigateOptions);
  }

  /* ----------------------------- input ----------------------------- */

  function dispatchAction(action, event) {
    if (destroyed || !ACTIONS.includes(action)) {
      return false;
    }
    if (typeof globalActionHandler === 'function' && globalActionHandler(action, event) === true) {
      return true;
    }
    if (current && typeof current.instance.onAction === 'function') {
      return current.instance.onAction(action, event) === true;
    }
    return false;
  }

  function onKeyDown(event) {
    if (event.ctrlKey || event.metaKey || event.altKey || isEditableTarget(event.target)) {
      return;
    }
    const action = resolveAction(event, options.inputConfig || INPUT_CONFIG);
    if (!action) {
      return;
    }
    if (event.repeat && !INPUT_CONFIG.DIRECTIONS.includes(action)) {
      return;
    }
    if (dispatchAction(action, event) && typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
  }

  let unsubscribeKeys = null;
  let inputMode = 'dom';
  const coreInput = detectInput(candidates);
  if (typeof adapters.subscribeKeys === 'function') {
    const handler = (payload) => {
      const action = toAction(payload);
      if (action) {
        dispatchAction(action, payload);
      }
    };
    unsubscribeKeys = adapters.subscribeKeys(handler);
    inputMode = 'adapter';
  } else if (options.preferCoreInput === true && coreInput) {
    const handler = (payload) => {
      if (payload && payload.target && isEditableTarget(payload.target)) {
        return;
      }
      const action = toAction(payload);
      if (action && dispatchAction(action, payload) && payload && typeof payload.preventDefault === 'function') {
        payload.preventDefault();
      }
    };
    try {
      unsubscribeKeys = coreInput.obj[coreInput.name](handler);
      inputMode = `core:${coreInput.path}.${coreInput.name}`;
    } catch (error) {
      notes.push(`Đăng ký phím với ${coreInput.path}.${coreInput.name} thất bại: ${error.message}. Dùng bàn phím DOM.`);
      unsubscribeKeys = null;
    }
  }
  if (inputMode === 'dom') {
    doc.addEventListener('keydown', onKeyDown);
  }

  const touch =
    options.touchControls === false
      ? null
      : createTouchControls({ onAction: (action) => dispatchAction(action, null), layer, inputConfig: options.inputConfig || INPUT_CONFIG });
  if (touch) {
    layer.appendChild(touch.element);
  }

  /* ----------------------------- API ----------------------------- */

  function describe() {
    return {
      router: router ? `${router.path}.${router.reg}/${router.nav}` : null,
      routerActive,
      root: host.source,
      input: inputMode,
      touchControls: Boolean(touch),
      notes: [...notes],
    };
  }

  function destroy() {
    if (destroyed) {
      return;
    }
    unmountCurrent();
    destroyed = true;
    if (inputMode === 'dom') {
      doc.removeEventListener('keydown', onKeyDown);
    }
    if (typeof unsubscribeKeys === 'function') {
      try {
        unsubscribeKeys();
      } catch (error) {
        /* đã gỡ */
      }
    }
    if (touch) {
      touch.destroy();
    }
    toaster.destroy();
    layer.remove();
    factories.clear();
    history.length = 0;
  }

  return {
    layer,
    registerScreen,
    navigate,
    goBack,
    show,
    dispatchAction,
    setGlobalActionHandler(handler) {
      globalActionHandler = typeof handler === 'function' ? handler : null;
    },
    toast: (text, toastOptions) => toaster.show(text, toastOptions),
    getCurrent: () => (current ? { id: current.id, params: { ...current.params } } : null),
    getCurrentInstance: () => (current ? current.instance : null),
    touchControls: touch,
    describe,
    destroy,
  };
}
