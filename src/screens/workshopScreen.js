/**
 * workshopScreen.js
 * Màn hình một xưởng (một trong 5: ep, son, in, lap, goi). params: { workshopId }.
 * Liệt kê NPC của xưởng (uid bắt đầu bằng "<workshopId>_", đọc từ src/data/npcs.js) cùng độ tin cậy (trust) và
 * ba hành động: Hội thoại -> openDialogueWithNpc(workshopId, uid), Kiểm tra / Ôn tập -> thử thách mù nghĩa
 * (từ vựng lấy từ dialog_<workshopId>.js). Lên/xuống chọn NPC, trái/phải chọn hành động, Enter xác nhận.
 */

import { createBlindChallengePanel } from './blindChallengePanel.js';
import { listWorkshopNpcs } from './dialogueData.js';
import { createHud } from './hud.js';
import { clear, createBar, createFocus, createImageSlot, el } from './uiKit.js';

export function createWorkshopScreen(ctx) {
  let focus = null;
  let hud = null;
  let panel = null;
  let alive = true;
  let body = null;
  let panelHost = null;
  const unsubscribers = [];

  function mount(container, params = {}) {
    const workshop = ctx.config.WORKSHOPS.find((entry) => entry.id === params.workshopId);
    if (!workshop) {
      container.appendChild(el('div', { class: 'leo-card leo-error', role: 'alert', text: `Không có xưởng "${String(params.workshopId)}".` }));
      return;
    }
    const workshopId = workshop.id;
    ctx.profile.visitWorkshop(workshopId);
    hud = createHud(ctx);

    const npcs = listWorkshopNpcs(workshopId);
    const vocabTag = el('span', { class: 'leo-tag', 'data-role': 'vocab-count', text: 'Từ vựng: đang tải…' });
    const trustBars = new Map();
    const alertMarks = new Map();
    const actionButtons = [];
    const actionMeta = [];

    function renderTrust(uid) {
      const holder = trustBars.get(uid);
      if (!holder) {
        return;
      }
      const value = ctx.systems.trust.getTrust(uid);
      clear(holder);
      holder.dataset.trust = String(value);
      holder.appendChild(el('div', { class: 'leo-muted', text: `Trust ${value}/100` }));
      holder.appendChild(createBar(value));
      const mark = alertMarks.get(uid);
      if (mark) {
        const alertOn = ctx.systems.qcAlert.isActive(uid);
        mark.textContent = alertOn ? '⚠ QC' : '';
        mark.dataset.active = String(alertOn);
      }
    }

    const rows = npcs.map((npc) => {
      const trustHolder = el('div', { class: 'leo-col', style: { gap: '4px' } });
      trustBars.set(npc.uid, trustHolder);
      const mark = el('span', { class: 'leo-tag leo-tag--bad', 'data-role': 'qc-mark' });
      alertMarks.set(npc.uid, mark);
      const buttons = [
        { mode: 'dialogue', label: 'Hội thoại' },
        { mode: 'check', label: 'Kiểm tra' },
        { mode: 'review', label: 'Ôn tập' },
      ].map(({ mode, label }) => {
        const button = el('button', {
          type: 'button',
          class: 'leo-btn',
          tabindex: '-1',
          'data-role': mode,
          'data-uid': npc.uid,
          text: label,
        });
        actionButtons.push(button);
        actionMeta.push({ uid: npc.uid, mode });
        return button;
      });
      renderTrust(npc.uid);
      return el('div', { class: 'leo-card leo-npc-row', 'data-uid': npc.uid }, [
        createImageSlot(ctx.assets.get(ctx.config.SLOT_NAMES.npc(npc.uid)), { alt: npc.name }),
        el('div', { class: 'leo-npc-row__info' }, [
          el('div', { class: 'leo-profile__name', text: npc.name }),
          el('div', { class: 'leo-muted', text: npc.uid }),
          mark,
          trustHolder,
        ]),
        el('div', { class: 'leo-npc-row__actions' }, buttons),
      ]);
    });
    npcs.forEach((npc) => renderTrust(npc.uid));

    body = el(
      'div',
      { class: 'leo-col leo-grow', role: 'list', 'aria-label': `NPC xưởng ${workshop.name}` },
      rows.length > 0
        ? rows
        : [el('div', { class: 'leo-card', 'data-role': 'no-npc', text: `Chưa có NPC nào của xưởng ${workshop.name} trong src/data/npcs.js (uid dạng ${workshopId}_<tên>).` })],
    );
    panelHost = el('div', { class: 'leo-card', style: { display: 'none' }, 'data-role': 'challenge-host' });

    container.appendChild(hud.element);
    container.appendChild(
      el('div', { class: 'leo-row', style: { justifyContent: 'space-between' } }, [
        el('div', { class: 'leo-col', style: { gap: '4px' } }, [
          el('h2', { class: 'leo-h2', 'data-role': 'workshop-name', text: `Xưởng ${workshop.name}` }),
          el('div', { class: 'leo-muted', text: workshop.description || '' }),
        ]),
        el('div', { class: 'leo-row' }, [
          vocabTag,
          el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'back', text: 'Bản đồ (Esc)', onClick: () => leave() }),
        ]),
      ]),
    );
    container.appendChild(body);
    container.appendChild(panelHost);

    focus = createFocus({
      items: actionButtons,
      columns: 3,
      onActivate: (index) => {
        if (!alive || panel) {
          return;
        }
        const { uid, mode } = actionMeta[index];
        if (mode === 'dialogue') {
          ctx.openDialogueWithNpc(workshopId, uid);
        } else {
          openChallenge(workshopId, uid, mode);
        }
      },
    });

    for (const name of ['change']) {
      unsubscribers.push(ctx.systems.trust.on(name, (event) => alive && renderTrust(event.uid)));
    }
    for (const name of ['raise', 'update', 'resolve', 'dismiss']) {
      unsubscribers.push(
        ctx.systems.qcAlert.on(name, (alert) => {
          if (alive && alert && trustBars.has(alert.uid)) {
            renderTrust(alert.uid);
          }
        }),
      );
    }

    ctx.getVocabulary(workshopId).then(
      (items) => {
        if (alive) {
          vocabTag.textContent = `Từ vựng: ${items.length}`;
          vocabTag.dataset.count = String(items.length);
        }
      },
      () => {
        if (alive) {
          vocabTag.textContent = 'Từ vựng: lỗi nạp dữ liệu';
        }
      },
    );
  }

  function leave() {
    if (!ctx.goBack()) {
      ctx.navigate('worldMap');
    }
  }

  async function openChallenge(workshopId, uid, mode) {
    let items;
    try {
      items = await ctx.getVocabulary(workshopId);
    } catch (error) {
      ctx.toast(`Không nạp được từ vựng: ${error.message}`, { tone: 'bad', ms: 4200 });
      return;
    }
    if (!alive || panel) {
      return;
    }
    if (items.length === 0) {
      ctx.toast(`Chưa có từ vựng trong dialog_${workshopId}.js để làm thử thách.`, { tone: 'warn', ms: 3800 });
      return;
    }
    const config = ctx.config.CHALLENGE_CONFIG;
    panel = createBlindChallengePanel(ctx, {
      uid,
      items,
      mode,
      rounds: mode === 'review' ? config.REVIEW_ROUNDS : config.CHECK_ROUNDS,
      onClose: closePanel,
    });
    body.style.display = 'none';
    panelHost.style.display = '';
    panelHost.appendChild(panel.element);
  }

  function closePanel() {
    if (!panel) {
      return;
    }
    const finished = panel;
    panel = null;
    finished.destroy();
    if (alive) {
      body.style.display = '';
      panelHost.style.display = 'none';
      clear(panelHost);
    }
  }

  function onAction(action) {
    if (panel) {
      return panel.onAction(action);
    }
    if (!focus) {
      return action === 'cancel' ? (leave(), true) : false;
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
      leave();
      return true;
    }
    return false;
  }

  function unmount() {
    alive = false;
    for (const unsubscribe of unsubscribers.splice(0)) {
      unsubscribe();
    }
    if (panel) {
      panel.destroy();
      panel = null;
    }
    if (hud) {
      hud.destroy();
      hud = null;
    }
    if (focus) {
      focus.destroy();
      focus = null;
    }
  }

  return { id: 'workshop', mount, unmount, onAction };
}
