/**
 * uiKit.js
 * Bộ dựng giao diện dùng chung cho mọi màn hình:
 *  - Style "viền sáng trắng": khung/card nền tối, viền trắng mảnh và glow nhẹ (glow mạnh hơn khi được chọn).
 *  - Helper DOM (el, clear), khung ảnh có báo MISSING ASSET, toast, header hồ sơ cập nhật ngay khi đổi cấp độ.
 *  - Điều hướng focus bằng phím/WASD (lưới, danh sách, vị trí không gian) và nút cảm ứng tự ẩn.
 * Mọi văn bản đi qua textContent nên không có chèn HTML.
 */

import { createSystemError } from '../systems/util.js';
import { MISSING_ASSET_LABEL } from './assetLoader.js';
import { INPUT_CONFIG } from './screensConfig.js';

export const STYLE_ID = 'leo-screens-style';

export const STYLE_TEXT = `
.leo-root{position:fixed;inset:0;background:#05070a;color:#f3f6fb;font-family:system-ui,-apple-system,"Segoe UI",Roboto,"Helvetica Neue",Arial,sans-serif;overflow:hidden;
  --leo-line:rgba(255,255,255,.9);--leo-line-dim:rgba(255,255,255,.32);--leo-panel:#0b0e14;--leo-panel-2:#121722;--leo-text:#f3f6fb;--leo-muted:#9aa5b5;
  --leo-ok:#7dffb0;--leo-bad:#ff7a88;--leo-warn:#ffd166;
  --leo-glow:0 0 3px rgba(255,255,255,.5),0 0 14px rgba(255,255,255,.16);
  --leo-glow-strong:0 0 5px rgba(255,255,255,.85),0 0 24px rgba(255,255,255,.34);
  user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}
.leo-root--embedded{position:absolute}
.leo-root *{box-sizing:border-box}
.leo-screen{position:absolute;inset:0;display:flex;flex-direction:column;gap:12px;overflow:auto;
  padding:calc(14px + env(safe-area-inset-top,0px)) calc(16px + env(safe-area-inset-right,0px)) calc(14px + env(safe-area-inset-bottom,0px)) calc(16px + env(safe-area-inset-left,0px))}
.leo-root[data-touch="on"] .leo-screen{padding-bottom:calc(196px + env(safe-area-inset-bottom,0px))}
.leo-card{background:var(--leo-panel);border:1px solid var(--leo-line);border-radius:10px;box-shadow:var(--leo-glow);padding:12px;transition:box-shadow .15s,background .15s}
.leo-card.is-focused,.leo-btn.is-focused{box-shadow:var(--leo-glow-strong);background:var(--leo-panel-2)}
.leo-card--dim{border-color:var(--leo-line-dim);box-shadow:none}
.leo-title{margin:0;font-size:clamp(28px,6vw,56px);letter-spacing:.08em;text-transform:uppercase;text-shadow:0 0 8px rgba(255,255,255,.6),0 0 28px rgba(255,255,255,.25)}
.leo-h2{margin:0;font-size:clamp(18px,3vw,26px);text-shadow:0 0 6px rgba(255,255,255,.35)}
.leo-muted{color:var(--leo-muted);font-size:14px}
.leo-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.leo-col{display:flex;flex-direction:column;gap:10px}
.leo-grow{flex:1 1 auto;min-height:0}
.leo-center{align-items:center;justify-content:center;text-align:center}
.leo-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-height:44px;padding:8px 18px;background:var(--leo-panel);color:var(--leo-text);
  border:1px solid var(--leo-line);border-radius:8px;box-shadow:var(--leo-glow);font:inherit;font-size:16px;cursor:pointer;transition:box-shadow .15s,background .15s}
.leo-btn[disabled]{opacity:.4;cursor:not-allowed;box-shadow:none;border-color:var(--leo-line-dim)}
.leo-btn--wide{min-width:240px}
.leo-tag{display:inline-block;padding:2px 10px;border:1px solid var(--leo-line);border-radius:999px;font-size:12px;box-shadow:var(--leo-glow)}
.leo-tag--ok{color:var(--leo-ok)}.leo-tag--bad{color:var(--leo-bad)}.leo-tag--warn{color:var(--leo-warn)}
.leo-slot{display:block;width:64px;height:64px;object-fit:cover;border:1px solid var(--leo-line);border-radius:8px;box-shadow:var(--leo-glow);background:#000}
.leo-slot--lg{width:120px;height:120px}.leo-slot--xl{width:168px;height:168px}.leo-slot--sm{width:36px;height:36px;border-radius:6px}
.leo-slot--wide{width:min(260px,60vw);height:auto;min-height:72px}
.leo-slot--missing{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;padding:4px;text-align:center;overflow:hidden;border-style:dashed;color:var(--leo-warn)}
.leo-slot--missing .leo-slot__label{font-size:9px;font-weight:700;letter-spacing:.04em}
.leo-slot--missing .leo-slot__name{font-size:8px;color:var(--leo-muted);word-break:break-all}
.leo-slot--lg.leo-slot--missing .leo-slot__label,.leo-slot--xl.leo-slot--missing .leo-slot__label{font-size:12px}
.leo-profile{display:flex;align-items:center;gap:10px;padding:6px 10px;border:1px solid var(--leo-line);border-radius:10px;box-shadow:var(--leo-glow);background:var(--leo-panel)}
.leo-profile__text{display:flex;flex-direction:column;line-height:1.2}
.leo-profile__name{font-weight:700}.leo-profile__title{font-size:12px;color:var(--leo-muted)}
.leo-hud{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between}
.leo-hud__group{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.leo-chip{display:inline-flex;gap:6px;align-items:center;padding:6px 12px;border:1px solid var(--leo-line);border-radius:999px;box-shadow:var(--leo-glow);background:var(--leo-panel);font-size:14px;white-space:nowrap}
.leo-chip--warn{color:var(--leo-warn);animation:leo-pulse 1s infinite}.leo-chip--danger{color:var(--leo-bad);animation:leo-pulse .6s infinite}
.leo-chip--alert{color:var(--leo-bad)}
@keyframes leo-pulse{50%{box-shadow:var(--leo-glow-strong)}}
.leo-grid{display:grid;gap:12px}
.leo-grid--levels{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
.leo-map{position:relative;flex:1 1 auto;min-height:320px;border:1px solid var(--leo-line);border-radius:12px;box-shadow:var(--leo-glow);background:#07090d;overflow:hidden}
.leo-map__bg{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.55;border:0;border-radius:0;box-shadow:none}
.leo-map__lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.leo-map__lines line{stroke:rgba(255,255,255,.55);stroke-width:.35;stroke-dasharray:1.4 1.2;filter:drop-shadow(0 0 1px #fff)}
.leo-node{position:absolute;transform:translate(-50%,-50%);width:min(190px,34vw);text-align:center;cursor:pointer}
.leo-node .leo-slot{margin:0 auto 6px}
.leo-node__name{font-weight:700}.leo-node__stats{font-size:12px;color:var(--leo-muted)}
.leo-bar{height:8px;border:1px solid var(--leo-line);border-radius:6px;overflow:hidden;background:#000}
.leo-bar__fill{height:100%;background:#fff;box-shadow:0 0 8px rgba(255,255,255,.7)}
.leo-npc-row{display:flex;gap:12px;align-items:center;flex-wrap:wrap}
.leo-npc-row__info{flex:1 1 180px;min-width:150px}
.leo-npc-row__actions{display:flex;gap:8px;flex-wrap:wrap}
.leo-dialogue{display:flex;gap:14px;flex:1 1 auto;min-height:0;flex-wrap:wrap}
.leo-dialogue__portrait{flex:0 0 190px;display:flex;flex-direction:column;gap:8px;align-items:center;text-align:center}
.leo-dialogue__box{flex:1 1 320px;display:flex;flex-direction:column;gap:12px;justify-content:space-between;min-height:220px}
.leo-dialogue__speaker{font-weight:700;font-size:18px;text-shadow:0 0 6px rgba(255,255,255,.4)}
.leo-dialogue__text{font-size:clamp(16px,2.4vw,22px);line-height:1.55;white-space:pre-wrap}
.leo-choice-list{display:flex;flex-direction:column;gap:8px}
.leo-feedback--ok{color:var(--leo-ok)}.leo-feedback--bad{color:var(--leo-bad)}
.leo-challenge{display:flex;flex-direction:column;gap:12px}
.leo-challenge__term{font-size:clamp(24px,5vw,40px);font-weight:700;text-shadow:0 0 8px rgba(255,255,255,.5)}
.leo-challenge__meaning{font-size:24px;letter-spacing:.3em;color:var(--leo-muted)}
.leo-input{width:100%;min-height:46px;padding:8px 12px;background:#000;color:var(--leo-text);border:1px solid var(--leo-line);border-radius:8px;box-shadow:var(--leo-glow);font:inherit;font-size:18px;user-select:text;-webkit-user-select:text}
.leo-input:focus{outline:none;box-shadow:var(--leo-glow-strong)}
.leo-toaster{position:absolute;top:calc(10px + env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);display:flex;flex-direction:column;gap:6px;z-index:60;pointer-events:none}
.leo-toast{padding:8px 16px;background:var(--leo-panel);border:1px solid var(--leo-line);border-radius:8px;box-shadow:var(--leo-glow-strong);font-size:14px}
.leo-toast--warn{color:var(--leo-warn)}.leo-toast--bad{color:var(--leo-bad)}.leo-toast--ok{color:var(--leo-ok)}
.leo-touch{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;z-index:55;pointer-events:none;
  padding:12px calc(18px + env(safe-area-inset-right,0px)) calc(14px + env(safe-area-inset-bottom,0px)) calc(18px + env(safe-area-inset-left,0px));touch-action:none}
.leo-touch--hidden{display:none}
.leo-touch__dpad{display:grid;grid-template-columns:repeat(3,56px);grid-template-rows:repeat(3,56px);gap:4px;pointer-events:auto}
.leo-touch__keys{display:flex;gap:12px;align-items:flex-end;pointer-events:auto}
.leo-touch__btn{width:56px;height:56px;border-radius:50%;background:rgba(11,14,20,.85);color:#fff;border:1px solid var(--leo-line);box-shadow:var(--leo-glow);font:inherit;font-size:18px;touch-action:none}
.leo-touch__btn:active{box-shadow:var(--leo-glow-strong);background:#1a2030}
.leo-touch__btn--up{grid-column:2;grid-row:1}.leo-touch__btn--left{grid-column:1;grid-row:2}.leo-touch__btn--right{grid-column:3;grid-row:2}.leo-touch__btn--down{grid-column:2;grid-row:3}
.leo-touch__btn--confirm{width:68px;height:68px}.leo-touch__btn--cancel{margin-bottom:22px}
.leo-error{color:var(--leo-bad)}
@media (prefers-reduced-motion:reduce){.leo-root *{animation:none!important;transition:none!important}}
`;

/** Chèn style một lần duy nhất. */
export function injectStyles() {
  const doc = globalThis.document;
  if (!doc || doc.getElementById(STYLE_ID)) {
    return;
  }
  const style = doc.createElement('style');
  style.id = STYLE_ID;
  style.textContent = STYLE_TEXT;
  (doc.head || doc.documentElement).appendChild(style);
}

/* ------------------------------------------------------------------ */
/* DOM                                                                 */
/* ------------------------------------------------------------------ */

function appendChildren(node, children) {
  for (const child of Array.isArray(children) ? children : [children]) {
    if (child === null || child === undefined || child === false) {
      continue;
    }
    if (Array.isArray(child)) {
      appendChildren(node, child);
    } else if (typeof child === 'string' || typeof child === 'number') {
      node.appendChild(globalThis.document.createTextNode(String(child)));
    } else {
      node.appendChild(child);
    }
  }
}

/**
 * Tạo phần tử. props: class, text, dataset, style (object), onXxx (hàm), còn lại là thuộc tính HTML.
 */
export function el(tag, props = {}, children = []) {
  const node = globalThis.document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || value === false) {
      continue;
    }
    if (key === 'class') {
      node.className = value;
    } else if (key === 'text') {
      node.textContent = String(value);
    } else if (key === 'dataset') {
      Object.assign(node.dataset, value);
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(node.style, value);
    } else if (/^on[A-Za-z]/.test(key) && typeof value === 'function') {
      node.addEventListener(key.slice(2).toLowerCase(), value);
    } else {
      node.setAttribute(key, value === true ? '' : String(value));
    }
  }
  appendChildren(node, children);
  return node;
}

export function clear(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}

export function isEditableTarget(target) {
  if (!target || typeof target.tagName !== 'string') {
    return false;
  }
  const tag = target.tagName.toUpperCase();
  return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable === true;
}

/** Đổi KeyboardEvent thành hành động (up/down/left/right/confirm/cancel/interact/shift) hoặc null. */
export function resolveAction(event, inputConfig = INPUT_CONFIG) {
  if (!event) {
    return null;
  }
  if (event.code && inputConfig.KEY_MAP[event.code]) {
    return inputConfig.KEY_MAP[event.code];
  }
  const key = typeof event.key === 'string' ? event.key : '';
  const lower = key.length === 1 ? key.toLowerCase() : key;
  return inputConfig.KEY_FALLBACK[lower] || null;
}

/** Khung ảnh theo kết quả của assetLoader.get(slot); thiếu/hỏng thì hiện khung "MISSING ASSET". */
export function createImageSlot(asset, { alt = '', className = '' } = {}) {
  if (asset && (asset.status === 'ok' || asset.status === 'unverified') && asset.url) {
    return el('img', { class: `leo-slot ${className}`.trim(), src: asset.url, alt, draggable: 'false', dataset: { slot: asset.slot, status: asset.status } });
  }
  const label = (asset && asset.label) || MISSING_ASSET_LABEL;
  return el(
    'div',
    {
      class: `leo-slot leo-slot--missing ${className}`.trim(),
      role: 'img',
      'aria-label': `${label}: ${alt}`,
      dataset: { slot: (asset && asset.slot) || '', status: (asset && asset.status) || 'missing' },
    },
    [el('span', { class: 'leo-slot__label', text: label }), el('span', { class: 'leo-slot__name', text: (asset && asset.slot) || '' })],
  );
}

/** Thanh phần trăm 0..100. */
export function createBar(percent) {
  const clamped = Math.max(0, Math.min(100, Number(percent) || 0));
  const fill = el('div', { class: 'leo-bar__fill', style: { width: `${clamped}%` } });
  return el('div', { class: 'leo-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': '100', 'aria-valuenow': String(Math.round(clamped)) }, [fill]);
}

/** Toast hiện trên cùng một lớp (layer). */
export function createToaster(layer) {
  const holder = el('div', { class: 'leo-toaster', role: 'status', 'aria-live': 'polite' });
  layer.appendChild(holder);
  const timers = new Set();
  function show(text, { tone = '', ms = 2600 } = {}) {
    const toast = el('div', { class: `leo-toast${tone ? ` leo-toast--${tone}` : ''}`, text });
    holder.appendChild(toast);
    const timer = setTimeout(() => {
      timers.delete(timer);
      toast.remove();
    }, ms);
    timers.add(timer);
    return toast;
  }
  function destroy() {
    for (const timer of timers) {
      clearTimeout(timer);
    }
    timers.clear();
    holder.remove();
  }
  return { show, destroy, element: holder };
}

/* ------------------------------------------------------------------ */
/* Header hồ sơ: avatar + huy hiệu + tên, cập nhật ngay khi đổi cấp độ */
/* ------------------------------------------------------------------ */

export function createProfileHeader(ctx, { onClick = null } = {}) {
  const root = el('div', { class: 'leo-profile', role: onClick ? 'button' : 'group', tabindex: onClick ? '-1' : null });
  if (onClick) {
    root.style.cursor = 'pointer';
    root.addEventListener('click', onClick);
  }
  function render() {
    const level = ctx.profile.getLevel();
    clear(root);
    root.dataset.level = level.id;
    root.appendChild(createImageSlot(ctx.assets.get(level.avatarSlot), { alt: `Avatar ${level.name}`, className: 'leo-slot--sm' }));
    root.appendChild(createImageSlot(ctx.assets.get(level.badgeSlot), { alt: `Huy hiệu ${level.name}`, className: 'leo-slot--sm' }));
    root.appendChild(
      el('div', { class: 'leo-profile__text' }, [
        el('span', { class: 'leo-profile__name', text: level.name }),
        el('span', { class: 'leo-profile__title', text: level.title || '' }),
      ]),
    );
  }
  const unsubscribe = ctx.profile.subscribe(render);
  render();
  return {
    element: root,
    destroy() {
      unsubscribe();
      root.remove();
    },
  };
}

/* ------------------------------------------------------------------ */
/* Điều hướng focus                                                    */
/* ------------------------------------------------------------------ */

/** Di chuyển chỉ số trong lưới `columns` cột. wrap=true: vòng lại khi hết hàng/cột. */
export function gridMove(index, direction, count, columns = 1, wrap = false) {
  if (count <= 0) {
    return 0;
  }
  const cols = Math.max(1, columns);
  const row = Math.floor(index / cols);
  const col = index % cols;
  const lastRow = Math.floor((count - 1) / cols);
  switch (direction) {
    case 'left':
      if (col > 0) {
        return index - 1;
      }
      return wrap ? Math.min(count - 1, row * cols + cols - 1) : index;
    case 'right':
      if (col < cols - 1 && index + 1 < count) {
        return index + 1;
      }
      return wrap ? row * cols : index;
    case 'up':
      if (row > 0) {
        return index - cols;
      }
      return wrap ? Math.min(count - 1, lastRow * cols + col) : index;
    case 'down':
      if (index + cols < count) {
        return index + cols;
      }
      if (row < lastRow) {
        return count - 1;
      }
      return wrap ? col : index;
    default:
      return index;
  }
}

/** Chọn điểm gần nhất theo hướng (dùng cho bản đồ). points: [{x, y}]. */
export function spatialMove(points, index, direction) {
  const from = points[index];
  if (!from) {
    return index;
  }
  let best = index;
  let bestCost = Infinity;
  points.forEach((point, candidate) => {
    if (candidate === index) {
      return;
    }
    const dx = point.x - from.x;
    const dy = point.y - from.y;
    let along;
    let across;
    if (direction === 'left') {
      along = -dx;
      across = dy;
    } else if (direction === 'right') {
      along = dx;
      across = dy;
    } else if (direction === 'up') {
      along = -dy;
      across = dx;
    } else {
      along = dy;
      across = dx;
    }
    if (along <= 0.5) {
      return;
    }
    const cost = along + Math.abs(across) * 2;
    if (cost < bestCost) {
      bestCost = cost;
      best = candidate;
    }
  });
  return best;
}

/**
 * Quản lý focus cho một nhóm phần tử.
 * @param {object} options
 * @param {HTMLElement[]} options.items
 * @param {number} [options.columns=1]
 * @param {boolean} [options.wrap=false]
 * @param {{x:number,y:number}[]} [options.positions] có thì di chuyển theo vị trí không gian thay cho lưới
 * @param {(index:number, node:HTMLElement)=>void} [options.onFocus]
 * @param {(index:number, node:HTMLElement)=>void} [options.onActivate]
 */
export function createFocus({ items = [], columns = 1, wrap = false, positions = null, onFocus = null, onActivate = null, initial = 0 } = {}) {
  let list = [...items];
  let index = Math.max(0, Math.min(initial, Math.max(0, list.length - 1)));
  let cleanups = [];

  function paint() {
    list.forEach((node, position) => {
      node.classList.toggle('is-focused', position === index);
      node.setAttribute('aria-selected', position === index ? 'true' : 'false');
    });
  }

  function set(next, { silent = false } = {}) {
    if (list.length === 0) {
      return;
    }
    index = Math.max(0, Math.min(next, list.length - 1));
    paint();
    if (!silent && typeof onFocus === 'function') {
      onFocus(index, list[index]);
    }
  }

  function activate() {
    const node = list[index];
    if (!node || node.disabled || node.getAttribute('aria-disabled') === 'true') {
      return false;
    }
    if (typeof onActivate === 'function') {
      onActivate(index, node);
    }
    return true;
  }

  function unbind() {
    for (const cleanup of cleanups) {
      cleanup();
    }
    cleanups = [];
  }

  function bind() {
    list.forEach((node, position) => {
      const onClick = () => {
        set(position);
        activate();
      };
      const onEnter = () => {
        if (index !== position) {
          set(position);
        }
      };
      node.addEventListener('click', onClick);
      node.addEventListener('mouseenter', onEnter);
      cleanups.push(() => node.removeEventListener('click', onClick));
      cleanups.push(() => node.removeEventListener('mouseenter', onEnter));
    });
  }

  function move(direction) {
    if (list.length === 0) {
      return false;
    }
    const next = positions ? spatialMove(positions, index, direction) : gridMove(index, direction, list.length, columns, wrap);
    if (next !== index) {
      set(next);
      return true;
    }
    return false;
  }

  function setItems(nextItems, { keepIndex = true } = {}) {
    unbind();
    list = [...nextItems];
    index = keepIndex ? Math.max(0, Math.min(index, Math.max(0, list.length - 1))) : 0;
    bind();
    paint();
  }

  bind();
  paint();
  if (list.length > 0 && typeof onFocus === 'function') {
    onFocus(index, list[index]);
  }

  return {
    get index() {
      return index;
    },
    get current() {
      return list[index] || null;
    },
    set,
    move,
    activate,
    setItems,
    destroy: unbind,
  };
}

/* ------------------------------------------------------------------ */
/* Nút cảm ứng tự ẩn                                                   */
/* ------------------------------------------------------------------ */

/**
 * Nút cảm ứng (d-pad + A/B/E). Tự hiện khi thiết bị cảm ứng (pointer coarse / có touch) hoặc khi chạm lần đầu,
 * tự ẩn ngay khi có phím bàn phím được nhấn.
 */
export function createTouchControls({ onAction, layer = null, inputConfig = INPUT_CONFIG } = {}) {
  const win = globalThis.window;
  const timers = new Set();
  const cleanups = [];

  function button(action, label) {
    return el('button', {
      type: 'button',
      class: `leo-touch__btn leo-touch__btn--${action}`,
      tabindex: '-1',
      'aria-label': action,
      dataset: { action },
      text: label,
    });
  }

  const dpadButtons = [button('up', '▲'), button('left', '◀'), button('right', '▶'), button('down', '▼')];
  const keyButtons = [button('cancel', 'B'), button('interact', 'E'), button('confirm', 'A')];
  const root = el('div', { class: 'leo-touch leo-touch--hidden', 'aria-hidden': 'true' }, [
    el('div', { class: 'leo-touch__dpad' }, dpadButtons),
    el('div', { class: 'leo-touch__keys' }, keyButtons),
  ]);

  function fire(action) {
    if (typeof onAction === 'function') {
      onAction(action);
    }
  }

  function stopRepeat() {
    for (const timer of timers) {
      clearTimeout(timer);
      clearInterval(timer);
    }
    timers.clear();
  }

  function press(action) {
    stopRepeat();
    fire(action);
    if (inputConfig.DIRECTIONS.includes(action)) {
      const delay = setTimeout(() => {
        timers.delete(delay);
        const repeat = setInterval(() => fire(action), inputConfig.REPEAT_INTERVAL_MS);
        timers.add(repeat);
      }, inputConfig.REPEAT_DELAY_MS);
      timers.add(delay);
    }
  }

  for (const node of [...dpadButtons, ...keyButtons]) {
    const action = node.dataset.action;
    const onDown = (event) => {
      if (event && typeof event.preventDefault === 'function') {
        event.preventDefault();
      }
      press(action);
    };
    const onContext = (event) => event.preventDefault();
    node.addEventListener('pointerdown', onDown);
    node.addEventListener('pointerup', stopRepeat);
    node.addEventListener('pointercancel', stopRepeat);
    node.addEventListener('pointerleave', stopRepeat);
    node.addEventListener('contextmenu', onContext);
    cleanups.push(() => {
      node.removeEventListener('pointerdown', onDown);
      node.removeEventListener('pointerup', stopRepeat);
      node.removeEventListener('pointercancel', stopRepeat);
      node.removeEventListener('pointerleave', stopRepeat);
      node.removeEventListener('contextmenu', onContext);
    });
  }

  let visible = false;
  function setVisible(next) {
    visible = next;
    root.classList.toggle('leo-touch--hidden', !next);
    if (layer) {
      layer.setAttribute('data-touch', next ? 'on' : 'off');
    }
    if (!next) {
      stopRepeat();
    }
  }

  if (win) {
    const coarse = typeof win.matchMedia === 'function' && win.matchMedia('(pointer: coarse)').matches;
    const hasTouch = 'ontouchstart' in win || (win.navigator && win.navigator.maxTouchPoints > 0);
    setVisible(Boolean(coarse || hasTouch));
    const onTouch = () => setVisible(true);
    const onPointer = (event) => {
      if (event && event.pointerType === 'touch') {
        setVisible(true);
      }
    };
    const onKey = () => setVisible(false);
    win.addEventListener('touchstart', onTouch, { passive: true });
    win.addEventListener('pointerdown', onPointer, { passive: true });
    win.addEventListener('keydown', onKey);
    cleanups.push(() => {
      win.removeEventListener('touchstart', onTouch);
      win.removeEventListener('pointerdown', onPointer);
      win.removeEventListener('keydown', onKey);
    });
  } else {
    setVisible(false);
  }

  return {
    element: root,
    show: () => setVisible(true),
    hide: () => setVisible(false),
    isVisible: () => visible,
    destroy() {
      stopRepeat();
      for (const cleanup of cleanups) {
        cleanup();
      }
      root.remove();
    },
  };
}

export function assertElement(value, label) {
  if (!value || value.nodeType !== 1) {
    throw createSystemError('uiKit', 'INVALID_ELEMENT', `${label} phải là một phần tử DOM.`);
  }
  return value;
}
