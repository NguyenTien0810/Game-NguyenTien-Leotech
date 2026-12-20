/**
 * canteenScreen.js
 * Màn hình Căng Tin: 3 bàn (1–3), mỗi bàn một NPC (uid từ src/data/npcs.js, tự xếp luân phiên theo xưởng
 * trừ khi cấu hình SEAT_UIDS chỉ định). Ba hành động mỗi bàn, chọn bằng WASD/phím mũi tên (lên/xuống: bàn,
 * trái/phải: hành động) rồi Enter:
 *  - Trò chuyện: openDialogueWithNpc(<xưởng của NPC>, uid).
 *  - Phục vụ: SERVE_ROUNDS câu mù nghĩa bằng từ vựng của xưởng NPC đó (qua systems.answerBlindChallenge).
 *  - Đổi chỗ: mời NPC khác vào bàn.
 * Tiến độ (NPC ngồi, số lần trò chuyện, số câu phục vụ đúng/sai) nằm trong ctx.canteen (lưu qua storageBridge).
 */

import { createBlindChallengePanel } from '../blindChallengePanel.js';
import { listWorkshopNpcs, npcDisplayName } from '../dialogueData.js';
import { createHud } from '../hud.js';
import { clear, createBar, createFocus, createImageSlot, el } from '../uiKit.js';
import { injectAreaStyles } from './areasStyle.js';

/** Danh sách uid được phép ngồi bàn, xen kẽ giữa các xưởng (NPC đầu của mỗi xưởng, rồi NPC thứ hai...). */
export function buildSeatCandidates(workshops) {
  const lists = workshops.map((workshop) => listWorkshopNpcs(workshop.id).map((npc) => npc.uid));
  const longest = lists.reduce((max, list) => Math.max(max, list.length), 0);
  const candidates = [];
  for (let round = 0; round < longest; round += 1) {
    for (const list of lists) {
      if (round < list.length) {
        candidates.push(list[round]);
      }
    }
  }
  return candidates;
}

export function createCanteenScreen(ctx) {
  const rules = ctx.config.AREA_RULES.CANTEEN;
  let alive = true;
  let hud = null;
  let focus = null;
  let panel = null;
  let body = null;
  let host = null;
  let candidates = [];
  let actionMeta = [];
  const unsubscribers = [];

  function workshopOf(uid) {
    const id = uid.split('_')[0];
    return ctx.config.WORKSHOPS.some((workshop) => workshop.id === id) ? id : null;
  }

  function renderTables() {
    if (!alive) {
      return;
    }
    clear(body);
    actionMeta = [];
    const buttons = [];
    const tableIds = ctx.canteen.tables();

    if (candidates.length === 0) {
      body.appendChild(
        el('div', { class: 'leo-card', 'data-role': 'no-npc', text: 'Chưa có NPC nào trong src/data/npcs.js để mời vào căng tin.' }),
      );
    } else {
      for (const tableId of tableIds) {
        const uid = ctx.canteen.getSeat(tableId);
        const stats = ctx.canteen.getStats(tableId);
        const card = el('div', { class: 'leo-card leo-npc-row leo-table-card', 'data-table': tableId, 'data-empty': String(!uid) });
        card.appendChild(el('div', { class: 'leo-profile__name', text: `Bàn ${tableId}` }));
        if (!uid) {
          card.appendChild(el('div', { class: 'leo-muted', text: 'Bàn trống.' }));
          body.appendChild(card);
          continue;
        }
        const trust = ctx.systems.trust.getTrust(uid);
        card.appendChild(createImageSlot(ctx.assets.get(ctx.config.SLOT_NAMES.npc(uid)), { alt: npcDisplayName(uid) }));
        card.appendChild(
          el('div', { class: 'leo-npc-row__info' }, [
            el('div', { class: 'leo-profile__name', 'data-role': 'npc-name', text: npcDisplayName(uid) }),
            el('div', { class: 'leo-muted', text: uid }),
            el('div', { class: 'leo-col', 'data-role': 'trust', 'data-trust': String(trust), style: { gap: '4px' } }, [
              el('div', { class: 'leo-muted', text: `Trust ${trust}/100` }),
              createBar(trust),
            ]),
            el('div', {
              class: 'leo-muted',
              'data-role': 'stats',
              text: `Trò chuyện ${stats.dialogues} · Phục vụ ${stats.served} (đúng ${stats.correct}, sai ${stats.wrong})`,
            }),
          ]),
        );
        const actions = [
          { mode: 'dialogue', label: 'Trò chuyện' },
          { mode: 'serve', label: 'Phục vụ' },
          { mode: 'reseat', label: 'Đổi chỗ' },
        ].map(({ mode, label }) => {
          const button = el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': mode, 'data-table': tableId, text: label });
          buttons.push(button);
          actionMeta.push({ tableId, uid, mode });
          return button;
        });
        card.appendChild(el('div', { class: 'leo-npc-row__actions' }, actions));
        body.appendChild(card);
      }
    }

    if (focus) {
      focus.setItems(buttons, { keepIndex: true });
    } else {
      focus = createFocus({
        items: buttons,
        columns: 3,
        onActivate: (index) => {
          if (alive && !panel) {
            runAction(actionMeta[index]);
          }
        },
      });
    }
  }

  function runAction({ tableId, uid, mode }) {
    if (mode === 'dialogue') {
      const workshopId = workshopOf(uid);
      if (!workshopId) {
        ctx.toast(`NPC ${uid} không thuộc xưởng nào đã cấu hình.`, { tone: 'warn' });
        return;
      }
      ctx.canteen.recordDialogue(tableId);
      ctx.openDialogueWithNpc(workshopId, uid);
    } else if (mode === 'serve') {
      openServe(tableId, uid);
    } else if (mode === 'reseat') {
      const next = ctx.canteen.reseat(tableId, candidates, 1);
      ctx.toast(`Bàn ${tableId}: mời ${npcDisplayName(next)} vào ngồi`, { tone: 'ok' });
    }
  }

  async function openServe(tableId, uid) {
    const workshopId = workshopOf(uid);
    if (!workshopId) {
      ctx.toast(`NPC ${uid} không thuộc xưởng nào đã cấu hình.`, { tone: 'warn' });
      return;
    }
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
      ctx.toast(`Chưa có từ vựng trong dialog_${workshopId}.js để phục vụ.`, { tone: 'warn', ms: 3800 });
      return;
    }
    panel = createBlindChallengePanel(ctx, {
      uid,
      items,
      mode: rules.SERVE_MODE,
      rounds: rules.SERVE_ROUNDS,
      onAnswer: (result) => ctx.canteen.recordServe(tableId, result.correct),
      onClose: () => closePanel(),
    });
    body.style.display = 'none';
    host.style.display = '';
    host.appendChild(panel.element);
  }

  function closePanel() {
    if (!panel) {
      return;
    }
    const finished = panel;
    panel = null;
    finished.destroy();
    if (alive) {
      clear(host);
      host.style.display = 'none';
      body.style.display = '';
      renderTables();
    }
  }

  function leave() {
    if (!ctx.goBack()) {
      ctx.navigate('worldMap');
    }
  }

  function mount(container) {
    injectAreaStyles();
    hud = createHud(ctx);
    candidates = buildSeatCandidates(ctx.config.WORKSHOPS);
    ctx.canteen.ensureSeats(candidates);

    body = el('div', { class: 'leo-col leo-grow', role: 'list', 'aria-label': 'Các bàn căng tin' });
    host = el('div', { class: 'leo-card', style: { display: 'none' }, 'data-role': 'canteen-host' });
    const totals = ctx.canteen.getTotals();
    container.appendChild(hud.element);
    container.appendChild(
      el('div', { class: 'leo-row', style: { justifyContent: 'space-between' } }, [
        el('div', { class: 'leo-col', style: { gap: '4px' } }, [
          el('h2', { class: 'leo-h2', 'data-role': 'title', text: 'Căng Tin' }),
          el('div', { class: 'leo-muted', text: 'Ngồi cùng đồng nghiệp: trò chuyện, phục vụ bằng mù nghĩa hoặc đổi chỗ.' }),
        ]),
        el('div', { class: 'leo-row' }, [
          el('span', { class: 'leo-tag', 'data-role': 'served-total', text: `Đã phục vụ: ${totals.served}` }),
          el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'back', text: 'Bản đồ (Esc)', onClick: () => leave() }),
        ]),
      ]),
    );
    container.appendChild(body);
    container.appendChild(host);
    renderTables();

    unsubscribers.push(
      ctx.canteen.on('change', () => {
        if (!alive) {
          return;
        }
        const tag = container.querySelector('[data-role="served-total"]');
        if (tag) {
          tag.textContent = `Đã phục vụ: ${ctx.canteen.getTotals().served}`;
        }
        if (!panel) {
          renderTables();
        }
      }),
    );
    unsubscribers.push(ctx.systems.trust.on('change', () => alive && !panel && renderTables()));
  }

  function onAction(action) {
    if (panel) {
      return panel.onAction(action);
    }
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
    if (action === 'interact') {
      const meta = actionMeta[focus.index];
      if (meta) {
        runAction({ ...meta, mode: 'reseat' });
      }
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

  return { id: 'canteen', mount, unmount, onAction };
}
