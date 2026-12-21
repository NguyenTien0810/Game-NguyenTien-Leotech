/**
 * introScreen.js
 * Màn hình Mở đầu: logo/tiêu đề, "Tiếp tục" (nếu đã chơi) hoặc "Bắt đầu", "Chọn cấp độ" và tình trạng tài nguyên
 * (số slot hợp lệ / thiếu theo manifest.json, thiếu thì báo MISSING ASSET).
 */

import { createFocus, createImageSlot, el } from './uiKit.js';

export function createIntroScreen(ctx) {
  let focus = null;
  let alive = true;

  function mount(container) {
    const started = ctx.profile.getState().started;
    const report = ctx.assets.report();

    const items = [];
    const buttons = [];
    function addButton(label, role, handler) {
      const button = el('button', { type: 'button', class: 'leo-btn leo-btn--wide', tabindex: '-1', 'data-role': role, text: label });
      buttons.push({ button, handler });
      items.push(button);
      return button;
    }

    if (started) {
      addButton('Tiếp tục', 'continue', () => ctx.navigate('worldMap'));
      addButton('Chọn cấp độ', 'levels', () => ctx.navigate('levelSelect', { returnTo: true }));
    } else {
      addButton('Bắt đầu', 'start', () => ctx.navigate('levelSelect'));
    }

    const assetLine =
      report.problems.length === 0
        ? el('span', { class: 'leo-tag leo-tag--ok', 'data-role': 'asset-status', text: `Tài nguyên ${report.ok + report.unverified}/${report.total} sẵn sàng` })
        : el('span', {
            class: 'leo-tag leo-tag--warn',
            'data-role': 'asset-status',
            title: report.problems.map((problem) => `${problem.slot}: ${problem.status}`).join('\n'),
            text: `MISSING ASSET: ${report.problems.length} slot cần kiểm tra`,
          });

    container.appendChild(
      el('div', { class: 'leo-col leo-center leo-grow' }, [
        createImageSlot(ctx.assets.get(ctx.config.SLOT_NAMES.logo), { alt: 'Logo Leotech', className: 'leo-slot--wide' }),
        el('h1', { class: 'leo-title', 'data-role': 'title', text: ctx.config.SCREEN_TEXT.title }),
        el('p', { class: 'leo-muted', text: ctx.config.SCREEN_TEXT.subtitle }),
        el('div', { class: 'leo-col', role: 'menu' }, items),
        assetLine,
        el('p', { class: 'leo-muted', text: ctx.config.SCREEN_TEXT.controlsHint }),
      ]),
    );

    focus = createFocus({
      items,
      columns: 1,
      onActivate: (index) => {
        if (alive) {
          buttons[index].handler();
        }
      },
    });
  }

  function onAction(action) {
    if (!focus) {
      return false;
    }
    if (action === 'up' || action === 'down') {
      focus.move(action);
      return true;
    }
    if (action === 'confirm') {
      focus.activate();
      return true;
    }
    return false;
  }

  function unmount() {
    alive = false;
    if (focus) {
      focus.destroy();
      focus = null;
    }
  }

  return { id: 'intro', mount, unmount, onAction };
}
