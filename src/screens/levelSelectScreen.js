/**
 * levelSelectScreen.js
 * Màn hình Chọn cấp độ. Đổi cấp độ là tự do: Enter / chạm vào một thẻ là áp dụng NGAY, avatar + huy hiệu + tên
 * ở header (và ở mọi màn hình khác đang mở) cập nhật tức thì, không cần tải lại. Di chuyển focus chỉ xem trước.
 * params: { returnTo?: boolean } — true: nút cuối là "Quay lại" (về màn hình trước); mặc định là "Vào bản đồ".
 */

import { clear, createFocus, createImageSlot, createProfileHeader, el } from './uiKit.js';

export function createLevelSelectScreen(ctx) {
  let focus = null;
  let header = null;
  let unsubscribe = null;
  let alive = true;
  let previewedId = null;

  function mount(container, params = {}) {
    const levels = ctx.profile.getLevels();
    const returnTo = params.returnTo === true;
    previewedId = ctx.profile.getLevel().id;

    header = createProfileHeader(ctx);
    const preview = el('div', { class: 'leo-card leo-row', 'data-role': 'preview' });
    const cards = levels.map((level) =>
      el(
        'div',
        { class: 'leo-card leo-col leo-center', role: 'option', tabindex: '-1', 'data-level': level.id },
        [
          createImageSlot(ctx.assets.get(level.avatarSlot), { alt: `Avatar ${level.name}`, className: 'leo-slot--lg' }),
          createImageSlot(ctx.assets.get(level.badgeSlot), { alt: `Huy hiệu ${level.name}`, className: 'leo-slot--sm' }),
          el('div', { class: 'leo-profile__name', text: level.name }),
          el('div', { class: 'leo-muted', text: level.title || '' }),
          el('span', { class: 'leo-tag leo-tag--ok', 'data-role': 'current-tag', text: 'Đang dùng', style: { display: 'none' } }),
        ],
      ),
    );
    const proceed = el('button', {
      type: 'button',
      class: 'leo-btn leo-btn--wide',
      tabindex: '-1',
      'data-role': 'proceed',
      text: returnTo ? 'Quay lại' : 'Vào bản đồ',
    });

    function renderPreview() {
      const level = levels.find((entry) => entry.id === previewedId) || levels[0];
      const current = ctx.profile.getLevel();
      clear(preview);
      preview.dataset.level = level.id;
      preview.appendChild(createImageSlot(ctx.assets.get(level.avatarSlot), { alt: `Avatar ${level.name}`, className: 'leo-slot--xl' }));
      preview.appendChild(createImageSlot(ctx.assets.get(level.badgeSlot), { alt: `Huy hiệu ${level.name}`, className: 'leo-slot--lg' }));
      preview.appendChild(
        el('div', { class: 'leo-col' }, [
          el('h2', { class: 'leo-h2', 'data-role': 'preview-name', text: level.name }),
          el('div', { class: 'leo-muted', text: level.title || '' }),
          el('div', { text: level.description || '' }),
          el('div', {
            class: 'leo-muted',
            'data-role': 'current-line',
            text: level.id === current.id ? 'Đây là cấp độ đang dùng.' : `Đang dùng: ${current.name}. Nhấn Enter để chọn cấp độ này.`,
          }),
        ]),
      );
    }

    function renderTags() {
      const currentId = ctx.profile.getLevel().id;
      cards.forEach((card, index) => {
        const tag = card.querySelector('[data-role="current-tag"]');
        tag.style.display = levels[index].id === currentId ? 'inline-block' : 'none';
        card.dataset.current = String(levels[index].id === currentId);
      });
    }

    function leave() {
      if (returnTo) {
        if (!ctx.goBack()) {
          ctx.navigate('worldMap');
        }
        return;
      }
      ctx.profile.markStarted();
      ctx.navigate('worldMap');
    }

    unsubscribe = ctx.profile.subscribe(() => {
      if (!alive) {
        return;
      }
      renderTags();
      renderPreview();
    });

    container.appendChild(
      el('div', { class: 'leo-row', style: { justifyContent: 'space-between' } }, [
        el('h2', { class: 'leo-h2', text: 'Chọn cấp độ' }),
        header.element,
      ]),
    );
    container.appendChild(preview);
    container.appendChild(el('div', { class: 'leo-grid leo-grid--levels leo-grow', role: 'listbox', 'aria-label': 'Cấp độ' }, cards));
    container.appendChild(el('div', { class: 'leo-row', style: { justifyContent: 'center' } }, [proceed]));
    container.appendChild(el('p', { class: 'leo-muted', text: 'Di chuyển để xem trước · Enter để chọn ngay · chọn xong nhấn nút cuối để tiếp tục.' }));

    focus = createFocus({
      items: [...cards, proceed],
      columns: ctx.config.MAP_CONFIG.LEVEL_COLUMNS,
      initial: levels.findIndex((level) => level.id === previewedId),
      onFocus: (index) => {
        if (index < levels.length) {
          previewedId = levels[index].id;
          renderPreview();
        }
      },
      onActivate: (index) => {
        if (!alive) {
          return;
        }
        if (index < levels.length) {
          const level = ctx.profile.setLevel(levels[index].id);
          renderTags();
          renderPreview();
          ctx.toast(`Đã đổi cấp độ: ${level.name}`, { tone: 'ok' });
        } else {
          leave();
        }
      },
    });
    renderTags();
    renderPreview();
    container.dataset.returnTo = String(returnTo);
  }

  function onAction(action) {
    if (!focus) {
      return false;
    }
    if (['up', 'down', 'left', 'right'].includes(action)) {
      focus.move(action);
      return true;
    }
    if (action === 'confirm') {
      focus.activate();
      return true;
    }
    if (action === 'cancel') {
      if (!ctx.goBack()) {
        ctx.navigate('intro');
      }
      return true;
    }
    return false;
  }

  function unmount() {
    alive = false;
    if (unsubscribe) {
      unsubscribe();
      unsubscribe = null;
    }
    if (header) {
      header.destroy();
      header = null;
    }
    if (focus) {
      focus.destroy();
      focus = null;
    }
  }

  return { id: 'levelSelect', mount, unmount, onAction };
}
