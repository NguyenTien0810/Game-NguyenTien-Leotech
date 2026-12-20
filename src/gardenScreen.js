/**
 * gardenScreen.js
 * Màn hình Vườn Rau: 4 luống (A–D) xếp lưới 2x2, di chuyển bằng WASD/phím mũi tên/nút cảm ứng.
 *  - Luống trống + Enter: chọn hạt giống (ưu tiên mục sai chưa khắc phục, sau đó mục chưa gặp).
 *  - Luống đang lớn + Enter: tưới = một câu mù nghĩa về đúng mục đó (đi qua systems.answerBlindChallenge nên
 *    trust/combo/QC/tim hoạt động như thường); đúng thì cây lớn thêm, sai thì cây không lớn.
 *  - Luống chín + Enter: thu hoạch; mục tương ứng được khắc phục trong nhật ký lỗi (mistakeLog.clearMistake).
 *  - E hai lần liên tiếp: nhổ bỏ cây. Esc: về bản đồ.
 * Tiến độ nằm trong ctx.garden (lưu qua storageBridge).
 */

import { assertKnownNpcUid } from '../../systems/index.js';
import { createBlindChallengePanel } from '../blindChallengePanel.js';
import { listWorkshopNpcs } from '../dialogueData.js';
import { createHud } from '../hud.js';
import { clear, createBar, createFocus, el } from '../uiKit.js';
import { injectAreaStyles } from './areasStyle.js';

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

export function createGardenScreen(ctx) {
  const rules = ctx.config.AREA_RULES.GARDEN;
  let alive = true;
  let hud = null;
  let focus = null;
  let panel = null;
  let picker = null;
  let grid = null;
  let host = null;
  let bedCards = [];
  let uproot = { bedId: null, at: 0 };
  const unsubscribers = [];

  /** uid NPC chịu ảnh hưởng trust khi tưới: NPC_UID trong cấu hình hoặc NPC đầu tiên của xưởng chứa mục. */
  function uidForWorkshop(workshopId) {
    if (typeof rules.NPC_UID === 'string') {
      try {
        return assertKnownNpcUid(rules.NPC_UID, 'garden');
      } catch (error) {
        /* cấu hình sai: quay về NPC của xưởng */
      }
    }
    const npcs = listWorkshopNpcs(workshopId);
    return npcs.length > 0 ? npcs[0].uid : null;
  }

  function workshopName(workshopId) {
    const workshop = ctx.config.WORKSHOPS.find((entry) => entry.id === workshopId);
    return workshop ? workshop.name : workshopId;
  }

  function fillCard(card, view) {
    clear(card);
    card.dataset.bed = view.id;
    card.dataset.stage = String(view.stage);
    const stage = rules.STAGES[view.stage];
    card.appendChild(el('div', { class: 'leo-bed__label', text: `Luống ${view.id}` }));
    card.appendChild(el('div', { class: 'leo-bed__glyph', 'aria-hidden': 'true', text: stage.glyph }));
    card.appendChild(el('div', { class: 'leo-muted', 'data-role': 'stage', text: stage.label }));
    if (view.bed) {
      card.appendChild(el('div', { class: 'leo-profile__name', 'data-role': 'term', text: view.bed.term }));
      card.appendChild(el('span', { class: 'leo-tag', text: workshopName(view.bed.workshopId) }));
      card.appendChild(createBar(view.progress * 100));
      card.appendChild(
        el('div', {
          class: 'leo-muted',
          'data-role': 'hint',
          text: view.ripe ? 'Enter: thu hoạch' : `Enter: tưới (${view.bed.waterings}/${rules.WATERINGS_TO_RIPE}) · E×2: nhổ`,
        }),
      );
    } else {
      card.appendChild(el('div', { class: 'leo-muted', 'data-role': 'hint', text: 'Enter: gieo hạt' }));
    }
  }

  function renderBeds() {
    if (!alive) {
      return;
    }
    ctx.garden.getBeds().forEach((view, index) => fillCard(bedCards[index], view));
  }

  function showHost(node) {
    grid.style.display = 'none';
    host.style.display = '';
    clear(host);
    host.appendChild(node);
  }

  function hideHost() {
    if (!alive) {
      return;
    }
    clear(host);
    host.style.display = 'none';
    grid.style.display = '';
  }

  /* ----------------------------- gieo hạt ----------------------------- */

  async function buildSeeds() {
    const planted = new Set(ctx.garden.getBeds().filter((view) => view.bed).map((view) => view.bed.itemId));
    const unresolved = new Map(
      ctx.systems.mistakeLog.getMistakes({ unresolvedOnly: true }).map((entry, order) => [entry.itemId, order]),
    );
    const all = [];
    for (const workshop of ctx.config.WORKSHOPS) {
      if (!uidForWorkshop(workshop.id)) {
        continue;
      }
      let items = [];
      try {
        items = await ctx.getVocabulary(workshop.id);
      } catch (error) {
        items = [];
      }
      for (const item of items) {
        const itemId = String(item.id);
        if (!planted.has(itemId)) {
          all.push({ itemId, workshopId: workshop.id, term: String(item.term), fromMistake: unresolved.has(itemId), order: unresolved.get(itemId) });
        }
      }
    }
    const mistakes = all
      .filter((seed) => seed.fromMistake)
      .sort((a, b) => a.order - b.order)
      .slice(0, rules.MISTAKE_SEEDS);
    const chosen = new Set(mistakes.map((seed) => seed.itemId));
    const rest = shuffle(all.filter((seed) => !chosen.has(seed.itemId)));
    const unseen = rest.filter((seed) => !ctx.systems.mistakeLog.isItemSeen(seed.itemId));
    const seen = rest.filter((seed) => ctx.systems.mistakeLog.isItemSeen(seed.itemId));
    return [...mistakes, ...unseen, ...seen].slice(0, rules.SEED_CHOICES);
  }

  async function openSeedPicker(bedId) {
    let seeds;
    try {
      seeds = await buildSeeds();
    } catch (error) {
      ctx.toast(`Không chuẩn bị được hạt giống: ${error.message}`, { tone: 'bad', ms: 4200 });
      return;
    }
    if (!alive || panel || picker) {
      return;
    }
    if (seeds.length === 0) {
      ctx.toast('Chưa có từ vựng hoặc NPC để gieo hạt (kiểm tra dialog_<xưởng>.js và npcs.js).', { tone: 'warn', ms: 4200 });
      return;
    }
    const buttons = seeds.map((seed, index) =>
      el(
        'button',
        { type: 'button', class: 'leo-btn leo-seed', tabindex: '-1', 'data-role': 'seed', 'data-index': String(index), 'data-item': seed.itemId },
        [
          el('span', { text: seed.term }),
          el('span', { class: `leo-tag${seed.fromMistake ? ' leo-tag--bad' : ''}`, text: `${workshopName(seed.workshopId)}${seed.fromMistake ? ' · mục sai' : ''}` }),
        ],
      ),
    );
    const cancel = el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'seed-cancel', text: 'Hủy (Esc)' });
    const node = el('div', { class: 'leo-col', 'data-role': 'seed-picker' }, [
      el('h2', { class: 'leo-h2', text: `Gieo hạt vào luống ${bedId}` }),
      el('div', { class: 'leo-muted', text: 'Chọn một mục từ vựng để trồng. Mục sai được ưu tiên: thu hoạch sẽ khắc phục mục đó.' }),
      el('div', { class: 'leo-seed-list' }, buttons),
      cancel,
    ]);
    const pickerFocus = createFocus({
      items: [...buttons, cancel],
      columns: 1,
      onActivate: (index) => {
        if (!alive) {
          return;
        }
        if (index >= seeds.length) {
          closePicker();
          return;
        }
        const seed = seeds[index];
        try {
          ctx.garden.plant(bedId, seed);
          ctx.toast(`Đã gieo "${seed.term}" vào luống ${bedId}`, { tone: 'ok' });
        } catch (error) {
          ctx.toast(error.message, { tone: 'bad', ms: 4200 });
        }
        closePicker();
      },
    });
    picker = {
      onAction(action) {
        if (['up', 'down', 'left', 'right'].includes(action)) {
          pickerFocus.move(action === 'left' ? 'up' : action === 'right' ? 'down' : action);
          return true;
        }
        if (action === 'confirm') {
          pickerFocus.activate();
          return true;
        }
        if (action === 'cancel') {
          closePicker();
          return true;
        }
        return false;
      },
      destroy: () => pickerFocus.destroy(),
    };
    showHost(node);
  }

  function closePicker() {
    if (!picker) {
      return;
    }
    picker.destroy();
    picker = null;
    hideHost();
  }

  /* ----------------------------- tưới / thu hoạch / nhổ ----------------------------- */

  async function waterBed(bedId) {
    const view = ctx.garden.getBed(bedId);
    if (!view.bed) {
      return;
    }
    let items;
    try {
      items = await ctx.getVocabulary(view.bed.workshopId);
    } catch (error) {
      ctx.toast(`Không nạp được từ vựng: ${error.message}`, { tone: 'bad', ms: 4200 });
      return;
    }
    if (!alive || panel || picker) {
      return;
    }
    const item = items.find((entry) => String(entry.id) === view.bed.itemId);
    if (!item) {
      ctx.toast(`Hạt "${view.bed.term}" không còn trong dữ liệu. Nhấn E hai lần để nhổ bỏ.`, { tone: 'warn', ms: 4200 });
      return;
    }
    const uid = uidForWorkshop(view.bed.workshopId);
    if (!uid) {
      ctx.toast(`Xưởng ${workshopName(view.bed.workshopId)} chưa có NPC nên chưa tưới được.`, { tone: 'warn', ms: 4200 });
      return;
    }
    panel = createBlindChallengePanel(ctx, {
      uid,
      items: [item],
      mode: 'review',
      rounds: 1,
      onAnswer: (result) => {
        const outcome = ctx.garden.water(bedId, result.correct);
        if (!result.correct) {
          ctx.toast('Chưa đúng: cây chưa lớn thêm.', { tone: 'warn' });
        } else if (outcome.ripe) {
          ctx.toast(`Luống ${bedId} đã chín! Hãy thu hoạch.`, { tone: 'ok' });
        } else if (outcome.grew) {
          ctx.toast(`Luống ${bedId} lớn lên: ${rules.STAGES[outcome.stage].label}`, { tone: 'ok' });
        } else {
          ctx.toast(`Tưới đúng (${outcome.waterings}/${rules.WATERINGS_TO_RIPE})`, { tone: 'ok' });
        }
      },
      onClose: () => closePanel(),
    });
    showHost(panel.element);
  }

  function closePanel() {
    if (!panel) {
      return;
    }
    const finished = panel;
    panel = null;
    finished.destroy();
    hideHost();
  }

  function harvestBed(bedId) {
    let result;
    try {
      result = ctx.garden.harvest(bedId);
    } catch (error) {
      ctx.toast(error.message, { tone: 'bad' });
      return;
    }
    let cleared = false;
    if (ctx.systems.mistakeLog.getMistake(result.itemId)) {
      cleared = ctx.systems.mistakeLog.clearMistake(result.itemId);
    }
    ctx.toast(
      cleared ? `Thu hoạch "${result.term}": đã khắc phục mục sai!` : `Thu hoạch "${result.term}" (đã thu ${result.totalHarvested})`,
      { tone: 'ok', ms: 3200 },
    );
  }

  function tryUproot(index) {
    const view = ctx.garden.getBeds()[index];
    if (!view.bed) {
      return;
    }
    const stamp = Date.now();
    if (uproot.bedId === view.id && stamp - uproot.at <= rules.UPROOT_CONFIRM_MS) {
      uproot = { bedId: null, at: 0 };
      ctx.garden.clear(view.id);
      ctx.toast(`Đã nhổ "${view.bed.term}" ở luống ${view.id}`, { tone: 'warn' });
      return;
    }
    uproot = { bedId: view.id, at: stamp };
    ctx.toast(`Nhấn E lần nữa để nhổ "${view.bed.term}"`, { tone: 'warn' });
  }

  function activateBed(index) {
    const view = ctx.garden.getBeds()[index];
    if (!view.bed) {
      openSeedPicker(view.id);
    } else if (view.ripe) {
      harvestBed(view.id);
    } else {
      waterBed(view.id);
    }
  }

  /* ----------------------------- vòng đời ----------------------------- */

  function leave() {
    if (!ctx.goBack()) {
      ctx.navigate('worldMap');
    }
  }

  function mount(container) {
    injectAreaStyles();
    hud = createHud(ctx);
    bedCards = rules.BEDS.map((id) =>
      el('div', { class: 'leo-card leo-bed', role: 'button', tabindex: '-1', 'data-bed': id }),
    );
    grid = el('div', { class: 'leo-garden-grid leo-grow', role: 'group', 'aria-label': 'Các luống rau' }, bedCards);
    host = el('div', { class: 'leo-card', style: { display: 'none' }, 'data-role': 'garden-host' });

    const stats = ctx.garden.getStats();
    container.appendChild(hud.element);
    container.appendChild(
      el('div', { class: 'leo-row', style: { justifyContent: 'space-between' } }, [
        el('div', { class: 'leo-col', style: { gap: '4px' } }, [
          el('h2', { class: 'leo-h2', 'data-role': 'title', text: 'Vườn Rau' }),
          el('div', { class: 'leo-muted', text: 'Gieo từ vựng, tưới bằng mù nghĩa, thu hoạch để khắc phục mục sai.' }),
        ]),
        el('div', { class: 'leo-row' }, [
          el('span', { class: 'leo-tag', 'data-role': 'harvested', text: `Đã thu hoạch: ${stats.totalHarvested}` }),
          el('button', { type: 'button', class: 'leo-btn', tabindex: '-1', 'data-role': 'back', text: 'Bản đồ (Esc)', onClick: () => leave() }),
        ]),
      ]),
    );
    container.appendChild(grid);
    container.appendChild(host);

    focus = createFocus({
      items: bedCards,
      columns: 2,
      onActivate: (index) => {
        if (alive && !panel && !picker) {
          activateBed(index);
        }
      },
    });
    renderBeds();
    unsubscribers.push(
      ctx.garden.on('change', () => {
        if (!alive) {
          return;
        }
        renderBeds();
        const totals = ctx.garden.getStats();
        const tag = container.querySelector('[data-role="harvested"]');
        if (tag) {
          tag.textContent = `Đã thu hoạch: ${totals.totalHarvested}`;
        }
      }),
    );
  }

  function onAction(action) {
    if (picker) {
      return picker.onAction(action);
    }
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
      tryUproot(focus.index);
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
    if (picker) {
      picker.destroy();
      picker = null;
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

  return { id: 'garden', mount, unmount, onAction };
}
